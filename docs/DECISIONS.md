# Decisions

| # | Decision | Rationale |
| --- | --- | --- |
| 1 | Project name stays `anna` | Neutral, short, already used for the working directory and package names. |
| 2 | Chain: Base Sepolia first, then Base mainnet | Cheap L2, fast finality, standard EVM tooling. Testnet first keeps the PoC riskless; the same code deploys to mainnet. |
| 3 | Frontend: React + Vite + TypeScript | Requested; large WebTorrent/viem ecosystem; static output mirrors cleanly to IPFS/Arweave. |
| 4 | CLI: Python with optional extras | Requested (`py/anna`); extras keep the base install dependency-free (`chain`, `crypto`, `seed`). |
| 5 | Content: BitTorrent v2 / WebTorrent, magnet as universal id | Content-addressed, verifiable, no server needed; browser seeding via WebRTC; DHT discovery without a central tracker. |
| 6 | Registry: append-only per infohash, metadata updates by submitter/moderator | Dedupe is enforced on-chain; moderation can delist without deleting history. |
| 7 | Index: events are the source of truth, gateways are caches | No single server to trust or take down; anyone replays logs. |
| 8 | Collections: on-chain roles + EIP-712 signed creation | Roles are auditable; signatures let a relayer pay gas without custody. |
| 9 | E2E: ML-KEM-768 + HKDF-SHA256 + AES-256-GCM | Post-quantum KEM (FIPS 203), standard KDF/AEAD available in WebCrypto and Python; envelope interoperates across languages. |
| 10 | No ZK-SNARK circuits in v1 | The chain only sees commitments/CIDs; full zero-knowledge membership proofs are roadmap work requiring a circuit toolchain. We do not claim more than implemented. |
| 11 | Tracker: one lobby Durable Object, isolated by info hash | Simple magnets; validated messages and caps; shard by info hash when scale requires. |
| 12 | Cache/index storage: KV; D1 as an option | KV is cheap and enough for a read-mostly JSON index; the index document is rebuildable so consistency requirements are low. |
| 13 | Gateway reads chain directly; indexer runs in parallel | Minimizes moving parts for F1, while the indexer provides a verifiable prebuilt snapshot. |
| 14 | Strict CSP, no CORS by default, no cookies/analytics | Zero-trust defaults; the gateway only allows cross-origin reads when `ALLOWED_ORIGIN` is set for local dev. |
| 15 | Anonymous publish: ephemeral address when no key is configured | Reduces linkability by default; key saved with `0600`. Funding the ephemeral address can still link it on-chain, which is documented. |
| 16 | Python JSON-RPC client instead of web3.py | Fewer dependencies, testable pure ABI helpers, the same keccak/ABI code used by the indexer. |
| 17 | Testing: Foundry + pytest + Gherkin + vitest + mutation + cross-language interop + shell E2E | Each layer covers a different failure mode; mutation gates test quality. |
| 18 | testme laws are self-contained modules | testme's Lean subset only allows testme imports and same-module functions; the laws mirror `anna_cli.pure`. Full verification needs the Testme Lean library and a Lean toolchain. |
| 19 | Wallet signatures are ECDSA; PQ signatures are roadmap | ML-DSA wallet support is not yet standard in EIP-1193 wallets. Content encryption is already PQ. |
| 21 | Browser E2E with Playwright Chromium | Two real browser contexts exercise WebTorrent/WebRTC end to end instead of only unit-testing the tracker. |
| 20 | Deploys: cloudflared needs no secret; Workers deploys do | A cloudflared quick tunnel exposes a local gateway with zero credentials. `wrangler deploy` to workers.dev needs `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`. IPFS/Arweave credentials are never committed. |
