# Gotchas

## God Nodes (high connectivity)

These files have the most connections. Changes here have high blast radius.

- `cli/src/anna_cli/main.py` (score: 25.80)
- `web/src/components/SeedPanel.tsx` (score: 14.30, imported by 1 files)
- `web/src/App.tsx` (score: 14.20)
- `web/src/lib/config.ts` (score: 12.50, imported by 6 files)
- `web/src/lib/crypto.ts` (score: 11.30, imported by 5 files)
- `web/src/components/CollectionsPanel.tsx` (score: 10.50, imported by 1 files)
- `web/src/components/DownloadPanel.tsx` (score: 10.40, imported by 1 files)
- `gateway/src/index.ts` (score: 10.00)
- `cli/src/anna_cli/abi.py` (score: 8.80, imported by 3 files)
- `web/src/lib/wallet.ts` (score: 8.60, imported by 4 files)

## Blast Radius (change impact)

Editing these files can break the listed number of dependents. Run their tests after any change.

- `web/src/lib/config.ts` -- 6 direct, 8 total dependents
- `web/src/lib/crypto.ts` -- 5 direct, 6 total dependents
- `web/src/lib/files.ts` -- 4 direct, 6 total dependents
- `cli/src/anna_cli/keccak.py` -- 4 direct, 5 total dependents
- `cli/src/anna_cli/seed.py` -- 2 direct, 5 total dependents
- `web/src/lib/wallet.ts` -- 4 direct, 5 total dependents
- `cli/src/anna_cli/bencode.py` -- 3 direct, 4 total dependents
- `indexer/src/events.ts` -- 2 direct, 4 total dependents
- `web/src/lib/gateway.ts` -- 3 direct, 4 total dependents
- `web/src/lib/magnet.ts` -- 3 direct, 4 total dependents

## Hotspots (complexity + centrality)

- `gateway/src/index.ts` -- complexity: 0.0, centrality: 1.0, combined: 0.6
- `indexer/test/events.test.ts` -- complexity: 0.1, centrality: 0.9, combined: 0.6
- `web/src/lib/crypto.ts` -- complexity: 0.2, centrality: 0.8, combined: 0.6
- `contracts/lib/forge-std/scripts/vm.py` -- complexity: 1.0, centrality: 0.1, combined: 0.5
- `web/src/components/CollectionsPanel.tsx` -- complexity: 0.1, centrality: 0.7, combined: 0.5
- `web/src/components/SeedPanel.tsx` -- complexity: 0.0, centrality: 0.6, combined: 0.4
- `indexer/src/events.ts` -- complexity: 0.1, centrality: 0.5, combined: 0.4
- `cli/src/anna_cli/main.py` -- complexity: 0.2, centrality: 0.4, combined: 0.3
- `web/src/components/DownloadPanel.tsx` -- complexity: 0.1, centrality: 0.5, combined: 0.3
- `gateway/src/tracker.ts` -- complexity: 0.1, centrality: 0.4, combined: 0.3

## Layer Violations

- `web/src/components/DownloadPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access): presentation must not import data_access
- `web/src/components/IdentityPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access): presentation must not import data_access

## Dataflow Issues (INFERRED, review each lead)

- `scripts/demo_f0.sh:72` `deploy` [UNCHECKED_ALLOC] `data`: Result of allocator stored in `data` is never checked against NULL.
