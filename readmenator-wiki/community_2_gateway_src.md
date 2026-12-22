# gateway/src

*Community 2 | 13 files | cohesion 0.94*

## Definition

This community groups 13 file(s) rooted at `gateway/src` with dominant language ts (cohesion 0.94). Central symbols: `availabilityFor`, `cacheTtl`, `catalogTtl`, `catalogUrl`, `cell`, `fetchCatalog`, `fetchEntries`, `filterEntries`. Core file: `gateway/src/catalog.ts` (9 symbols).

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
| `gateway/src/ui.ts` | ts | presentation | 4 | no |
| `gateway/test/bridge.test.ts` | ts | testing | 0 | no |
| `gateway/test/catalog.test.ts` | ts | testing | 0 | no |
| `gateway/test/ens.test.ts` | ts | testing | 0 | no |
| `gateway/test/entries.test.ts` | ts | testing | 0 | no |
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
- `cell` (function, `gateway/src/ui.ts:104`)
- `magnetFor` (function, `gateway/src/ui.ts:111`)
- `short` (function, `gateway/src/ui.ts:120`)
- `load` (function, `gateway/src/ui.ts:126`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 15
- Cross-boundary resolved imports (EXTRACTED): 1

## Connections

- [EXTRACTED] depends_on community 2 <-> 6 (strength 0.9): Extracted import edge crosses communities: gateway/src/index.ts imports gateway/src/tracker-protocol.ts.
- [INFERRED] shares_context community 0 <-> 2 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 2 (gateway/src).
- [INFERRED] shares_context community 1 <-> 2 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: gateway) and community 2 (gateway/src).
- [INFERRED] shares_context community 2 <-> 3 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 2 (gateway/src) and community 3 (web/src/lib: crypto).
- [INFERRED] shares_context community 2 <-> 4 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 2 (gateway/src) and community 4 (indexer/src).
- [INFERRED] shares_context community 2 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 2 (gateway/src) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 2 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 2 (gateway/src) and community 8 (orphans).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 13 file(s) lack file-level docs (e.g. `gateway/src/abi.ts`)? What purpose do they serve?
- What would break if the most connected file in gateway/src changed?
- Should gateway/src be split, given cohesion 0.94?

## Sources

- `gateway/src/abi.ts`
- `gateway/src/bridge.ts`
- `gateway/src/catalog.ts`
- `gateway/src/chain.ts`
- `gateway/src/ens.ts`
- `gateway/src/entries.ts`
- `gateway/src/index.ts`
- `gateway/src/ui.ts`
- `gateway/test/bridge.test.ts`
- `gateway/test/catalog.test.ts`
- `gateway/test/ens.test.ts`
- `gateway/test/entries.test.ts`
- `gateway/test/ui.test.ts`
