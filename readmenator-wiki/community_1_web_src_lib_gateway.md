# web/src/lib: gateway

*Community 1 | 15 files | cohesion 0.79*

## Definition

This community groups 15 file(s) rooted at `web/src/lib` with dominant language ts (cohesion 0.79). Central symbols: `App`, `COLLECTIONS_ADDRESS`, `CatalogPanel`, `CollectionsPanel`, `GATEWAY_URL`, `IndexBrowser`, `REGISTRY_ADDRESS`, `SeedPanel`. Core file: `web/src/lib/gateway.ts` (6 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/src/App.tsx` | tsx | presentation | 2 | no |
| `web/src/components/CatalogPanel.tsx` | tsx | presentation | 3 | no |
| `web/src/components/CollectionsPanel.tsx` | tsx | presentation | 5 | no |
| `web/src/components/IndexBrowser.tsx` | tsx | presentation | 1 | no |
| `web/src/components/SeedPanel.tsx` | tsx | presentation | 3 | no |
| `web/src/components/WalletBar.tsx` | tsx | presentation | 1 | no |
| `web/src/lib/config.ts` | ts | infrastructure | 5 | no |
| `web/src/lib/contracts.ts` | ts | utility | 0 | no |
| `web/src/lib/gateway.ts` | ts | utility | 6 | no |
| `web/src/lib/magnet.ts` | ts | utility | 4 | no |
| `web/src/lib/useWallet.ts` | ts | presentation | 1 | no |
| `web/src/lib/wallet.ts` | ts | utility | 6 | no |
| `web/test/gateway.test.ts` | ts | testing | 0 | no |
| `web/test/magnet.test.ts` | ts | testing | 1 | no |
| `web/vite.config.ts` | ts | infrastructure | 0 | no |

## Key Symbols

- `App` (function, `web/src/App.tsx:15`)
- `openDownload` (function, `web/src/App.tsx:20`)
- `sizeLabel` (function, `web/src/components/CatalogPanel.tsx:8`)
- `CatalogPanel` (function, `web/src/components/CatalogPanel.tsx:15`)
- `load` (function, `web/src/components/CatalogPanel.tsx:27`)
- `CollectionsPanel` (function, `web/src/components/CollectionsPanel.tsx:9`)
- `run` (function, `web/src/components/CollectionsPanel.tsx:48`)
- `create` (function, `web/src/components/CollectionsPanel.tsx:62`)
- `grant` (function, `web/src/components/CollectionsPanel.tsx:72`)
- `archive` (function, `web/src/components/CollectionsPanel.tsx:82`)
- `IndexBrowser` (function, `web/src/components/IndexBrowser.tsx:6`)
- `SeedPanel` (function, `web/src/components/SeedPanel.tsx:10`)
- `start` (function, `web/src/components/SeedPanel.tsx:20`)
- `publish` (function, `web/src/components/SeedPanel.tsx:48`)
- `WalletBar` (function, `web/src/components/WalletBar.tsx:5`)
- `defaultGateway` (function, `web/src/lib/config.ts:15`)
- `GATEWAY_URL` (function, `web/src/lib/config.ts:21`)
- `REGISTRY_ADDRESS` (function, `web/src/lib/config.ts:25`)
- `COLLECTIONS_ADDRESS` (function, `web/src/lib/config.ts:28`)
- `ZERO_COLLECTION` (function, `web/src/lib/config.ts:42`)
- `getJson` (function, `web/src/lib/gateway.ts:55`)
- `getEntries` (function, `web/src/lib/gateway.ts:61`)
- `getCollections` (function, `web/src/lib/gateway.ts:67`)
- `getMembers` (function, `web/src/lib/gateway.ts:72`)
- `searchCatalog` (function, `web/src/lib/gateway.ts:77`)
- `checkAvailability` (function, `web/src/lib/gateway.ts:90`)
- `registryInfohash` (function, `web/src/lib/magnet.ts:1`)
- `magnetFromInfohash` (function, `web/src/lib/magnet.ts:8`)
- `infohashFromMagnet` (function, `web/src/lib/magnet.ts:25`)
- `trackerUrlFor` (function, `web/src/lib/magnet.ts:43`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 28
- Cross-boundary resolved imports (EXTRACTED): 7

## Connections

- [EXTRACTED] depends_on community 1 <-> 3 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/DownloadPanel.tsx.
- [EXTRACTED] depends_on community 1 <-> 7 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/PrivatePanel.tsx.
- [INFERRED] shares_context community 1 <-> 2 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: gateway) and community 2 (gateway/src).
- [INFERRED] shares_context community 1 <-> 4 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: gateway) and community 4 (indexer/src).
- [INFERRED] shares_context community 1 <-> 6 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: gateway) and community 6 (gateway/test).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 15 file(s) lack file-level docs (e.g. `web/src/App.tsx`)? What purpose do they serve?
- What would break if the most connected file in web/src/lib: gateway changed?
- Should web/src/lib: gateway be split, given cohesion 0.79?

## Sources

- `web/src/App.tsx`
- `web/src/components/CatalogPanel.tsx`
- `web/src/components/CollectionsPanel.tsx`
- `web/src/components/IndexBrowser.tsx`
- `web/src/components/SeedPanel.tsx`
- `web/src/components/WalletBar.tsx`
- `web/src/lib/config.ts`
- `web/src/lib/contracts.ts`
- `web/src/lib/gateway.ts`
- `web/src/lib/magnet.ts`
- `web/src/lib/useWallet.ts`
- `web/src/lib/wallet.ts`
- `web/test/gateway.test.ts`
- `web/test/magnet.test.ts`
- `web/vite.config.ts`
