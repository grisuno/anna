# gateway/test

*Community 6 | 4 files | cohesion 1.00*

## Definition

This community groups 4 file(s) rooted at `gateway/test` with dominant language ts (cohesion 1.00). Central symbols: `FakeSocket`, `TrackerRoom`, `announce`, `asSocket`, `attachmentOf`, `chooseTargets`, `constructor`, `deserializeAttachment`. Core file: `gateway/src/tracker.ts` (9 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `gateway/src/tracker-protocol.ts` | ts | utility | 4 | no |
| `gateway/src/tracker.ts` | ts | utility | 9 | no |
| `gateway/test/tracker-protocol.test.ts` | ts | testing | 0 | no |
| `gateway/test/tracker.test.ts` | ts | testing | 7 | no |

## Key Symbols

- `text` (function, `gateway/src/tracker-protocol.ts:30`)
- `signal` (function, `gateway/src/tracker-protocol.ts:34`)
- `parseTrackerMessage` (function, `gateway/src/tracker-protocol.ts:49`)
- `chooseTargets` (function, `gateway/src/tracker-protocol.ts:88`)
- `TrackerRoom` (class, `gateway/src/tracker.ts:11`)
- `constructor` (method, `gateway/src/tracker.ts:12`)
- `fetch` (method, `gateway/src/tracker.ts:17`)
- `webSocketMessage` (method, `gateway/src/tracker.ts:30`)
- `webSocketClose` (method, `gateway/src/tracker.ts:85`)
- `peerIdOf` (method, `gateway/src/tracker.ts:91`)
- `infoHashOf` (method, `gateway/src/tracker.ts:95`)
- `attachmentOf` (method, `gateway/src/tracker.ts:99`)
- `send` (method, `gateway/src/tracker.ts:103`)
- `FakeSocket` (class, `gateway/test/tracker.test.ts:5`)
- `send` (method, `gateway/test/tracker.test.ts:9`)
- `serializeAttachment` (method, `gateway/test/tracker.test.ts:13`)
- `deserializeAttachment` (method, `gateway/test/tracker.test.ts:17`)
- `makeRoom` (function, `gateway/test/tracker.test.ts:25`)
- `announce` (function, `gateway/test/tracker.test.ts:33`)
- `asSocket` (function, `gateway/test/tracker.test.ts:48`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 3
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 6 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 6 (gateway/test).
- [INFERRED] shares_context community 1 <-> 6 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: wallet) and community 6 (gateway/test).
- [INFERRED] shares_context community 2 <-> 6 (strength 0.5): Inferred shared context (language ts) with no import path between community 2 (web/src/lib: crypto) and community 6 (gateway/test).
- [INFERRED] shares_context community 3 <-> 6 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 3 (gateway/src) and community 6 (gateway/test).
- [INFERRED] shares_context community 4 <-> 6 (strength 0.5): Inferred shared context (language ts) with no import path between community 4 (indexer/src) and community 6 (gateway/test).
- [INFERRED] shares_context community 5 <-> 6 (strength 0.5): Inferred shared context (layer utility) with no import path between community 5 (cli/src/anna_cli: torrent) and community 6 (gateway/test).
- [INFERRED] shares_context community 6 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 6 (gateway/test) and community 7 (orphans).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 4 file(s) lack file-level docs (e.g. `gateway/src/tracker-protocol.ts`)? What purpose do they serve?
- What would break if the most connected file in gateway/test changed?
- Should gateway/test be split, given cohesion 1.00?

## Sources

- `gateway/src/tracker-protocol.ts`
- `gateway/src/tracker.ts`
- `gateway/test/tracker-protocol.test.ts`
- `gateway/test/tracker.test.ts`
