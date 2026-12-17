# Subsystem: lib

## web/src/lib/config.ts
- Layer: infrastructure
- Language: ts
- Symbols:
  - `defaultGateway` (function, line 13)
  - `GATEWAY_URL` (function, line 19)
  - `REGISTRY_ADDRESS` (function, line 23)
  - `COLLECTIONS_ADDRESS` (function, line 26)
  - `ZERO_COLLECTION` (function, line 32)
- Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/gateway.ts`, `web/vite.config.ts`

## web/src/lib/contracts.ts
- Layer: utility
- Language: ts
- Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/SeedPanel.tsx`

## web/src/lib/crypto.ts
- Layer: utility
- Language: ts
- Symbols:
  - `toBase64` (function, line 28)
  - `fromBase64` (function, line 34)
  - `generateIdentity` (function, line 41)
  - `toBytes` (function, line 51)
  - `publicKeyOf` (function, line 57)
  - `secretKeyOf` (function, line 61)
  - `parsePublicKeys` (function, line 65)
  - `deriveKey` (function, line 77)
  - `aesEncrypt` (function, line 95)
  - `aesDecrypt` (function, line 110)
  - `aad` (function, line 125)
  - `encrypt` (function, line 133)
  - `decrypt` (function, line 170)
- Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/test/crypto.test.ts`, `web/test/interop.test.ts`

## web/src/lib/files.ts
- Layer: utility
- Language: ts
- Symbols:
  - `safeFileName` (function, line 1)
  - `downloadBlob` (function, line 8)
- Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/lib/torrent.ts`, `web/test/files.test.ts`

## web/src/lib/gateway.ts
- Layer: utility
- Language: ts
- Symbols:
  - `getJson` (function, line 27)
  - `getEntries` (function, line 33)
  - `getCollections` (function, line 39)
  - `getMembers` (function, line 44)
- Depends on: `web/src/lib/config.ts`
- Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/test/gateway.test.ts`

## web/src/lib/magnet.ts
- Layer: utility
- Language: ts
- Symbols:
  - `registryInfohash` (function, line 1)
  - `magnetFromInfohash` (function, line 8)
  - `infohashFromMagnet` (function, line 25)
  - `trackerUrlFor` (function, line 43)
- Imported by: `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/test/magnet.test.ts`

## web/src/lib/storage.ts
- Layer: data_access
- Language: ts
- Symbols:
  - `loadIdentity` (function, line 5)
  - `saveIdentity` (function, line 15)
  - `clearIdentity` (function, line 19)
- Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`

## web/src/lib/torrent.ts
- Layer: utility
- Language: ts
- Symbols:
  - `torrentClient` (function, line 7)
  - `seedFile` (function, line 20)
  - `snapshot` (function, line 38)
  - `addMagnet` (function, line 49)
  - `saveTorrentFile` (function, line 53)
- Depends on: `cli/src/anna_cli/seed.py`, `web/src/lib/files.ts`
- Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/SeedPanel.tsx`

## web/src/lib/useWallet.ts
- Layer: presentation
- Language: ts
- Symbols:
  - `useWallet` (function, line 12)
- Depends on: `web/src/lib/wallet.ts`
- Imported by: `web/src/App.tsx`

## web/src/lib/wallet.ts
- Layer: utility
- Language: ts
- Symbols:
  - `injectedProvider` (function, line 12)
  - `connectWallet` (function, line 18)
  - `sendTransaction` (function, line 25)
  - `switchChain` (function, line 30)
  - `provider` (function, line 13)
  - `accounts` (function, line 20)
- Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/useWallet.ts`
