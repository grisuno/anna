# Gotchas

## God Nodes (high connectivity)

These files have the most connections. Changes here have high blast radius.

- `cli/src/anna_cli/main.py` (score: 39.10)
- `web/src/lib/config.ts` (score: 18.50, imported by 8 files)
- `web/src/App.tsx` (score: 18.20)
- `gateway/src/index.ts` (score: 16.00)
- `cli/src/anna_cli/aa_torrents.py` (score: 13.30, imported by 5 files)
- `web/src/components/DownloadPanel.tsx` (score: 12.50, imported by 1 files)
- `web/src/components/SeedPanel.tsx` (score: 12.30, imported by 1 files)
- `web/src/lib/crypto.ts` (score: 11.30, imported by 5 files)
- `web/src/lib/gateway.ts` (score: 10.60, imported by 4 files)
- `web/src/components/CollectionsPanel.tsx` (score: 10.50, imported by 1 files)

## Blast Radius (change impact)

Editing these files can break the listed number of dependents. Run their tests after any change.

- `web/src/lib/magnet.ts` -- 5 direct, 13 total dependents
- `web/src/lib/config.ts` -- 8 direct, 10 total dependents
- `cli/src/anna_cli/bridge.py` -- 2 direct, 7 total dependents
- `cli/src/anna_cli/aa_torrents.py` -- 5 direct, 6 total dependents
- `web/src/lib/crypto.ts` -- 5 direct, 6 total dependents
- `web/src/lib/files.ts` -- 4 direct, 6 total dependents
- `cli/src/anna_cli/keccak.py` -- 4 direct, 5 total dependents
- `cli/src/anna_cli/seed.py` -- 2 direct, 5 total dependents
- `gateway/src/abi.ts` -- 3 direct, 5 total dependents
- `web/src/lib/gateway.ts` -- 4 direct, 5 total dependents

## Hotspots (complexity + centrality)

- `web/src/lib/private-fetch.js` -- complexity: 0.3, centrality: 1.0, combined: 0.7
- `contracts/lib/forge-std/scripts/vm.py` -- complexity: 1.0, centrality: 0.1, combined: 0.4
- `gateway/src/index.ts` -- complexity: 0.0, centrality: 0.6, combined: 0.4
- `cli/src/anna_cli/main.py` -- complexity: 0.4, centrality: 0.2, combined: 0.3
- `web/src/lib/crypto.ts` -- complexity: 0.2, centrality: 0.4, combined: 0.3
- `indexer/test/events.test.ts` -- complexity: 0.1, centrality: 0.4, combined: 0.3
- `web/src/lib/private-fetch-opfs.js` -- complexity: 0.2, centrality: 0.3, combined: 0.2
- `web/src/components/CollectionsPanel.tsx` -- complexity: 0.1, centrality: 0.3, combined: 0.2
- `web/src/lib/private-fetch-node.js` -- complexity: 0.2, centrality: 0.2, combined: 0.2
- `indexer/src/events.ts` -- complexity: 0.1, centrality: 0.2, combined: 0.2

## Layer Violations

- `web/src/components/DownloadPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access): presentation must not import data_access
- `web/src/components/IdentityPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access): presentation must not import data_access

## Dataflow Issues (INFERRED, review each lead)

- `scripts/demo_f0.sh:72` `deploy` [UNCHECKED_ALLOC] `data`: Result of allocator stored in `data` is never checked against NULL.
- `scripts/e2e_bootstrap_index.sh:96` `cleanup` [UNCHECKED_ALLOC] `meta`: Result of allocator stored in `meta` is never checked against NULL.
- `scripts/e2e_bootstrap_index.sh:152` `cleanup` [UNCHECKED_ALLOC] `cid`: Result of allocator stored in `cid` is never checked against NULL.
- `scripts/e2e_ipfs_mirror_local.sh:65` `rewrite` [UNCHECKED_ALLOC] `m`: Result of allocator stored in `m` is never checked against NULL.
- `scripts/e2e_webseed_retry_local.sh:55` `cleanup` [UNCHECKED_ALLOC] `m`: Result of allocator stored in `m` is never checked against NULL.
- `scripts/e2e_webseed_swap_local.sh:58` `cleanup` [UNCHECKED_ALLOC] `meta`: Result of allocator stored in `meta` is never checked against NULL.
- `scripts/share_local.sh:273` `write_private_artifacts` [UNCHECKED_ALLOC] `info`: Result of allocator stored in `info` is never checked against NULL.
