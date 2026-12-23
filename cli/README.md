# anna-cli

Python CLI for the anna P2P file collaboration network: magnet parsing, on-chain
publishing, local index rebuilding, ML-KEM end-to-end encryption and torrent seeding.

```bash
python -m venv .venv && . .venv/bin/activate
pip install -e "cli[chain,crypto,test]"
# or from PyPI once published:
# pip install anna-p2p
anna --help
```

## Exit codes

`0` ok · `1` usage or local validation · `2` network (RPC, catalog, torrents, IPFS) ·
`3` crypto extras unavailable · `4` chain transaction error.

## Releasing

The `release` GitHub workflow publishes tagged releases with PyPI Trusted
Publishing (OIDC) and attestations. One-time setup: on PyPI, add a trusted
publisher for `grisuno/anna`, workflow `release.yml`, and set the repository
variable `PYPI_PUBLISH=true`. `deploynator release` bumps `cli/pyproject.toml`,
commits and creates the release.

## Commands

- `anna magnet <uri>` parses a magnet URI into a bytes32 registry infohash (BitTorrent v2 preferred).
- `anna publish <magnet> --registry 0x.. --metadata-cid ipfs://.. [--license mit] [--md5 ..]` publishes to `Registry`.
  `--md5` appends `#md5=<md5>` to the metadata URI so gateways can join it with the book catalog.
  Without `ANNA_PRIVATE_KEY` it publishes from a fresh ephemeral address and stores the key with `0600`
  permissions (`--anonymous` for explicit ephemeral use, `--fund` to top it up from your wallet).
- `anna index --rpc http://127.0.0.1:8545 --registry 0x.. --collections 0x.. --out index.json`
  rebuilds the whole index from events. No trusted server involved.
- `anna keys generate`, `anna encrypt --recipient id.json --in f --out f.anna`,
  `anna decrypt --identity id.json --in f.anna --out f` implement ML-KEM-768 + HKDF-SHA256 + AES-256-GCM.
- `anna torrent create <path> [--tracker ws://..] [--out f.torrent] [--magnet-out f.magnet]`
  builds a v1 torrent and magnet for a file or folder with no dependencies.
- `anna ipfs add <file> [--api URL ...]` pins through one or more IPFS HTTP APIs (all must
  agree on the CID) with CIDv1 and verifies the
  returned CID against the local content; `anna ipfs cat <cid> --out f --api URL ...`
  reads a CID from one of several gateways.
- `anna seed <file> --tracker wss://..` creates a BitTorrent v2 torrent and seeds it (needs `libtorrent`).
- `anna collections create|grant|archive` manage signed collections and roles.
- `anna node init --quota 200GB`, `anna node assign`, `anna node status` plan a
  quota-based storage share with weighted rendezvous hashing and a local manifest.
- `anna doctor [--rpc URL] [--json]` checks optional dependencies, identity permissions,
  cache space and RPC reachability.
- `anna publish ... --sign-only` prints the signed raw transaction instead of sending it;
  `anna broadcast --raw-tx 0x.. [--confirmations N]` sends it from another machine, so the
  signing key and the RPC endpoint never share a host.
- `anna catalog search "<query>" [--limit N] [--offset N] [--json]` searches the public
  Anna's Archive metadata index remotely (Hugging Face datasets-server);
  `anna catalog show <md5>` looks one record up, and `anna catalog locate <md5>` finds the
  file on archive.org when the record has an `ocaid`, plus torrent matches (magnet and
  byte offset) when the local torrent index is built. Nothing is downloaded or mirrored.
- `anna catalog torrents sync` downloads Anna's Archive's torrent list (2 MB, cached in
  `~/.cache/anna`); `anna catalog torrents index <torrents_byteoffsets_records.jsonl[.zst]>`
  indexes the official `md5 -> torrent_filename + byte_start` records into a local sqlite
  cache. Combined, `locate` resolves a catalog md5 to the torrent that contains it.
- `anna catalog extract <md5> --from <container> --out <file>` pulls the file at its byte
  offset out of a downloaded container torrent and verifies its md5 before writing.

Private keys are read from the environment (`ANNA_PRIVATE_KEY`), never from argv.
Metadata can be encrypted client-side before pinning: the chain only ever sees a CID.

<!-- testme-footer -->

---

Tested with [TestMe](https://github.com/grisuno/testme)

<!-- /testme-footer -->
