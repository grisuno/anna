# Subsystem: src

## gateway/src/abi.ts
- Layer: utility
- Language: ts
- Imported by: `gateway/src/bridge.ts`, `gateway/src/entries.ts`, `gateway/src/index.ts`

## gateway/src/bridge.ts
- Layer: utility
- Language: ts
- Symbols:
  - `normalizeMd5` (function, line 15)
  - `md5FromMetadataCid` (function, line 20)
  - `parseMd5List` (function, line 29)
  - `groupEntriesByMd5` (function, line 39)
  - `availabilityFor` (function, line 49)
  - `registrySnapshot` (function, line 60)
  - `value` (function, line 16)
- Depends on: `gateway/src/abi.ts`, `gateway/src/entries.ts`
- Imported by: `gateway/src/index.ts`, `gateway/test/bridge.test.ts`

## gateway/src/catalog.ts
- Layer: utility
- Language: ts
- Symbols:
  - `normalizeCatalogQuery` (function, line 36)
  - `normalizeCatalogLimit` (function, line 40)
  - `normalizeCatalogOffset` (function, line 46)
  - `catalogUrl` (function, line 52)
  - `text` (function, line 70)
  - `integer` (function, line 74)
  - `parseCatalog` (function, line 78)
  - `fetchCatalog` (function, line 114)
  - `catalogTtl` (function, line 128)
- Imported by: `gateway/src/index.ts`, `gateway/test/catalog.test.ts`

## gateway/src/chain.ts
- Layer: utility
- Language: ts
- Symbols:
  - `publicClient` (function, line 18)
  - `cacheTtl` (function, line 22)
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
- Imported by: `gateway/src/bridge.ts`, `gateway/src/index.ts`, `gateway/test/entries.test.ts`

## gateway/src/index.ts
- Layer: utility
- Language: ts
- Depends on: `gateway/src/abi.ts`, `gateway/src/bridge.ts`, `gateway/src/catalog.ts`, `gateway/src/chain.ts`, `gateway/src/ens.ts`, `gateway/src/entries.ts`, `gateway/src/tracker-protocol.ts`, `gateway/src/ui.ts`

## gateway/src/tracker-protocol.ts
- Layer: utility
- Language: ts
- Symbols:
  - `text` (function, line 30)
  - `signal` (function, line 34)
  - `parseTrackerMessage` (function, line 49)
  - `chooseTargets` (function, line 88)
  - `isOriginAllowed` (function, line 103)
- Imported by: `gateway/src/index.ts`, `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`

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
  - `magnetFor` (function, line 111)
  - `short` (function, line 120)
  - `load` (function, line 126)
- Imported by: `gateway/src/index.ts`, `gateway/test/ui.test.ts`
