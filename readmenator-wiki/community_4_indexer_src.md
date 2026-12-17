# indexer/src

*Community 4 | 5 files | cohesion 1.00*

## Definition

This community groups 5 file(s) rooted at `indexer/src` with dominant language ts (cohesion 1.00). Central symbols: `ALICE`, `BOB`, `COLLECTION`, `COLLECTIONS`, `FakeKV`, `INFOHASH`, `IndexBuilder`, `REGISTRY`. Core file: `indexer/test/scan.test.ts` (10 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `indexer/src/events.ts` | ts | infrastructure | 8 | no |
| `indexer/src/scan.ts` | ts | utility | 3 | no |
| `indexer/src/worker.ts` | ts | utility | 2 | no |
| `indexer/test/events.test.ts` | ts | infrastructure | 7 | no |
| `indexer/test/scan.test.ts` | ts | testing | 10 | no |

## Key Symbols

- `base` (function, `indexer/src/events.ts:49`)
- `decodeRegistryLog` (function, `indexer/src/events.ts:58`)
- `decodeCollectionsLog` (function, `indexer/src/events.ts:110`)
- `IndexBuilder` (class, `indexer/src/events.ts:213`)
- `fromDocument` (method, `indexer/src/events.ts:220`)
- `apply` (method, `indexer/src/events.ts:233`)
- `toDocument` (method, `indexer/src/events.ts:325`)
- `bucket` (function, `indexer/src/events.ts:329`)
- `viemScanClient` (function, `indexer/src/scan.ts:26`)
- `scanOnce` (function, `indexer/src/scan.ts:42`)
- `previous` (function, `indexer/src/scan.ts:55`)
- `scheduled` (method, `indexer/src/worker.ts:6`)
- `fetch` (method, `indexer/src/worker.ts:20`)
- `INFOHASH` (function, `indexer/test/events.test.ts:10`)
- `COLLECTION` (function, `indexer/test/events.test.ts:11`)
- `ALICE` (function, `indexer/test/events.test.ts:12`)
- `BOB` (function, `indexer/test/events.test.ts:13`)
- `log` (function, `indexer/test/events.test.ts:15`)
- `event` (function, `indexer/test/events.test.ts:98`)
- `populated` (function, `indexer/test/events.test.ts:105`)
- `REGISTRY` (function, `indexer/test/scan.test.ts:5`)
- `COLLECTIONS` (function, `indexer/test/scan.test.ts:6`)
- `FakeKV` (class, `indexer/test/scan.test.ts:8`)
- `get` (method, `indexer/test/scan.test.ts:11`)
- `put` (method, `indexer/test/scan.test.ts:17`)
- `publishedLog` (function, `indexer/test/scan.test.ts:22`)
- `fakeClient` (function, `indexer/test/scan.test.ts:52`)
- `env` (function, `indexer/test/scan.test.ts:71`)
- `document` (function, `indexer/test/scan.test.ts:95`)
- `document` (function, `indexer/test/scan.test.ts:120`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 4
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 4 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 4 (indexer/src).
- [INFERRED] shares_context community 1 <-> 4 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: wallet) and community 4 (indexer/src).
- [INFERRED] shares_context community 2 <-> 4 (strength 0.5): Inferred shared context (language ts) with no import path between community 2 (web/src/lib: crypto) and community 4 (indexer/src).
- [INFERRED] shares_context community 3 <-> 4 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 3 (gateway/src) and community 4 (indexer/src).
- [INFERRED] shares_context community 4 <-> 5 (strength 0.5): Inferred shared context (layer utility) with no import path between community 4 (indexer/src) and community 5 (cli/src/anna_cli: torrent).
- [INFERRED] shares_context community 4 <-> 6 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 4 (indexer/src) and community 6 (gateway/test).
- [INFERRED] shares_context community 4 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 4 (indexer/src) and community 7 (orphans).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 5 file(s) lack file-level docs (e.g. `indexer/src/events.ts`)? What purpose do they serve?
- What would break if the most connected file in indexer/src changed?
- Should indexer/src be split, given cohesion 1.00?

## Sources

- `indexer/src/events.ts`
- `indexer/src/scan.ts`
- `indexer/src/worker.ts`
- `indexer/test/events.test.ts`
- `indexer/test/scan.test.ts`
