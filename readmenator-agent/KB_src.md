# Subsystem: src

## gateway/src/abi.ts
- Layer: utility
- Language: ts
- Imported by: `gateway/src/entries.ts`, `gateway/src/index.ts`

## gateway/src/chain.ts
- Layer: utility
- Language: ts
- Symbols:
  - `publicClient` (function, line 15)
  - `cacheTtl` (function, line 19)
- Imported by: `gateway/src/index.ts`

## gateway/src/ens.ts
- Layer: utility
- Language: ts
- Symbols:
  - `normalizeEnsName` (function, line 8)
  - `resolveGatewayUrl` (function, line 17)
- Imported by: `gateway/src/index.ts`, `gateway/test/ens.test.ts`

## gateway/src/entries.ts
- Layer: utility
- Language: ts
- Symbols:
  - `normalizeLimit` (function, line 17)
  - `filterEntries` (function, line 23)
  - `fetchEntries` (function, line 33)
- Depends on: `gateway/src/abi.ts`
- Imported by: `gateway/src/index.ts`, `gateway/test/entries.test.ts`

## gateway/src/index.ts
- Layer: utility
- Language: ts
- Depends on: `gateway/src/abi.ts`, `gateway/src/chain.ts`, `gateway/src/ens.ts`, `gateway/src/entries.ts`, `gateway/src/ui.ts`

## gateway/src/tracker-protocol.ts
- Layer: utility
- Language: ts
- Symbols:
  - `text` (function, line 30)
  - `signal` (function, line 34)
  - `parseTrackerMessage` (function, line 49)
  - `chooseTargets` (function, line 88)
- Imported by: `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`

## gateway/src/tracker.ts
- Layer: utility
- Language: ts
- Symbols:
  - `TrackerRoom` (class, line 11)
  - `constructor` (method, line 12)
  - `fetch` (method, line 17)
  - `webSocketMessage` (method, line 30)
  - `webSocketClose` (method, line 85)
  - `peerIdOf` (method, line 91)
  - `infoHashOf` (method, line 95)
  - `attachmentOf` (method, line 99)
  - `send` (method, line 103)
- Depends on: `gateway/src/tracker-protocol.ts`
- Imported by: `gateway/test/tracker.test.ts`

## gateway/src/ui.ts
- Layer: presentation
- Language: ts
- Symbols:
  - `cell` (function, line 104)
  - `short` (function, line 111)
  - `load` (function, line 117)
- Imported by: `gateway/src/index.ts`, `gateway/test/ui.test.ts`
