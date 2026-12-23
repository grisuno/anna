# Subsystem: lib

## web/src/lib/config.ts
- Layer: infrastructure
- Language: ts
- Symbols:
  - `defaultGateway` (function, line 15)
  - `GATEWAY_URL` (function, line 21)
  - `REGISTRY_ADDRESS` (function, line 25)
  - `COLLECTIONS_ADDRESS` (function, line 28)
  - `ZERO_COLLECTION` (function, line 42)
- Depends on: `web/src/lib/magnet.ts`
- Imported by: `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/gateway.ts`, `web/vite.config.ts`

## web/src/lib/contracts.ts
- Layer: utility
- Language: ts
- Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/SeedPanel.tsx`

## web/src/lib/crypto.ts
- Layer: utility
- Language: ts
- Symbols:
  - `unpackEnvelope` (function, line 29)
  - `toBase64` (function, line 47)
  - `fromBase64` (function, line 53)
  - `generateIdentity` (function, line 60)
  - `toBytes` (function, line 70)
  - `publicKeyOf` (function, line 76)
  - `secretKeyOf` (function, line 80)
  - `parsePublicKeys` (function, line 84)
  - `deriveKey` (function, line 96)
  - `aesEncrypt` (function, line 114)
  - `aesDecrypt` (function, line 129)
  - `aad` (function, line 144)
  - `encrypt` (function, line 152)
  - `decrypt` (function, line 189)
  - `length` (function, line 39)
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
  - `getJson` (function, line 55)
  - `getEntries` (function, line 61)
  - `getCollections` (function, line 67)
  - `getMembers` (function, line 72)
  - `searchCatalog` (function, line 77)
  - `checkAvailability` (function, line 90)
- Depends on: `web/src/lib/config.ts`
- Imported by: `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/test/gateway.test.ts`

## web/src/lib/magnet.ts
- Layer: utility
- Language: ts
- Symbols:
  - `registryInfohash` (function, line 1)
  - `magnetFromInfohash` (function, line 8)
  - `infohashFromMagnet` (function, line 25)
  - `trackerUrlFor` (function, line 43)
- Imported by: `web/src/components/CatalogPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/lib/config.ts`, `web/src/lib/torrent.ts`, `web/test/magnet.test.ts`

## web/src/lib/private-fetch-node.js
- Doc: Node storage adapter for private-fetch core (fs-backed random access).
- Layer: utility
- Language: js
- Symbols:
  - `nodeStorage` (function, line 5)
  - `abs` (function, line 7)
  - `fd` (function, line 8)
  - `ensureDir` (method, line 10)
  - `fileSize` (method, line 11)
  - `writeAt` (method, line 12)
  - `truncate` (method, line 19)
  - `readAt` (method, line 24)
  - `readAll` (method, line 32)
  - `writeAll` (method, line 33)
  - `rename` (method, line 34)
  - `remove` (method, line 35)
  - `close` (method, line 36)

## web/src/lib/private-fetch-opfs.d.ts
- Layer: utility
- Language: ts
- Symbols:
  - `opfsStorage` (function, line 7)

## web/src/lib/private-fetch-opfs.js
- Doc: Browser OPFS storage adapter for private-fetch core.
- Layer: utility
- Language: js
- Symbols:
  - `opfsStorage` (function, line 5)
  - `dirHandle` (function, line 8)
  - `fileHandle` (function, line 13)
  - `ensureDir` (method, line 19)
  - `fileSize` (method, line 20)
  - `writeAt` (method, line 21)
  - `truncate` (method, line 26)
  - `readAt` (method, line 31)
  - `readAll` (method, line 35)
  - `writeAll` (method, line 36)
  - `rename` (method, line 41)
  - `remove` (method, line 51)
  - `exportFile` (method, line 56)
- Imported by: `web/src/components/PrivatePanel.tsx`

## web/src/lib/private-fetch.d.ts
- Layer: utility
- Language: ts
- Symbols:
  - `privateFetch` (function, line 34)
  - `canon` (function, line 44)
  - `safePath` (function, line 45)
  - `normalizeWebseed` (function, line 46)

## web/src/lib/private-fetch.js
- Doc: anna private-mode fetch core: platform-agnostic (browser + Node), zero deps.
- Layer: utility
- Language: js
- Symbols:
  - `bdecode` (function, line 8)
  - `bencodeInfo` (function, line 21)
  - `cat` (function, line 28)
  - `canon` (function, line 31)
  - `safePath` (function, line 37)
  - `normalizeWebseed` (function, line 42)
  - `sha1` (function, line 54)
  - `blobKey` (function, line 55)
  - `nonce` (function, line 60)
  - `decryptFile` (function, line 62)
  - `privateFetch` (function, line 86)
  - `val` (function, line 10)
  - `str` (function, line 20)
  - `hex` (function, line 29)
  - `b64urlToBytes` (function, line 52)
  - `getJson` (function, line 100)
  - `entryFromIndex` (function, line 101)
  - `payloadOf` (function, line 106)
  - `refreshIndex` (function, line 145)
  - `fileUrl` (function, line 155)
  - `fetchRange` (function, line 158)
  - `fetchPiece` (function, line 164)
  - `saveResume` (function, line 188)
- Imported by: `web/src/components/PrivatePanel.tsx`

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
  - `torrentClient` (function, line 8)
  - `seedFile` (function, line 21)
  - `snapshot` (function, line 39)
  - `addSource` (function, line 50)
  - `saveTorrentFile` (function, line 64)
- Depends on: `cli/src/anna_cli/seed.py`, `web/src/lib/files.ts`, `web/src/lib/magnet.ts`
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
