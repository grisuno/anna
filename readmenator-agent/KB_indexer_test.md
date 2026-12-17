# Subsystem: indexer_test

## indexer/test/events.test.ts
- Layer: infrastructure
- Language: ts
- Symbols:
  - `log` (function, line 15)
  - `populated` (function, line 105)
  - `INFOHASH` (function, line 10)
  - `COLLECTION` (function, line 11)
  - `ALICE` (function, line 12)
  - `BOB` (function, line 13)
  - `event` (function, line 98)
- Depends on: `indexer/src/events.ts`

## indexer/test/scan.test.ts
- Layer: testing
- Language: ts
- Symbols:
  - `publishedLog` (function, line 22)
  - `fakeClient` (function, line 52)
  - `env` (function, line 71)
  - `REGISTRY` (function, line 5)
  - `COLLECTIONS` (function, line 6)
  - `document` (function, line 95)
  - `document` (function, line 120)
  - `FakeKV` (class, line 8)
  - `get` (method, line 11)
  - `put` (method, line 17)
- Depends on: `indexer/src/scan.ts`

## indexer/test/worker.test.ts
- Layer: testing
- Language: ts
- Symbols:
  - `makeEnv` (function, line 16)
  - `FakeKV` (class, line 4)
  - `get` (method, line 7)
  - `put` (method, line 11)
