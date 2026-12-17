# anna

**a**nti-censorship **n**ull-trust **n**etwork **a**rchiving.

P2P file collaboration: BitTorrent v2 / WebTorrent content, an on-chain registry
index, and disposable gateways. Zero-trust by design, no accounts, and
post-quantum end-to-end encryption.

```
 user ──magnet──▶ static UI (CF Pages / IPFS / Arweave)
                      │
                      ▼
                gateway Worker (Hono + viem) ──RPC──▶ L2: Base
                      │                                 ▲
                      ▼                                 │
                tracker (Durable Object)          Registry + Collections
                      │
                      ▼
                swarm: WebTorrent / BitTorrent v2 / DHT
```

Anyone can rebuild the index from chain events. Gateways are caches, not
authorities: if one disappears, redeploy the same code against the same
contracts.

## Repo layout

| Path | What |
| --- | --- |
| `contracts/` | Foundry project: `Registry.sol`, `Collections.sol`, tests, scripts |
| `gateway/` | Cloudflare Worker: index API, search UI, KV cache, WebSocket tracker DO, ENS resolution |
| `web/` | React + Vite + WebTorrent frontend: browse, seed, download, collections, identity |
| `indexer/` | Cron Worker that rebuilds the index from events into KV |
| `cli/` | Python CLI: magnet parsing, publish, index, ML-KEM crypto, seeding, moderation |
| `specs/` | Gherkin specifications (BDD) |
| `deploy/` | IPFS/Arweave mirror scripts and ENS instructions |
| `scripts/` | Local demos, E2E, crypto interop and mutation testing |

## Quickstart

Prerequisites: Node 20+, Python 3.13+, [Foundry](https://getfoundry.sh). Lean 4 is
optional and only needed for `pytest --testme`.

```bash
npm install
python3 -m venv .venv
.venv/bin/pip install -e "cli[chain,crypto,test]"

make test        # Foundry + pytest (unit/BDD) + vitest
make demo        # local anvil: deploy, publish a magnet (normal + anonymous), rebuild index
make e2e         # anvil + workerd gateway + KV + tracker relay + collection roles + moderation
make e2e-browser # two headless browsers share README.md over WebTorrent/WebRTC
make mutants     # mutation testing: every mutant must die
make interop     # Python <-> TypeScript ML-KEM envelope interop
```

Run the frontend against the gateway:

```bash
(cd gateway && ALLOWED_ORIGIN=http://localhost:5173 npx wrangler dev) &
npm run dev -w web
```

## Share a file or folder

```bash
# create a .torrent + magnet (pure Python, works for files and folders)
anna torrent create ./my-folder \
  --tracker ws://127.0.0.1:8787/tracker \
  --out my-folder.torrent \
  --magnet-out my-folder.magnet

# publish it to the registry (metadata can be an encrypted envelope CID)
anna publish "$(cat my-folder.magnet)" \
  --registry "$REGISTRY_ADDRESS" \
  --metadata-cid ipfs://... \
  --license cc-by

# seed: add my-folder.torrent in qBittorrent/Transmission,
# or for a single file in the browser: npm run dev -w web -> Seed
```

Browser peers need a WebSocket tracker; the gateway provides one at `/tracker`
(`deploy/cloudflared_tunnel.sh` exposes it without Cloudflare secrets). DHT-only
clients work without a tracker. `anna torrent create` only reads the path, never
executes its content.

Untrusted input? Run the CLI inside the sandbox (read-only filesystem, writable
`OUT` only, no network by default):

```bash
OUT=/tmp/share scripts/sandbox.sh .venv/bin/anna torrent create ./untrusted --out /tmp/share/u.torrent
```

## Security and privacy defaults

- No accounts, cookies, analytics or third-party scripts. Keys live in the client.
- On-chain data is only commitments: infohashes, metadata CIDs, roles, timestamps.
- Metadata and files can be encrypted client-side with ML-KEM-768 (FIPS 203) +
  HKDF-SHA256 + AES-256-GCM before leaving the browser or CLI.
- Publishing without a configured key uses a fresh ephemeral address; its key is
  stored with `0600` permissions. Collections and moderation use your wallet.
- Gateways return cacheable public chain data only, with a strict CSP. They never
  receive private keys or plaintext.
- Every index entry can be recomputed from chain events, and every download is
  verified by piece hashes against the infohash.

See [docs/THREAT_MODEL.md](docs/THREAT_MODEL.md) for what is and is not protected,
and [docs/DECISIONS.md](docs/DECISIONS.md) for the architecture choices.

## Phases

| Phase | Delivered |
| --- | --- |
| F0 | Registry contract + Foundry tests, CLI publish (incl. anonymous), local event indexer, anvil demo |
| F1 | Gateway Worker with search UI, KV cache, on-chain reads |
| F2 | WebTorrent seeding/downloading, WebSocket tracker on Durable Objects |
| F3 | Signed collections, owner/editor/viewer roles, permissions UI, CLI management |
| F4 | Rotating CI deploys, IPFS/Arweave mirrors, ENS `anna.gateway` resolution |
| F5 | Dedupe, reputation, moderation flow, E2E, BDD, mutation gates, strict CI |

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/THREAT_MODEL.md](docs/THREAT_MODEL.md)
- [docs/DECISIONS.md](docs/DECISIONS.md)
- [docs/TESTING.md](docs/TESTING.md)
- [MODERATION.md](MODERATION.md)
- [deploy/ens.md](deploy/ens.md)

## License

MIT.

<!-- readmenator-kb-link -->
## Knowledge Base

This project has been analyzed by [ReadMenator](https://github.com/grisuno/ReadMenator),
a zero-token polyglot static analysis tool. Regenerate with
`readmenator . --rebuild`. Committed analysis outputs:

- **[KNOWLEDGE_BASE.md](./KNOWLEDGE_BASE.md)** -- full architecture reference: files, symbols, imports, dependency graph, security findings, communities, taint paths and hotspots.
- **[readmenator-agent/](./readmenator-agent/)** -- grep-friendly agent index (`INDEX.md`, `SYMBOLS.md`, `ARCHITECTURE.md`, `SECURITY.md`, ...).
- **[readmenator-wiki/](./readmenator-wiki/)** -- navigable wiki, one synthesis page per code community.

Heavy generated outputs (maps, API docs, GraphRAG, diagrams) are gitignored and
rebuilt on demand.
<!-- /readmenator-kb-link -->
