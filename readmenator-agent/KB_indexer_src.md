# Subsystem: indexer_src

## indexer/src/events.ts
- Layer: infrastructure
- Language: ts
- Symbols:
  - `base` (function, line 49)
  - `decodeRegistryLog` (function, line 58)
  - `decodeCollectionsLog` (function, line 110)
  - `bucket` (function, line 329)
  - `IndexBuilder` (class, line 213)
  - `fromDocument` (method, line 220)
  - `apply` (method, line 233)
  - `toDocument` (method, line 325)
- Imported by: `indexer/src/scan.ts`, `indexer/test/events.test.ts`

## indexer/src/scan.ts
- Layer: utility
- Language: ts
- Symbols:
  - `viemScanClient` (function, line 26)
  - `scanOnce` (function, line 42)
  - `previous` (function, line 55)
- Depends on: `indexer/src/events.ts`
- Imported by: `indexer/src/worker.ts`, `indexer/test/scan.test.ts`

## indexer/src/worker.ts
- Layer: utility
- Language: ts
- Symbols:
  - `scheduled` (method, line 6)
  - `fetch` (method, line 20)
- Depends on: `indexer/src/scan.ts`
