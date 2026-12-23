# gateway/src

*Community 1 | 17 files | cohesion 1.00*

## Definition

This community groups 17 file(s) rooted at `gateway/src` with dominant language ts (cohesion 1.00). Central symbols: `FakeSocket`, `TrackerRoom`, `announce`, `asSocket`, `attachmentOf`, `availabilityFor`, `cacheTtl`, `catalogTtl`. Core file: `gateway/src/catalog.ts` (9 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `gateway/src/abi.ts` | ts | utility | 0 | no |
| `gateway/src/bridge.ts` | ts | utility | 7 | no |
| `gateway/src/catalog.ts` | ts | utility | 9 | no |
| `gateway/src/chain.ts` | ts | utility | 2 | no |
| `gateway/src/ens.ts` | ts | utility | 2 | no |
| `gateway/src/entries.ts` | ts | utility | 3 | no |
| `gateway/src/index.ts` | ts | utility | 0 | no |
| `gateway/src/tracker-protocol.ts` | ts | utility | 5 | no |
| `gateway/src/tracker.ts` | ts | utility | 9 | no |
| `gateway/src/ui.ts` | ts | presentation | 4 | no |
| `gateway/test/bridge.test.ts` | ts | testing | 0 | no |
| `gateway/test/catalog.test.ts` | ts | testing | 0 | no |
| `gateway/test/ens.test.ts` | ts | testing | 0 | no |
| `gateway/test/entries.test.ts` | ts | testing | 0 | no |
| `gateway/test/tracker-protocol.test.ts` | ts | testing | 0 | no |
| `gateway/test/tracker.test.ts` | ts | testing | 7 | no |
| `gateway/test/ui.test.ts` | ts | presentation | 0 | no |

## Key Symbols

- `normalizeMd5` (function, `gateway/src/bridge.ts:15`)
- `value` (function, `gateway/src/bridge.ts:16`)
- `md5FromMetadataCid` (function, `gateway/src/bridge.ts:20`)
- `parseMd5List` (function, `gateway/src/bridge.ts:29`)
- `groupEntriesByMd5` (function, `gateway/src/bridge.ts:39`)
- `availabilityFor` (function, `gateway/src/bridge.ts:49`)
- `registrySnapshot` (function, `gateway/src/bridge.ts:60`)
- `normalizeCatalogQuery` (function, `gateway/src/catalog.ts:36`)
- `normalizeCatalogLimit` (function, `gateway/src/catalog.ts:40`)
- `normalizeCatalogOffset` (function, `gateway/src/catalog.ts:46`)
- `catalogUrl` (function, `gateway/src/catalog.ts:52`)
- `text` (function, `gateway/src/catalog.ts:70`)
- `integer` (function, `gateway/src/catalog.ts:74`)
- `parseCatalog` (function, `gateway/src/catalog.ts:78`)
- `fetchCatalog` (function, `gateway/src/catalog.ts:114`)
- `catalogTtl` (function, `gateway/src/catalog.ts:128`)
- `publicClient` (function, `gateway/src/chain.ts:18`)
- `cacheTtl` (function, `gateway/src/chain.ts:22`)
- `normalizeEnsName` (function, `gateway/src/ens.ts:8`)
- `resolveGatewayUrl` (function, `gateway/src/ens.ts:17`)
- `normalizeLimit` (function, `gateway/src/entries.ts:17`)
- `filterEntries` (function, `gateway/src/entries.ts:23`)
- `fetchEntries` (function, `gateway/src/entries.ts:33`)
- `text` (function, `gateway/src/tracker-protocol.ts:30`)
- `signal` (function, `gateway/src/tracker-protocol.ts:34`)
- `parseTrackerMessage` (function, `gateway/src/tracker-protocol.ts:49`)
- `chooseTargets` (function, `gateway/src/tracker-protocol.ts:88`)
- `isOriginAllowed` (function, `gateway/src/tracker-protocol.ts:103`)
- `TrackerRoom` (class, `gateway/src/tracker.ts:11`)
- `constructor` (method, `gateway/src/tracker.ts:12`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 19
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 1 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 1 (gateway/src).
- [INFERRED] shares_context community 1 <-> 2 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (gateway/src) and community 2 (web/src/lib: gateway).
- [INFERRED] shares_context community 1 <-> 3 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (gateway/src) and community 3 (web/src/lib: crypto).
- [INFERRED] shares_context community 1 <-> 4 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 4 (cli/src/anna_cli: node).
- [INFERRED] shares_context community 1 <-> 5 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 1 (gateway/src) and community 5 (indexer/src).
- [INFERRED] shares_context community 1 <-> 6 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 6 (cli/src/anna_cli: torrent).
- [INFERRED] shares_context community 1 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 1 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 8 (orphans).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 17 file(s) lack file-level docs (e.g. `gateway/src/abi.ts`)? What purpose do they serve?
- What would break if the most connected file in gateway/src changed?
- Should gateway/src be split, given cohesion 1.00?

## Sources

- `gateway/src/abi.ts`
- `gateway/src/bridge.ts`
- `gateway/src/catalog.ts`
- `gateway/src/chain.ts`
- `gateway/src/ens.ts`
- `gateway/src/entries.ts`
- `gateway/src/index.ts`
- `gateway/src/tracker-protocol.ts`
- `gateway/src/tracker.ts`
- `gateway/src/ui.ts`
- `gateway/test/bridge.test.ts`
- `gateway/test/catalog.test.ts`
- `gateway/test/ens.test.ts`
- `gateway/test/entries.test.ts`
- `gateway/test/tracker-protocol.test.ts`
- `gateway/test/tracker.test.ts`
- `gateway/test/ui.test.ts`
