# Concepts

Second-brain semantic layer: nouns map atomically to file sets (EXTRACTED); verbs aggregate structural edges (INFERRED).

| Concept | Files | Mentions | Top Files |
|---------|-------|----------|-----------|
| `cli` | 50 | 80 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py` |
| `web` | 36 | 40 | `gateway/src/tracker.ts`, `web/e2e/daemon.spec.ts`, `web/e2e/private.spec.ts`, `web/e2e/transfer.spec.ts`, `web/playwright.config.ts` |
| `anna` | 26 | 29 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py` |
| `gateway` | 22 | 26 | `gateway/src/abi.ts`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts`, `gateway/src/chain.ts`, `gateway/src/ens.ts` |
| `scripts` | 18 | 18 | `cli/src/anna_cli/ann1.py`, `contracts/lib/forge-std/scripts/vm.py`, `scripts/check_no_rce.py`, `scripts/demo_f0.sh`, `scripts/e2e_bootstrap_index.sh` |
| `error` | 17 | 19 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py` |
| `file` | 16 | 28 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py` |
| `fetch` | 13 | 29 | `cli/src/anna_cli/catalog.py`, `cli/tests/test_catalog.py`, `gateway/src/catalog.ts`, `gateway/src/entries.ts`, `gateway/src/tracker.ts` |
| `parse` | 13 | 16 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py` |
| `private` | 12 | 28 | `cli/tests/test_catalog.py`, `cli/tests/test_torrent.py`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_webseed_retry_local.sh`, `scripts/share_local.sh` |
| `torrent` | 12 | 27 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py` |
| `magnet` | 11 | 28 | `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_cli.py` |
| `index` | 11 | 25 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_cli.py` |
| `e2e` | 11 | 19 | `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_ipfs_mirror_local.sh`, `scripts/e2e_local.sh`, `scripts/e2e_webseed_retry_local.sh` |
| `load` | 11 | 18 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/config.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py` |
| `url` | 11 | 16 | `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_catalog.py`, `cli/tests/test_torrent.py` |
| `json` | 11 | 12 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/node.py` |
| `decrypt` | 10 | 23 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_ann1.py`, `cli/tests/test_cli.py` |
| `tsx` | 10 | 20 | `web/src/App.tsx`, `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx` |
| `local` | 10 | 17 | `cli/src/anna_cli/torrent.py`, `cli/tests/test_cli.py`, `cli/tests/test_torrent.py`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_ipfs_mirror_local.sh` |
| `run` | 10 | 16 | `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_cli.py`, `cli/tests/test_doctor.py` |
| `create` | 10 | 15 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`, `cli/src/anna_cli/transport.py`, `cli/tests/test_abi.py` |
| `cleanup` | 10 | 10 | `deploy/cloudflared_tunnel.sh`, `scripts/demo_f0.sh`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_local.sh` |
| `catalog` | 9 | 37 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_catalog.py`, `cli/tests/test_cli.py` |
| `rpc` | 9 | 19 | `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/rpc.py`, `cli/tests/test_chain.py`, `cli/tests/test_cli.py`, `cli/tests/test_doctor.py` |
| `normalize` | 9 | 13 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts` |
| `log` | 9 | 12 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_events.py`, `cli/tests/test_index.py` |
| `identity` | 8 | 21 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_crypto.py`, `cli/tests/test_encryption_bdd.py`, `cli/tests/test_node.py` |
| `decode` | 8 | 19 | `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/events.py`, `cli/tests/test_abi.py`, `cli/tests/test_bencode.py` |
| `publish` | 8 | 16 | `cli/src/anna_cli/main.py`, `cli/tests/test_abi.py`, `cli/tests/test_cli.py`, `cli/tests/test_publish_bdd.py`, `scripts/e2e_bootstrap_index.sh` |
| `chain` | 8 | 15 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/rpc.py`, `cli/tests/test_chain.py`, `cli/tests/test_cli.py` |
| `without` | 8 | 13 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_catalog.py`, `cli/tests/test_chain.py` |
| `get` | 8 | 12 | `cli/src/anna_cli/node.py`, `cli/src/anna_cli/rpc.py`, `cli/tests/test_cli.py`, `contracts/lib/forge-std/scripts/vm.py`, `indexer/test/scan.test.ts` |
| `build` | 8 | 10 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py` |
| `client` | 8 | 8 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/transport.py`, `gateway/src/chain.ts`, `indexer/src/scan.ts` |
| `components` | 8 | 8 | `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx` |
| `deploy` | 8 | 8 | `deploy/cloudflared_tunnel.sh`, `deploy/install_cloudflared.sh`, `deploy/install_kubo.sh`, `deploy/ipfs_mirror.sh`, `scripts/demo_f0.sh` |
| `registry` | 8 | 8 | `cli/src/anna_cli/events.py`, `cli/tests/test_torrent.py`, `gateway/src/bridge.ts`, `indexer/src/events.ts`, `indexer/test/scan.test.ts` |
| `md5` | 7 | 22 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `cli/tests/test_catalog.py` |
| `crypto` | 7 | 14 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/crypto.py`, `cli/tests/test_crypto.py`, `scripts/interop_crypto.sh`, `web/src/lib/crypto.ts` |
| `events` | 7 | 14 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_events.py`, `cli/tests/test_index.py`, `contracts/lib/forge-std/scripts/vm.py` |
| `key` | 7 | 14 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_ann1.py` |
| `rejects` | 7 | 14 | `cli/tests/test_ann1.py`, `cli/tests/test_bencode.py`, `cli/tests/test_bridge.py`, `cli/tests/test_catalog.py`, `cli/tests/test_crypto.py` |
| `tracker` | 7 | 14 | `cli/tests/test_cli.py`, `gateway/src/tracker-protocol.ts`, `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`, `gateway/test/tracker.test.ts` |
| `webseed` | 7 | 14 | `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_ipfs_mirror_local.sh`, `scripts/e2e_webseed_retry_local.sh`, `scripts/e2e_webseed_rotation.sh`, `scripts/e2e_webseed_swap_local.sh` |
| `write` | 7 | 12 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_config.py`, `scripts/share_local.sh` |
| `collections` | 7 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `indexer/src/events.ts`, `indexer/test/scan.test.ts`, `web/src/components/CollectionsPanel.tsx` |
| `fake` | 7 | 10 | `cli/tests/test_catalog.py`, `cli/tests/test_cli.py`, `cli/tests/test_seed.py`, `cli/tests/test_transport.py`, `gateway/test/tracker.test.ts` |
| `metadata` | 7 | 8 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `cli/tests/test_cli.py`, `cli/tests/test_events.py` |
| `node` | 6 | 23 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_ann1.py`, `cli/tests/test_node.py`, `web/src/lib/private-fetch-node.js` |

## Verb Edges

| Source | Verb | Target | Strength |
|--------|------|--------|----------|
| `cli` | `depends_on` | `anna` | 1.00 |
| `tsx` | `depends_on` | `web` | 0.78 |
| `anna` | `depends_on` | `cli` | 0.70 |
| `build` | `depends_on` | `anna` | 0.61 |
| `build` | `depends_on` | `cli` | 0.61 |
| `load` | `depends_on` | `anna` | 0.61 |
| `load` | `depends_on` | `cli` | 0.61 |
| `torrent` | `depends_on` | `anna` | 0.61 |
| `torrent` | `depends_on` | `cli` | 0.61 |
| `components` | `depends_on` | `web` | 0.59 |
| `cli` | `depends_on` | `error` | 0.57 |
| `run` | `depends_on` | `anna` | 0.57 |
| `index` | `depends_on` | `anna` | 0.54 |
| `index` | `depends_on` | `cli` | 0.54 |
| `run` | `depends_on` | `cli` | 0.54 |
| `magnet` | `depends_on` | `anna` | 0.52 |
| `magnet` | `depends_on` | `cli` | 0.52 |
| `node` | `depends_on` | `anna` | 0.52 |
| `node` | `depends_on` | `cli` | 0.52 |
| `create` | `depends_on` | `anna` | 0.50 |
| `create` | `depends_on` | `cli` | 0.50 |
| `write` | `depends_on` | `anna` | 0.50 |
| `write` | `depends_on` | `cli` | 0.50 |
| `collections` | `depends_on` | `anna` | 0.48 |
| `collections` | `depends_on` | `cli` | 0.48 |
| `decrypt` | `depends_on` | `anna` | 0.48 |
| `decrypt` | `depends_on` | `cli` | 0.48 |
| `catalog` | `depends_on` | `anna` | 0.46 |
| `catalog` | `depends_on` | `cli` | 0.46 |
| `publish` | `depends_on` | `anna` | 0.46 |
| `publish` | `depends_on` | `cli` | 0.46 |
| `anna` | `depends_on` | `error` | 0.35 |
| `build` | `depends_on` | `error` | 0.35 |
| `load` | `depends_on` | `error` | 0.35 |
| `torrent` | `depends_on` | `error` | 0.33 |
| `magnet` | `depends_on` | `error` | 0.30 |
| `node` | `depends_on` | `error` | 0.30 |
| `run` | `depends_on` | `error` | 0.30 |
| `cli` | `depends_on` | `file` | 0.28 |
| `create` | `depends_on` | `error` | 0.28 |
| `index` | `depends_on` | `error` | 0.28 |
| `web` | `depends_on` | `url` | 0.28 |
| `write` | `depends_on` | `error` | 0.28 |
| `cli` | `depends_on` | `json` | 0.26 |
| `cli` | `depends_on` | `load` | 0.26 |
| `decrypt` | `depends_on` | `error` | 0.26 |
| `web` | `depends_on` | `collections` | 0.26 |
| `web` | `depends_on` | `gateway` | 0.26 |
| `web` | `depends_on` | `registry` | 0.26 |
| `catalog` | `depends_on` | `error` | 0.24 |

## Dialectic Prompts

- Thesis: `anna` centralizes 26 files; Antithesis: `cli` pulls 50 files with 24 shared (Jaccard 0.46); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `anna` centralizes 26 files; Antithesis: `error` pulls 17 files with 12 shared (Jaccard 0.39); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `build` centralizes 8 files; Antithesis: `torrent` pulls 12 files with 5 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `catalog` centralizes 9 files; Antithesis: `md5` pulls 7 files with 4 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `deploy` pulls 8 files with 5 shared (Jaccard 0.38); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `e2e` pulls 11 files with 6 shared (Jaccard 0.40); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `local` pulls 10 files with 5 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `scripts` pulls 18 files with 9 shared (Jaccard 0.47); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `webseed` pulls 7 files with 4 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cli` centralizes 50 files; Antithesis: `error` pulls 17 files with 16 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
