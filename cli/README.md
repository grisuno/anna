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

## Commands

- `anna magnet <uri>` parses a magnet URI into a bytes32 registry infohash (BitTorrent v2 preferred).
- `anna publish <magnet> --registry 0x.. --metadata-cid ipfs://.. [--license mit]` publishes to `Registry`.
  Without `ANNA_PRIVATE_KEY` it publishes from a fresh ephemeral address and stores the key with `0600`
  permissions (`--anonymous` for explicit ephemeral use, `--fund` to top it up from your wallet).
- `anna index --rpc http://127.0.0.1:8545 --registry 0x.. --collections 0x.. --out index.json`
  rebuilds the whole index from events. No trusted server involved.
- `anna keys generate`, `anna encrypt --recipient id.json --in f --out f.anna`,
  `anna decrypt --identity id.json --in f.anna --out f` implement ML-KEM-768 + HKDF-SHA256 + AES-256-GCM.
- `anna torrent create <path> [--tracker ws://..] [--out f.torrent] [--magnet-out f.magnet]`
  builds a v1 torrent and magnet for a file or folder with no dependencies.
- `anna ipfs add <file>` pins a file through a local IPFS HTTP API.
- `anna seed <file> --tracker wss://..` creates a BitTorrent v2 torrent and seeds it (needs `libtorrent`).
- `anna collections create|grant|archive` manage signed collections and roles.

Private keys are read from the environment (`ANNA_PRIVATE_KEY`), never from argv.
Metadata can be encrypted client-side before pinning: the chain only ever sees a CID.

<!-- testme-footer -->

---

Tested with [TestMe](https://github.com/grisuno/testme)

<!-- /testme-footer -->
