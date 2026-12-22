# Concepts

Second-brain semantic layer: nouns map atomically to file sets (EXTRACTED); verbs aggregate structural edges (INFERRED).

| Concept | Files | Mentions | Top Files |
|---------|-------|----------|-----------|
| `cli` | 40 | 64 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py` |
| `web` | 36 | 40 | `gateway/src/tracker.ts`, `web/e2e/daemon.spec.ts`, `web/e2e/private.spec.ts`, `web/e2e/transfer.spec.ts`, `web/playwright.config.ts` |
| `gateway` | 22 | 26 | `gateway/src/abi.ts`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts`, `gateway/src/chain.ts`, `gateway/src/ens.ts` |
| `anna` | 22 | 25 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py` |
| `scripts` | 18 | 18 | `cli/src/anna_cli/ann1.py`, `contracts/lib/forge-std/scripts/vm.py`, `scripts/check_no_rce.py`, `scripts/demo_f0.sh`, `scripts/e2e_bootstrap_index.sh` |
| `error` | 15 | 17 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py` |
| `file` | 14 | 21 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_ann1.py` |
| `fetch` | 13 | 29 | `cli/src/anna_cli/catalog.py`, `cli/tests/test_catalog.py`, `gateway/src/catalog.ts`, `gateway/src/entries.ts`, `gateway/src/tracker.ts` |
| `private` | 12 | 28 | `cli/tests/test_catalog.py`, `cli/tests/test_torrent.py`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_webseed_retry_local.sh`, `scripts/share_local.sh` |
| `parse` | 12 | 15 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py` |
| `magnet` | 11 | 28 | `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_cli.py` |
| `torrent` | 11 | 25 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py` |
| `index` | 11 | 22 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_cli.py` |
| `e2e` | 11 | 19 | `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_ipfs_mirror_local.sh`, `scripts/e2e_local.sh`, `scripts/e2e_webseed_retry_local.sh` |
| `url` | 11 | 16 | `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_catalog.py`, `cli/tests/test_torrent.py` |
| `tsx` | 10 | 20 | `web/src/App.tsx`, `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx` |
| `local` | 10 | 17 | `cli/src/anna_cli/torrent.py`, `cli/tests/test_cli.py`, `cli/tests/test_torrent.py`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_ipfs_mirror_local.sh` |
| `cleanup` | 10 | 10 | `deploy/cloudflared_tunnel.sh`, `scripts/demo_f0.sh`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_local.sh` |
| `catalog` | 9 | 36 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_catalog.py`, `cli/tests/test_cli.py` |
| `decrypt` | 9 | 22 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_ann1.py`, `cli/tests/test_cli.py` |
| `load` | 9 | 16 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_node.py` |
| `normalize` | 9 | 13 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts` |
| `json` | 9 | 10 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_catalog.py`, `cli/tests/test_cli.py` |
| `identity` | 8 | 21 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_crypto.py`, `cli/tests/test_encryption_bdd.py`, `cli/tests/test_node.py` |
| `decode` | 8 | 18 | `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/events.py`, `cli/tests/test_abi.py`, `cli/tests/test_bencode.py` |
| `publish` | 8 | 15 | `cli/src/anna_cli/main.py`, `cli/tests/test_abi.py`, `cli/tests/test_cli.py`, `cli/tests/test_publish_bdd.py`, `scripts/e2e_bootstrap_index.sh` |
| `create` | 8 | 13 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_abi.py`, `cli/tests/test_cli.py` |
| `components` | 8 | 8 | `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx` |
| `deploy` | 8 | 8 | `deploy/cloudflared_tunnel.sh`, `deploy/install_cloudflared.sh`, `deploy/install_kubo.sh`, `deploy/ipfs_mirror.sh`, `scripts/demo_f0.sh` |
| `registry` | 8 | 8 | `cli/src/anna_cli/events.py`, `cli/tests/test_torrent.py`, `gateway/src/bridge.ts`, `indexer/src/events.ts`, `indexer/test/scan.test.ts` |
| `crypto` | 7 | 14 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/crypto.py`, `cli/tests/test_crypto.py`, `scripts/interop_crypto.sh`, `web/src/lib/crypto.ts` |
| `key` | 7 | 14 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_ann1.py` |
| `tracker` | 7 | 14 | `cli/tests/test_cli.py`, `gateway/src/tracker-protocol.ts`, `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`, `gateway/test/tracker.test.ts` |
| `webseed` | 7 | 14 | `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_ipfs_mirror_local.sh`, `scripts/e2e_webseed_retry_local.sh`, `scripts/e2e_webseed_rotation.sh`, `scripts/e2e_webseed_swap_local.sh` |
| `collections` | 7 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `indexer/src/events.ts`, `indexer/test/scan.test.ts`, `web/src/components/CollectionsPanel.tsx` |
| `events` | 7 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_events.py`, `cli/tests/test_index.py`, `contracts/lib/forge-std/scripts/vm.py` |
| `metadata` | 7 | 8 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `cli/tests/test_cli.py`, `cli/tests/test_events.py` |
| `client` | 7 | 7 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bridge.py`, `gateway/src/chain.ts`, `indexer/src/scan.ts`, `indexer/test/scan.test.ts` |
| `md5` | 6 | 21 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `cli/tests/test_catalog.py`, `cli/tests/test_cli.py` |
| `node` | 6 | 18 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_ann1.py`, `cli/tests/test_node.py`, `web/src/lib/private-fetch-node.js` |
| `panel` | 6 | 18 | `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/PrivatePanel.tsx` |
| `run` | 6 | 12 | `cli/tests/test_cli.py`, `cli/tests/test_publish_bdd.py`, `scripts/mutants.py`, `web/e2e/daemon.spec.ts`, `web/src/components/CollectionsPanel.tsx` |
| `write` | 6 | 11 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py`, `scripts/share_local.sh`, `web/src/lib/private-fetch-node.js` |
| `get` | 6 | 10 | `cli/src/anna_cli/rpc.py`, `contracts/lib/forge-std/scripts/vm.py`, `indexer/test/scan.test.ts`, `indexer/test/worker.test.ts`, `web/src/lib/gateway.ts` |
| `chain` | 6 | 9 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/rpc.py`, `gateway/src/chain.ts`, `scripts/e2e_bootstrap_index.sh` |
| `encrypt` | 6 | 9 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_ann1.py`, `cli/tests/test_cli.py`, `cli/tests/test_encryption_bdd.py` |
| `log` | 6 | 9 | `cli/src/anna_cli/events.py`, `cli/tests/test_events.py`, `cli/tests/test_ipfs.py`, `indexer/src/events.ts`, `indexer/test/events.test.ts` |
| `address` | 6 | 8 | `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_abi.py`, `cli/tests/test_events.py` |
| `build` | 6 | 7 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_ann1.py` |
| `indexer` | 6 | 6 | `indexer/src/events.ts`, `indexer/src/scan.ts`, `indexer/src/worker.ts`, `indexer/test/events.test.ts`, `indexer/test/scan.test.ts` |

## Verb Edges

| Source | Verb | Target | Strength |
|--------|------|--------|----------|
| `tsx` | `depends_on` | `web` | 1.00 |
| `cli` | `depends_on` | `anna` | 0.94 |
| `components` | `depends_on` | `web` | 0.75 |
| `anna` | `depends_on` | `cli` | 0.72 |
| `build` | `depends_on` | `anna` | 0.61 |
| `build` | `depends_on` | `cli` | 0.61 |
| `panel` | `depends_on` | `web` | 0.61 |
| `torrent` | `depends_on` | `anna` | 0.61 |
| `torrent` | `depends_on` | `cli` | 0.61 |
| `cli` | `depends_on` | `error` | 0.58 |
| `node` | `depends_on` | `anna` | 0.58 |
| `node` | `depends_on` | `cli` | 0.58 |
| `address` | `depends_on` | `anna` | 0.56 |
| `address` | `depends_on` | `cli` | 0.56 |
| `index` | `depends_on` | `anna` | 0.56 |
| `index` | `depends_on` | `cli` | 0.56 |
| `magnet` | `depends_on` | `anna` | 0.56 |
| `magnet` | `depends_on` | `cli` | 0.56 |
| `collections` | `depends_on` | `anna` | 0.53 |
| `collections` | `depends_on` | `cli` | 0.53 |
| `write` | `depends_on` | `anna` | 0.53 |
| `write` | `depends_on` | `cli` | 0.53 |
| `create` | `depends_on` | `anna` | 0.50 |
| `create` | `depends_on` | `cli` | 0.50 |
| `decrypt` | `depends_on` | `anna` | 0.50 |
| `decrypt` | `depends_on` | `cli` | 0.50 |
| `encrypt` | `depends_on` | `anna` | 0.50 |
| `encrypt` | `depends_on` | `cli` | 0.50 |
| `catalog` | `depends_on` | `anna` | 0.47 |
| `catalog` | `depends_on` | `cli` | 0.47 |
| `publish` | `depends_on` | `anna` | 0.47 |
| `publish` | `depends_on` | `cli` | 0.47 |
| `build` | `depends_on` | `error` | 0.42 |
| `anna` | `depends_on` | `error` | 0.39 |
| `node` | `depends_on` | `error` | 0.39 |
| `torrent` | `depends_on` | `error` | 0.39 |
| `web` | `depends_on` | `url` | 0.39 |
| `magnet` | `depends_on` | `error` | 0.36 |
| `web` | `depends_on` | `collections` | 0.36 |
| `web` | `depends_on` | `gateway` | 0.36 |
| `web` | `depends_on` | `registry` | 0.36 |
| `index` | `depends_on` | `error` | 0.33 |
| `write` | `depends_on` | `error` | 0.33 |
| `address` | `depends_on` | `error` | 0.31 |
| `create` | `depends_on` | `error` | 0.31 |
| `decrypt` | `depends_on` | `error` | 0.31 |
| `encrypt` | `depends_on` | `error` | 0.31 |
| `catalog` | `depends_on` | `error` | 0.28 |
| `collections` | `depends_on` | `error` | 0.28 |
| `index` | `depends_on` | `gateway` | 0.28 |

## Dialectic Prompts

- Thesis: `anna` centralizes 22 files; Antithesis: `cli` pulls 40 files with 20 shared (Jaccard 0.48); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `anna` centralizes 22 files; Antithesis: `error` pulls 15 files with 11 shared (Jaccard 0.42); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `build` centralizes 6 files; Antithesis: `magnet` pulls 11 files with 4 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `build` centralizes 6 files; Antithesis: `torrent` pulls 11 files with 5 shared (Jaccard 0.42); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `catalog` centralizes 9 files; Antithesis: `md5` pulls 6 files with 4 shared (Jaccard 0.36); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `deploy` pulls 8 files with 5 shared (Jaccard 0.38); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `e2e` pulls 11 files with 6 shared (Jaccard 0.40); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `local` pulls 10 files with 5 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `scripts` pulls 18 files with 9 shared (Jaccard 0.47); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `webseed` pulls 7 files with 4 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
