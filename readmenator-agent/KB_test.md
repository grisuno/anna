# Subsystem: test

## gateway/test/bridge.test.ts
- Layer: testing
- Language: ts
- Depends on: `gateway/src/bridge.ts`

## gateway/test/catalog.test.ts
- Layer: testing
- Language: ts
- Depends on: `gateway/src/catalog.ts`

## gateway/test/ens.test.ts
- Layer: testing
- Language: ts
- Depends on: `gateway/src/ens.ts`

## gateway/test/entries.test.ts
- Layer: testing
- Language: ts
- Depends on: `gateway/src/entries.ts`

## gateway/test/tracker-protocol.test.ts
- Layer: testing
- Language: ts
- Depends on: `gateway/src/tracker-protocol.ts`

## gateway/test/tracker.test.ts
- Layer: testing
- Language: ts
- Symbols:
  - `makeRoom` (function, line 25)
  - `announce` (function, line 33)
  - `asSocket` (function, line 48)
  - `FakeSocket` (class, line 5)
  - `send` (method, line 9)
  - `serializeAttachment` (method, line 13)
  - `deserializeAttachment` (method, line 17)
- Depends on: `gateway/src/tracker.ts`

## gateway/test/ui.test.ts
- Layer: presentation
- Language: ts
- Depends on: `gateway/src/ui.ts`
