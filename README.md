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
make package     # build the CLI wheel/sdist into cli/dist (distribution: anna-p2p)
```

Run the frontend against the gateway:

```bash
(cd gateway && ALLOWED_ORIGIN=http://localhost:5173 npx wrangler dev) &
npm run dev -w web
```

## Share a file or folder

```bash
# local development tracker (reachable only from this machine)
anna torrent create ./my-folder \
  --tracker ws://127.0.0.1:8787/tracker \
  --out my-folder.torrent \
  --magnet-out my-folder.magnet

# sharing with the world: use the public URL of a deployed gateway
anna torrent create ./my-folder \
  --tracker wss://anna-gateway-a.<account>.workers.dev/tracker \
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

One command to get a public link and a matching magnet:

```bash
scripts/share_local.sh ./my-folder   # starts gateway + tunnel, seeds the file, prints magnet
node scripts/download_node.mjs '<magnet>' ./downloads   # download with Node, no torrent client
node scripts/anna_daemon.mjs   # browser downloader at http://127.0.0.1:6880 (works with any BitTorrent peer)
```

Browser peers need a reachable WebSocket tracker; the gateway provides one at
`/tracker`. `127.0.0.1` only works on your machine: a magnet with a localhost
tracker is useless to anyone else (the CLI warns about it). For a public tracker
either deploy the gateway or expose it with `deploy/cloudflared_tunnel.sh`, which
prints a public `https://...` URL; use `wss://<that-host>/tracker` (quick-tunnel
URLs rotate on every run). DHT-only desktop clients work without a tracker.
Browser (WebRTC) peers and TCP/uTP clients such as KTorrent cannot connect to each other; use matching client types. Trackers and peers see IP addresses: anna gives identity anonymity on-chain, not
network anonymity. Use a VPN/Tor if you need that. `anna torrent create` only
reads the path, never executes its content.

Untrusted input? Run the CLI inside the sandbox (read-only filesystem, writable
`OUT` only, no network by default):

```bash
OUT=/tmp/share scripts/sandbox.sh .venv/bin/anna torrent create ./untrusted --out /tmp/share/u.torrent
```

## Book catalog without hosting it

The public Anna's Archive metadata index (title, author, ISBN, md5, ...) can power
discovery without mirroring a single row. anna queries it on demand:

```bash
anna catalog search "cervantes" --limit 10
anna catalog show 0c32068adef42521e257df1358dace57
```

- CLI: talks to the Hugging Face datasets-server API directly (stdlib only).
- Gateway: `GET /api/catalog?q=..&offset=..&limit=..` proxies the same API and caches
  answers in KV (`CATALOG_DATASET`, `CATALOG_CACHE_TTL_SECONDS`, optional `HF_TOKEN`).
- Web: the Catalog tab searches through the gateway and pages through results.
- `anna catalog locate <md5>` finds the record's file on archive.org when Internet Archive
  is the source; for other sources it prints the origin, original filename and ISBN.
- Torrent bridge: `anna catalog torrents sync` pulls Anna's Archive's public torrent list and
  `anna catalog torrents index <torrents_byteoffsets_records.jsonl[.zst]>` indexes the official
  md5 -> torrent + byte offset records locally. Then `locate` also prints the magnet and byte
  range for the torrent that contains the book. Nothing is hosted or committed: both the list
  and the index live in `~/.cache/anna`.

The dataset is metadata only: it tells you what exists, not where to get the file.
Distribution still happens over anna's P2P layer (magnet, seeders, registry).

To link a catalog record with something seedable, publish the md5 with the metadata
URI: `anna publish ... --md5 <md5>` appends `#md5=<md5>` to the metadata CID (the
fragment is public and client-side only, so the CID still resolves). The gateway
joins catalog rows with registry entries by md5, and the Catalog tab shows a Get
button when a matching entry exists (`GET /api/availability?md5=...`, capped to the
most recent registry entries).

## Quota-based storage node

Each node declares how much space it gives and computes its own share, with no
coordinator:

```bash
anna node init --quota 200GB --dir ~/anna
anna node assign --torrents ~/.cache/anna/annas-archive-torrents_20260513.json.gz
anna node status
```

`assign` runs weighted rendezvous hashing over the torrent list (weight = declared
quota, 5 replicas by default), then greedily fills the quota rarest-first using the
torrent seeders. The result is a local `manifest.json`: what this node should keep.
Adding or removing a node only moves the torrents whose top replicas changed.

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
<!-- deploynator-footer -->

---

Deployed with [deploynator](https://github.com/grisuno/deploynator)

<!-- /deploynator-footer -->

<!-- readmenator-kb-link -->
## Knowledge Base

This project has been analyzed by [ReadMenator](https://github.com/grisuno/ReadMenator),
a zero-token polyglot static analysis tool. Regenerate with
`pip install readmenator && readmenator . --rebuild`. Analysis outputs:

- **[KNOWLEDGE_BASE.md](./KNOWLEDGE_BASE.md)** -- Full architecture reference with all
  classes, functions, imports, dependency graphs, UML class diagrams, security
  audit findings, community analysis, taint paths, hotspots, cycles, and more.
- **[readmenator-agent/](./readmenator-agent/)** -- Agent-friendly, grep-optimized index.
  - `INDEX.md` -- Quick reference: what each file does
  - `SYMBOLS.md` -- Every symbol with file:line
  - `ARCHITECTURE.md` -- Internal dependency pairs + external imports
  - `API.md` -- Public function contracts
  - `GOTCHAS.md` -- Change warnings (blast radius, cycles, hotspots)
  - `SECURITY.md` -- Findings by severity with fix hints
  - `MEMORY.md` -- Rules, workflow, style, deliverables, session log
  - `MANIFEST.json` -- Freshness (git_commit + source_fingerprint) + read order
  - `KB_<subsystem>.md` -- Per-subsystem context
  - `recipes/*.md` -- Grounded task guides (add-function, fix-cycle, ...)
- **[readmenator-wiki/](./readmenator-wiki/)** -- Navigable wiki (start here for the big picture).
  - `index.md` -- Entry point: overview, reading order, god nodes, connections
  - `community_*.md` -- One synthesis page per code community
  - `connections.json` -- Typed bridges between communities
  - `queries.md` -- Suggested questions + answer log
  - `REPORT.md` -- Honest audit: coverage, confidence, limits
- **[readmenator-graphrag/](./readmenator-graphrag/)** -- Zero-token GraphRAG index.
  - `index.json` + `REPORTS.md` -- Query with `readmenator . ask "<question>"`
- **[readmenator-apidocs/](./readmenator-apidocs/)** -- API reference (Sphinx/Doxygen style).
  - `index.md` + `modules/*.md` -- Signatures, parameters, returns, raises, examples, call graphs
  - `architecture.md` -- Tiered architecture + execution flows (control flow, call tree, sequence)
  - `classes.md`, `genindex.md`, `COVERAGE.md` -- Hierarchy, A-Z index, doc coverage + warnings
  - `index.html` + `api/` -- Offline searchable browser and machine-readable model (`api/index.json`, `api/modules/*.jsonl` one entity per line)
- **[readmenator-maps/](./readmenator-maps/)** -- Interactive gallery (`index.html`).
  - 5 system maps: architecture, workflow, sequence, dataflow, lifecycle
  - `graph-force.html` -- Force-graph explorer (2D/3D, reach, paths, lenses)
  - `graph-bundle.html` -- Edge bundle explorer (circle + sphere)
  - `components.html` -- Component diagrams
- **[docs/](./docs/)** -- Static site (GitHub Pages ready).
  - Gallery copy + `llms.txt` (agent entry point) + `md/` docs + video
- **[readmenator-diagrams/](./readmenator-diagrams/)** -- Component diagrams.
  - `analysis.json` + `graph LR` markdown + per-component pages + `index.html`
- **[readmenator-rules/](./readmenator-rules/)** -- Suggested Semgrep rules (`*.yml`),
  `yara_rules.yar` (YARA-lite) + `exclusions.yaml` (false-positive blocklist)
- **[readmenator.mp4](./readmenator.mp4)** -- Cinematic synthwave overview video
- **[.cursorrules](./.cursorrules)** -- Generated AI assistant rules
- **[readmenator_audit.sarif](./readmenator_audit.sarif)** -- SARIF v2.1.0 audit (when security scan is on)

Cache (`.readmenator_cache/`), packaged agent skills (`.claude/skills/`), and the
GitHub wiki mirror are also produced on `run`/`--rebuild`.

AI agents: Read `readmenator-wiki/index.md` first for the big picture, then `readmenator-agent/INDEX.md` for grep-friendly lookup.
Developers: Read `KNOWLEDGE_BASE.md` for full architecture reference, open `readmenator-maps/index.html` for the visual gallery.
<!-- /readmenator-kb-link -->

