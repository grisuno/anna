# Concepts

Second-brain semantic layer: nouns map atomically to file sets (EXTRACTED); verbs aggregate structural edges (INFERRED).

| Concept | Files | Mentions | Top Files |
|---------|-------|----------|-----------|
| `cli` | 43 | 69 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py` |
| `web` | 36 | 40 | `gateway/src/tracker.ts`, `web/e2e/daemon.spec.ts`, `web/e2e/private.spec.ts`, `web/e2e/transfer.spec.ts`, `web/playwright.config.ts` |
| `anna` | 23 | 26 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py` |
| `gateway` | 22 | 26 | `gateway/src/abi.ts`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts`, `gateway/src/chain.ts`, `gateway/src/ens.ts` |
| `scripts` | 18 | 18 | `cli/src/anna_cli/ann1.py`, `contracts/lib/forge-std/scripts/vm.py`, `scripts/check_no_rce.py`, `scripts/demo_f0.sh`, `scripts/e2e_bootstrap_index.sh` |
| `error` | 16 | 18 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py` |
| `file` | 14 | 21 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_ann1.py` |
| `fetch` | 13 | 29 | `cli/src/anna_cli/catalog.py`, `cli/tests/test_catalog.py`, `gateway/src/catalog.ts`, `gateway/src/entries.ts`, `gateway/src/tracker.ts` |
| `private` | 12 | 28 | `cli/tests/test_catalog.py`, `cli/tests/test_torrent.py`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_webseed_retry_local.sh`, `scripts/share_local.sh` |
| `parse` | 12 | 15 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py` |
| `magnet` | 11 | 28 | `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_cli.py` |
| `torrent` | 11 | 26 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py` |
| `index` | 11 | 25 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_cli.py` |
| `e2e` | 11 | 19 | `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_ipfs_mirror_local.sh`, `scripts/e2e_local.sh`, `scripts/e2e_webseed_retry_local.sh` |
| `url` | 11 | 16 | `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_catalog.py`, `cli/tests/test_torrent.py` |
| `decrypt` | 10 | 23 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_ann1.py`, `cli/tests/test_cli.py` |
| `tsx` | 10 | 20 | `web/src/App.tsx`, `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx` |
| `load` | 10 | 17 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py` |
| `local` | 10 | 17 | `cli/src/anna_cli/torrent.py`, `cli/tests/test_cli.py`, `cli/tests/test_torrent.py`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_ipfs_mirror_local.sh` |
| `json` | 10 | 11 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_catalog.py` |
| `cleanup` | 10 | 10 | `deploy/cloudflared_tunnel.sh`, `scripts/demo_f0.sh`, `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_local.sh` |
| `catalog` | 9 | 36 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_catalog.py`, `cli/tests/test_cli.py` |
| `rpc` | 9 | 18 | `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/rpc.py`, `cli/tests/test_chain.py`, `cli/tests/test_cli.py`, `cli/tests/test_doctor.py` |
| `create` | 9 | 14 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_abi.py`, `cli/tests/test_cli.py` |
| `normalize` | 9 | 13 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts` |
| `identity` | 8 | 21 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_crypto.py`, `cli/tests/test_encryption_bdd.py`, `cli/tests/test_node.py` |
| `decode` | 8 | 19 | `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/events.py`, `cli/tests/test_abi.py`, `cli/tests/test_bencode.py` |
| `publish` | 8 | 16 | `cli/src/anna_cli/main.py`, `cli/tests/test_abi.py`, `cli/tests/test_cli.py`, `cli/tests/test_publish_bdd.py`, `scripts/e2e_bootstrap_index.sh` |
| `chain` | 8 | 15 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/rpc.py`, `cli/tests/test_chain.py`, `cli/tests/test_cli.py` |
| `run` | 8 | 14 | `cli/src/anna_cli/doctor.py`, `cli/tests/test_cli.py`, `cli/tests/test_doctor.py`, `cli/tests/test_publish_bdd.py`, `scripts/mutants.py` |
| `without` | 8 | 12 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_catalog.py`, `cli/tests/test_chain.py` |
| `log` | 8 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_events.py`, `cli/tests/test_index.py`, `cli/tests/test_ipfs.py` |
| `build` | 8 | 10 | `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/torrent.py`, `cli/tests/test_aa_torrents.py` |
| `components` | 8 | 8 | `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx` |
| `deploy` | 8 | 8 | `deploy/cloudflared_tunnel.sh`, `deploy/install_cloudflared.sh`, `deploy/install_kubo.sh`, `deploy/ipfs_mirror.sh`, `scripts/demo_f0.sh` |
| `registry` | 8 | 8 | `cli/src/anna_cli/events.py`, `cli/tests/test_torrent.py`, `gateway/src/bridge.ts`, `indexer/src/events.ts`, `indexer/test/scan.test.ts` |
| `crypto` | 7 | 14 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/crypto.py`, `cli/tests/test_crypto.py`, `scripts/interop_crypto.sh`, `web/src/lib/crypto.ts` |
| `events` | 7 | 14 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_events.py`, `cli/tests/test_index.py`, `contracts/lib/forge-std/scripts/vm.py` |
| `key` | 7 | 14 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_ann1.py` |
| `tracker` | 7 | 14 | `cli/tests/test_cli.py`, `gateway/src/tracker-protocol.ts`, `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`, `gateway/test/tracker.test.ts` |
| `webseed` | 7 | 14 | `scripts/e2e_bootstrap_index.sh`, `scripts/e2e_ipfs_mirror_local.sh`, `scripts/e2e_webseed_retry_local.sh`, `scripts/e2e_webseed_rotation.sh`, `scripts/e2e_webseed_swap_local.sh` |
| `collections` | 7 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `indexer/src/events.ts`, `indexer/test/scan.test.ts`, `web/src/components/CollectionsPanel.tsx` |
| `get` | 7 | 11 | `cli/src/anna_cli/rpc.py`, `cli/tests/test_cli.py`, `contracts/lib/forge-std/scripts/vm.py`, `indexer/test/scan.test.ts`, `indexer/test/worker.test.ts` |
| `metadata` | 7 | 8 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `cli/tests/test_cli.py`, `cli/tests/test_events.py` |
| `client` | 7 | 7 | `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bridge.py`, `gateway/src/chain.ts`, `indexer/src/scan.ts`, `indexer/test/scan.test.ts` |
| `md5` | 6 | 21 | `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/tests/test_bridge.py`, `cli/tests/test_catalog.py`, `cli/tests/test_cli.py` |
| `node` | 6 | 18 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_ann1.py`, `cli/tests/test_node.py`, `web/src/lib/private-fetch-node.js` |
| `panel` | 6 | 18 | `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/PrivatePanel.tsx` |
| `rejects` | 6 | 11 | `cli/tests/test_ann1.py`, `cli/tests/test_bencode.py`, `cli/tests/test_bridge.py`, `cli/tests/test_catalog.py`, `cli/tests/test_crypto.py` |
| `write` | 6 | 11 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py`, `scripts/share_local.sh`, `web/src/lib/private-fetch-node.js` |

## Verb Edges

| Source | Verb | Target | Strength |
|--------|------|--------|----------|
| `cli` | `depends_on` | `anna` | 1.00 |
| `tsx` | `depends_on` | `web` | 0.92 |
| `anna` | `depends_on` | `cli` | 0.74 |
| `components` | `depends_on` | `web` | 0.69 |
| `build` | `depends_on` | `anna` | 0.64 |
| `build` | `depends_on` | `cli` | 0.64 |
| `load` | `depends_on` | `anna` | 0.64 |
| `load` | `depends_on` | `cli` | 0.64 |
| `cli` | `depends_on` | `error` | 0.62 |
| `torrent` | `depends_on` | `anna` | 0.62 |
| `torrent` | `depends_on` | `cli` | 0.62 |
| `index` | `depends_on` | `anna` | 0.56 |
| `index` | `depends_on` | `cli` | 0.56 |
| `magnet` | `depends_on` | `anna` | 0.56 |
| `magnet` | `depends_on` | `cli` | 0.56 |
| `node` | `depends_on` | `anna` | 0.56 |
| `node` | `depends_on` | `cli` | 0.56 |
| `panel` | `depends_on` | `web` | 0.56 |
| `create` | `depends_on` | `anna` | 0.54 |
| `create` | `depends_on` | `cli` | 0.54 |
| `collections` | `depends_on` | `anna` | 0.51 |
| `collections` | `depends_on` | `cli` | 0.51 |
| `decrypt` | `depends_on` | `anna` | 0.51 |
| `decrypt` | `depends_on` | `cli` | 0.51 |
| `write` | `depends_on` | `anna` | 0.51 |
| `write` | `depends_on` | `cli` | 0.51 |
| `catalog` | `depends_on` | `anna` | 0.49 |
| `catalog` | `depends_on` | `cli` | 0.49 |
| `publish` | `depends_on` | `anna` | 0.49 |
| `publish` | `depends_on` | `cli` | 0.49 |
| `anna` | `depends_on` | `error` | 0.41 |
| `build` | `depends_on` | `error` | 0.41 |
| `load` | `depends_on` | `error` | 0.41 |
| `torrent` | `depends_on` | `error` | 0.38 |
| `magnet` | `depends_on` | `error` | 0.36 |
| `node` | `depends_on` | `error` | 0.36 |
| `web` | `depends_on` | `url` | 0.36 |
| `create` | `depends_on` | `error` | 0.33 |
| `index` | `depends_on` | `error` | 0.33 |
| `web` | `depends_on` | `collections` | 0.33 |
| `web` | `depends_on` | `gateway` | 0.33 |
| `web` | `depends_on` | `registry` | 0.33 |
| `decrypt` | `depends_on` | `error` | 0.31 |
| `write` | `depends_on` | `error` | 0.31 |
| `catalog` | `depends_on` | `error` | 0.28 |
| `publish` | `depends_on` | `error` | 0.28 |
| `cli` | `depends_on` | `parse` | 0.26 |
| `collections` | `depends_on` | `error` | 0.26 |
| `index` | `depends_on` | `gateway` | 0.26 |
| `tsx` | `depends_on` | `collections` | 0.26 |

## Dialectic Prompts

- Thesis: `anna` centralizes 23 files; Antithesis: `cli` pulls 43 files with 21 shared (Jaccard 0.47); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `anna` centralizes 23 files; Antithesis: `error` pulls 16 files with 11 shared (Jaccard 0.39); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `build` centralizes 8 files; Antithesis: `torrent` pulls 11 files with 5 shared (Jaccard 0.36); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `catalog` centralizes 9 files; Antithesis: `md5` pulls 6 files with 4 shared (Jaccard 0.36); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `deploy` pulls 8 files with 5 shared (Jaccard 0.38); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `e2e` pulls 11 files with 6 shared (Jaccard 0.40); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `local` pulls 10 files with 5 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `scripts` pulls 18 files with 9 shared (Jaccard 0.47); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `webseed` pulls 7 files with 4 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cli` centralizes 43 files; Antithesis: `error` pulls 16 files with 15 shared (Jaccard 0.34); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
