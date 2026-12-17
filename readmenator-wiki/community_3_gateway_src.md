# gateway/src

*Community 3 | 9 files | cohesion 1.00*

## Definition

This community groups 9 file(s) rooted at `gateway/src` with dominant language ts (cohesion 1.00). Central symbols: `cacheTtl`, `cell`, `fetchEntries`, `filterEntries`, `load`, `normalizeEnsName`, `normalizeLimit`, `publicClient`. Core file: `gateway/src/entries.ts` (3 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `gateway/src/abi.ts` | ts | utility | 0 | no |
| `gateway/src/chain.ts` | ts | utility | 2 | no |
| `gateway/src/ens.ts` | ts | utility | 2 | no |
| `gateway/src/entries.ts` | ts | utility | 3 | no |
| `gateway/src/index.ts` | ts | utility | 0 | no |
| `gateway/src/ui.ts` | ts | presentation | 3 | no |
| `gateway/test/ens.test.ts` | ts | testing | 0 | no |
| `gateway/test/entries.test.ts` | ts | testing | 0 | no |
| `gateway/test/ui.test.ts` | ts | presentation | 0 | no |

## Key Symbols

- `publicClient` (function, `gateway/src/chain.ts:15`)
- `cacheTtl` (function, `gateway/src/chain.ts:19`)
- `normalizeEnsName` (function, `gateway/src/ens.ts:8`)
- `resolveGatewayUrl` (function, `gateway/src/ens.ts:17`)
- `normalizeLimit` (function, `gateway/src/entries.ts:17`)
- `filterEntries` (function, `gateway/src/entries.ts:23`)
- `fetchEntries` (function, `gateway/src/entries.ts:33`)
- `cell` (function, `gateway/src/ui.ts:104`)
- `short` (function, `gateway/src/ui.ts:111`)
- `load` (function, `gateway/src/ui.ts:117`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 9
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 3 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 3 (gateway/src).
- [INFERRED] shares_context community 1 <-> 3 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: wallet) and community 3 (gateway/src).
- [INFERRED] shares_context community 2 <-> 3 (strength 0.5): Inferred shared context (language ts) with no import path between community 2 (web/src/lib: crypto) and community 3 (gateway/src).
- [INFERRED] shares_context community 3 <-> 4 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 3 (gateway/src) and community 4 (indexer/src).
- [INFERRED] shares_context community 3 <-> 5 (strength 0.5): Inferred shared context (layer utility) with no import path between community 3 (gateway/src) and community 5 (cli/src/anna_cli: torrent).
- [INFERRED] shares_context community 3 <-> 6 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 3 (gateway/src) and community 6 (gateway/test).
- [INFERRED] shares_context community 3 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 3 (gateway/src) and community 7 (orphans).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 9 file(s) lack file-level docs (e.g. `gateway/src/abi.ts`)? What purpose do they serve?
- What would break if the most connected file in gateway/src changed?
- Should gateway/src be split, given cohesion 1.00?

## Sources

- `gateway/src/abi.ts`
- `gateway/src/chain.ts`
- `gateway/src/ens.ts`
- `gateway/src/entries.ts`
- `gateway/src/index.ts`
- `gateway/src/ui.ts`
- `gateway/test/ens.test.ts`
- `gateway/test/entries.test.ts`
- `gateway/test/ui.test.ts`
