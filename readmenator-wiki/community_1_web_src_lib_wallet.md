# web/src/lib: wallet

*Community 1 | 13 files | cohesion 0.72*

## Definition

This community groups 13 file(s) rooted at `web/src/lib` with dominant language ts (cohesion 0.72). Central symbols: `App`, `COLLECTIONS_ADDRESS`, `CollectionsPanel`, `GATEWAY_URL`, `IndexBrowser`, `REGISTRY_ADDRESS`, `WalletBar`, `ZERO_COLLECTION`. Core file: `web/src/lib/wallet.ts` (6 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/src/App.tsx` | tsx | presentation | 2 | no |
| `web/src/components/CollectionsPanel.tsx` | tsx | presentation | 5 | no |
| `web/src/components/IndexBrowser.tsx` | tsx | presentation | 1 | no |
| `web/src/components/WalletBar.tsx` | tsx | presentation | 1 | no |
| `web/src/lib/config.ts` | ts | infrastructure | 5 | no |
| `web/src/lib/contracts.ts` | ts | utility | 0 | no |
| `web/src/lib/gateway.ts` | ts | utility | 4 | no |
| `web/src/lib/magnet.ts` | ts | utility | 4 | no |
| `web/src/lib/useWallet.ts` | ts | presentation | 1 | no |
| `web/src/lib/wallet.ts` | ts | utility | 6 | no |
| `web/test/gateway.test.ts` | ts | testing | 0 | no |
| `web/test/magnet.test.ts` | ts | testing | 1 | no |
| `web/vite.config.ts` | ts | infrastructure | 0 | no |

## Key Symbols

- `App` (function, `web/src/App.tsx:13`)
- `openDownload` (function, `web/src/App.tsx:18`)
- `CollectionsPanel` (function, `web/src/components/CollectionsPanel.tsx:9`)
- `run` (function, `web/src/components/CollectionsPanel.tsx:48`)
- `create` (function, `web/src/components/CollectionsPanel.tsx:62`)
- `grant` (function, `web/src/components/CollectionsPanel.tsx:72`)
- `archive` (function, `web/src/components/CollectionsPanel.tsx:82`)
- `IndexBrowser` (function, `web/src/components/IndexBrowser.tsx:6`)
- `WalletBar` (function, `web/src/components/WalletBar.tsx:5`)
- `defaultGateway` (function, `web/src/lib/config.ts:13`)
- `GATEWAY_URL` (function, `web/src/lib/config.ts:19`)
- `REGISTRY_ADDRESS` (function, `web/src/lib/config.ts:23`)
- `COLLECTIONS_ADDRESS` (function, `web/src/lib/config.ts:26`)
- `ZERO_COLLECTION` (function, `web/src/lib/config.ts:32`)
- `getJson` (function, `web/src/lib/gateway.ts:27`)
- `getEntries` (function, `web/src/lib/gateway.ts:33`)
- `getCollections` (function, `web/src/lib/gateway.ts:39`)
- `getMembers` (function, `web/src/lib/gateway.ts:44`)
- `registryInfohash` (function, `web/src/lib/magnet.ts:1`)
- `magnetFromInfohash` (function, `web/src/lib/magnet.ts:8`)
- `infohashFromMagnet` (function, `web/src/lib/magnet.ts:25`)
- `trackerUrlFor` (function, `web/src/lib/magnet.ts:43`)
- `useWallet` (function, `web/src/lib/useWallet.ts:12`)
- `injectedProvider` (function, `web/src/lib/wallet.ts:12`)
- `provider` (function, `web/src/lib/wallet.ts:13`)
- `connectWallet` (function, `web/src/lib/wallet.ts:18`)
- `accounts` (function, `web/src/lib/wallet.ts:20`)
- `sendTransaction` (function, `web/src/lib/wallet.ts:25`)
- `switchChain` (function, `web/src/lib/wallet.ts:30`)
- `xtOf` (function, `web/test/magnet.test.ts:12`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 19
- Cross-boundary resolved imports (EXTRACTED): 7

## Connections

- [EXTRACTED] depends_on community 1 <-> 2 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/DownloadPanel.tsx.
- [INFERRED] shares_context community 1 <-> 3 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: wallet) and community 3 (gateway/src).
- [INFERRED] shares_context community 1 <-> 4 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: wallet) and community 4 (indexer/src).
- [INFERRED] shares_context community 1 <-> 5 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (web/src/lib: wallet) and community 5 (gateway/test).
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/tests/test_ipfs.py reaches web/test/gateway.test.ts in 8 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/tests/test_keccak.py reaches web/test/gateway.test.ts in 8 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/src/anna_cli/abi.py reaches web/test/gateway.test.ts in 7 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/src/anna_cli/chain.py reaches web/test/gateway.test.ts in 7 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/src/anna_cli/crypto.py reaches web/test/gateway.test.ts in 7 hops.

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 13 file(s) lack file-level docs (e.g. `web/src/App.tsx`)? What purpose do they serve?
- What would break if the most connected file in web/src/lib: wallet changed?
- Should web/src/lib: wallet be split, given cohesion 0.72?

## Sources

- `web/src/App.tsx`
- `web/src/components/CollectionsPanel.tsx`
- `web/src/components/IndexBrowser.tsx`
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
