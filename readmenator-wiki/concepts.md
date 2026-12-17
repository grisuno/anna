# Concepts

Second-brain semantic layer: nouns map atomically to file sets (EXTRACTED); verbs aggregate structural edges (INFERRED).

| Concept | Files | Mentions | Top Files |
|---------|-------|----------|-----------|
| `web` | 26 | 27 | `gateway/src/tracker.ts`, `web/e2e/transfer.spec.ts`, `web/playwright.config.ts`, `web/src/App.tsx`, `web/src/components/CollectionsPanel.tsx` |
| `cli` | 24 | 39 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/events.py` |
| `gateway` | 16 | 20 | `gateway/src/abi.ts`, `gateway/src/chain.ts`, `gateway/src/ens.ts`, `gateway/src/entries.ts`, `gateway/src/index.ts` |
| `anna` | 13 | 13 | `cli/src/anna_cli/__init__.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/events.py` |
| `magnet` | 8 | 23 | `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_cli.py`, `cli/tests/test_magnet.py`, `cli/tests/test_publish_bdd.py` |
| `tsx` | 8 | 16 | `web/src/App.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx` |
| `index` | 7 | 13 | `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_cli.py`, `cli/tests/test_index.py`, `gateway/src/index.ts` |
| `collections` | 7 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `indexer/src/events.ts`, `indexer/test/scan.test.ts`, `web/src/components/CollectionsPanel.tsx` |
| `events` | 7 | 11 | `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/tests/test_events.py`, `cli/tests/test_index.py`, `contracts/lib/forge-std/scripts/vm.py` |
| `error` | 7 | 9 | `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/rpc.py`, `cli/tests/test_cli.py` |
| `identity` | 6 | 16 | `cli/src/anna_cli/crypto.py`, `cli/tests/test_crypto.py`, `cli/tests/test_encryption_bdd.py`, `web/src/components/IdentityPanel.tsx`, `web/src/lib/crypto.ts` |
| `log` | 6 | 9 | `cli/src/anna_cli/events.py`, `cli/tests/test_events.py`, `cli/tests/test_ipfs.py`, `indexer/src/events.ts`, `indexer/test/events.test.ts` |
| `address` | 6 | 8 | `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_abi.py`, `cli/tests/test_events.py` |
| `decrypt` | 6 | 8 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_cli.py`, `cli/tests/test_encryption_bdd.py`, `web/src/components/DownloadPanel.tsx` |
| `components` | 6 | 6 | `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx` |
| `indexer` | 6 | 6 | `indexer/src/events.ts`, `indexer/src/scan.ts`, `indexer/src/worker.ts`, `indexer/test/events.test.ts`, `indexer/test/scan.test.ts` |
| `scripts` | 6 | 6 | `contracts/lib/forge-std/scripts/vm.py`, `scripts/demo_f0.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_local.sh`, `scripts/interop_crypto.sh` |
| `decode` | 5 | 13 | `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/events.py`, `cli/tests/test_abi.py`, `cli/tests/test_events.py`, `indexer/src/events.ts` |
| `crypto` | 5 | 11 | `cli/src/anna_cli/crypto.py`, `cli/tests/test_crypto.py`, `scripts/interop_crypto.sh`, `web/src/lib/crypto.ts`, `web/test/crypto.test.ts` |
| `tracker` | 5 | 11 | `gateway/src/tracker-protocol.ts`, `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`, `gateway/test/tracker.test.ts`, `web/src/lib/magnet.ts` |
| `publish` | 5 | 10 | `cli/src/anna_cli/main.py`, `cli/tests/test_abi.py`, `cli/tests/test_cli.py`, `cli/tests/test_publish_bdd.py`, `web/src/components/SeedPanel.tsx` |
| `get` | 5 | 9 | `cli/src/anna_cli/rpc.py`, `contracts/lib/forge-std/scripts/vm.py`, `indexer/test/scan.test.ts`, `indexer/test/worker.test.ts`, `web/src/lib/gateway.ts` |
| `encrypt` | 5 | 7 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_cli.py`, `cli/tests/test_encryption_bdd.py`, `web/src/lib/crypto.ts` |
| `file` | 5 | 6 | `cli/src/anna_cli/ipfs.py`, `cli/tests/test_ipfs.py`, `contracts/lib/forge-std/scripts/vm.py`, `web/src/components/DownloadPanel.tsx`, `web/src/lib/torrent.ts` |
| `create` | 5 | 5 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `cli/tests/test_abi.py`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/IdentityPanel.tsx` |
| `deploy` | 5 | 5 | `deploy/cloudflared_tunnel.sh`, `deploy/ipfs_mirror.sh`, `scripts/demo_f0.sh`, `scripts/e2e_browser.sh`, `scripts/e2e_local.sh` |
| `registry` | 5 | 5 | `cli/src/anna_cli/events.py`, `indexer/src/events.ts`, `indexer/test/scan.test.ts`, `web/src/lib/config.ts`, `web/src/lib/magnet.ts` |
| `panel` | 4 | 12 | `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/SeedPanel.tsx` |
| `ipfs` | 4 | 9 | `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_ipfs.py`, `deploy/ipfs_mirror.sh` |
| `seed` | 4 | 9 | `cli/src/anna_cli/main.py`, `cli/src/anna_cli/seed.py`, `web/src/components/SeedPanel.tsx`, `web/src/lib/torrent.ts` |
| `run` | 4 | 8 | `cli/tests/test_cli.py`, `cli/tests/test_publish_bdd.py`, `scripts/mutants.py`, `web/src/components/CollectionsPanel.tsx` |
| `chain` | 4 | 7 | `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/rpc.py`, `gateway/src/chain.ts`, `web/src/lib/wallet.ts` |
| `parse` | 4 | 7 | `cli/src/anna_cli/magnet.py`, `cli/tests/test_magnet.py`, `gateway/src/tracker-protocol.ts`, `web/src/lib/crypto.ts` |
| `send` | 4 | 6 | `cli/src/anna_cli/chain.py`, `gateway/src/tracker.ts`, `gateway/test/tracker.test.ts`, `web/src/lib/wallet.ts` |
| `event` | 4 | 5 | `cli/src/anna_cli/index.py`, `cli/tests/test_keccak.py`, `contracts/lib/forge-std/scripts/vm.py`, `indexer/test/events.test.ts` |
| `json` | 4 | 5 | `cli/src/anna_cli/index.py`, `cli/tests/test_cli.py`, `contracts/lib/forge-std/scripts/vm.py`, `web/src/lib/gateway.ts` |
| `add` | 4 | 4 | `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_ipfs.py`, `web/src/lib/torrent.ts` |
| `client` | 4 | 4 | `gateway/src/chain.ts`, `indexer/src/scan.ts`, `indexer/test/scan.test.ts`, `web/src/lib/torrent.ts` |
| `collection` | 4 | 4 | `cli/tests/test_abi.py`, `cli/tests/test_events.py`, `indexer/test/events.test.ts`, `web/src/lib/config.ts` |
| `generate` | 4 | 4 | `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_cli.py`, `web/src/lib/crypto.ts` |
| `abi` | 3 | 9 | `cli/src/anna_cli/abi.py`, `cli/tests/test_abi.py`, `gateway/src/abi.ts` |
| `wallet` | 3 | 9 | `web/src/components/WalletBar.tsx`, `web/src/lib/useWallet.ts`, `web/src/lib/wallet.ts` |
| `entries` | 3 | 7 | `gateway/src/entries.ts`, `gateway/test/entries.test.ts`, `web/src/lib/gateway.ts` |
| `config` | 3 | 6 | `web/playwright.config.ts`, `web/src/lib/config.ts`, `web/vite.config.ts` |
| `key` | 3 | 6 | `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `web/src/lib/crypto.ts` |
| `rpc` | 3 | 6 | `cli/src/anna_cli/rpc.py`, `scripts/e2e_browser.sh`, `scripts/e2e_local.sh` |
| `download` | 3 | 5 | `web/src/App.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/lib/files.ts` |
| `e2e` | 3 | 5 | `scripts/e2e_browser.sh`, `scripts/e2e_local.sh`, `web/e2e/transfer.spec.ts` |
| `infohash` | 3 | 5 | `cli/src/anna_cli/magnet.py`, `indexer/test/events.test.ts`, `web/src/lib/magnet.ts` |
| `name` | 3 | 5 | `cli/src/anna_cli/pure.py`, `cli/tests/test_laws.py`, `gateway/src/ens.ts` |

## Verb Edges

| Source | Verb | Target | Strength |
|--------|------|--------|----------|
| `tsx` | `depends_on` | `web` | 1.00 |
| `components` | `depends_on` | `web` | 0.76 |
| `cli` | `depends_on` | `anna` | 0.66 |
| `anna` | `depends_on` | `cli` | 0.59 |
| `panel` | `depends_on` | `web` | 0.59 |
| `address` | `depends_on` | `anna` | 0.48 |
| `address` | `depends_on` | `cli` | 0.48 |
| `add` | `depends_on` | `anna` | 0.45 |
| `add` | `depends_on` | `cli` | 0.45 |
| `collections` | `depends_on` | `anna` | 0.45 |
| `collections` | `depends_on` | `cli` | 0.45 |
| `index` | `depends_on` | `anna` | 0.41 |
| `index` | `depends_on` | `cli` | 0.41 |
| `ipfs` | `depends_on` | `anna` | 0.41 |
| `ipfs` | `depends_on` | `cli` | 0.41 |
| `magnet` | `depends_on` | `anna` | 0.41 |
| `magnet` | `depends_on` | `cli` | 0.41 |
| `seed` | `depends_on` | `anna` | 0.41 |
| `seed` | `depends_on` | `cli` | 0.41 |
| `create` | `depends_on` | `anna` | 0.38 |
| `create` | `depends_on` | `cli` | 0.38 |
| `decrypt` | `depends_on` | `anna` | 0.38 |
| `decrypt` | `depends_on` | `cli` | 0.38 |
| `download` | `depends_on` | `web` | 0.38 |
| `encrypt` | `depends_on` | `anna` | 0.38 |
| `encrypt` | `depends_on` | `cli` | 0.38 |
| `generate` | `depends_on` | `anna` | 0.38 |
| `generate` | `depends_on` | `cli` | 0.38 |
| `publish` | `depends_on` | `anna` | 0.38 |
| `publish` | `depends_on` | `cli` | 0.38 |
| `web` | `depends_on` | `collections` | 0.34 |
| `web` | `depends_on` | `gateway` | 0.34 |
| `web` | `depends_on` | `registry` | 0.31 |
| `web` | `depends_on` | `identity` | 0.28 |
| `create` | `depends_on` | `web` | 0.24 |
| `index` | `depends_on` | `gateway` | 0.24 |
| `seed` | `depends_on` | `web` | 0.24 |
| `tsx` | `depends_on` | `collections` | 0.24 |
| `cli` | `depends_on` | `error` | 0.21 |
| `components` | `depends_on` | `collections` | 0.21 |
| `components` | `depends_on` | `gateway` | 0.21 |
| `components` | `depends_on` | `registry` | 0.21 |
| `download` | `depends_on` | `components` | 0.21 |
| `download` | `depends_on` | `tsx` | 0.21 |
| `publish` | `depends_on` | `web` | 0.21 |
| `tsx` | `depends_on` | `components` | 0.21 |
| `tsx` | `depends_on` | `gateway` | 0.21 |
| `tsx` | `depends_on` | `identity` | 0.21 |
| `tsx` | `depends_on` | `registry` | 0.21 |
| `web` | `depends_on` | `address` | 0.21 |

## Dialectic Prompts

- Thesis: `abi` centralizes 3 files; Antithesis: `decode` pulls 5 files with 2 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `add` centralizes 4 files; Antithesis: `file` pulls 5 files with 3 shared (Jaccard 0.50); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `add` centralizes 4 files; Antithesis: `ipfs` pulls 4 files with 3 shared (Jaccard 0.60); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `add` centralizes 4 files; Antithesis: `seed` pulls 4 files with 2 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `address` centralizes 6 files; Antithesis: `collection` pulls 4 files with 3 shared (Jaccard 0.43); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `address` centralizes 6 files; Antithesis: `decode` pulls 5 files with 3 shared (Jaccard 0.38); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `anna` centralizes 13 files; Antithesis: `cli` pulls 24 files with 13 shared (Jaccard 0.54); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `chain` centralizes 4 files; Antithesis: `send` pulls 4 files with 2 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `collections` centralizes 7 files; Antithesis: `log` pulls 6 files with 3 shared (Jaccard 0.30); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `collections` centralizes 7 files; Antithesis: `registry` pulls 5 files with 4 shared (Jaccard 0.50); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
