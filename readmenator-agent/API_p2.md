# API (page 2 of 2)
Previous: [API.md](API.md)

## web/src/components/PrivatePanel.tsx
Depends on: `web/src/lib/private-fetch-opfs.js`, `web/src/lib/private-fetch.js`
Imported by: `web/src/App.tsx`
- `PrivatePanel` (function) `web/src/components/PrivatePanel.tsx:5`
- `append` (function) `web/src/components/PrivatePanel.tsx:13`
- `run` (function) `web/src/components/PrivatePanel.tsx:15`
- `onProgress` (function) `web/src/components/PrivatePanel.tsx:22`

## web/src/components/SeedPanel.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/contracts.ts`, `web/src/lib/crypto.ts`, `web/src/lib/torrent.ts`, `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `SeedPanel` (function) `web/src/components/SeedPanel.tsx:10`
- `start` (function) `web/src/components/SeedPanel.tsx:20`
- `publish` (function) `web/src/components/SeedPanel.tsx:48`

## web/src/components/WalletBar.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `WalletBar` (function) `web/src/components/WalletBar.tsx:5`

## web/src/lib/config.ts
Depends on: `web/src/lib/magnet.ts`
Imported by: `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/gateway.ts`
- `defaultGateway` (function) `web/src/lib/config.ts:15`
- `GATEWAY_URL` (function) `web/src/lib/config.ts:21`
- `REGISTRY_ADDRESS` (function) `web/src/lib/config.ts:25`
- `COLLECTIONS_ADDRESS` (function) `web/src/lib/config.ts:28`
- `ZERO_COLLECTION` (function) `web/src/lib/config.ts:42`

## web/src/lib/crypto.ts
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/test/crypto.test.ts`, `web/test/interop.test.ts`
- `unpackEnvelope` (function) `web/src/lib/crypto.ts:29`
- `length` (function) `web/src/lib/crypto.ts:39`
- `toBase64` (function) `web/src/lib/crypto.ts:47`
- `fromBase64` (function) `web/src/lib/crypto.ts:53`
- `generateIdentity` (function) `web/src/lib/crypto.ts:60`
- `toBytes` (function) `web/src/lib/crypto.ts:70`
- `publicKeyOf` (function) `web/src/lib/crypto.ts:76`
- `secretKeyOf` (function) `web/src/lib/crypto.ts:80`
- `parsePublicKeys` (function) `web/src/lib/crypto.ts:84`
- `deriveKey` (function) `web/src/lib/crypto.ts:96`
- `aesEncrypt` (function) `web/src/lib/crypto.ts:114`
- `aesDecrypt` (function) `web/src/lib/crypto.ts:129`
- `aad` (function) `web/src/lib/crypto.ts:144`
- `encrypt` (function) `web/src/lib/crypto.ts:152`
- `decrypt` (function) `web/src/lib/crypto.ts:189`

## web/src/lib/files.ts
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/lib/torrent.ts`, `web/test/files.test.ts`
- `safeFileName` (function) `web/src/lib/files.ts:1`
- `downloadBlob` (function) `web/src/lib/files.ts:8`

## web/src/lib/gateway.ts
Depends on: `web/src/lib/config.ts`
Imported by: `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/test/gateway.test.ts`
- `getJson` (function) `web/src/lib/gateway.ts:55`
- `getEntries` (function) `web/src/lib/gateway.ts:61`
- `getCollections` (function) `web/src/lib/gateway.ts:67`
- `getMembers` (function) `web/src/lib/gateway.ts:72`
- `searchCatalog` (function) `web/src/lib/gateway.ts:77`
- `checkAvailability` (function) `web/src/lib/gateway.ts:90`

## web/src/lib/magnet.ts
Imported by: `web/src/components/CatalogPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/lib/config.ts`, `web/src/lib/torrent.ts`, `web/test/magnet.test.ts`
- `registryInfohash` (function) `web/src/lib/magnet.ts:1`
- `magnetFromInfohash` (function) `web/src/lib/magnet.ts:8`
- `infohashFromMagnet` (function) `web/src/lib/magnet.ts:25`
- `trackerUrlFor` (function) `web/src/lib/magnet.ts:43`

## web/src/lib/private-fetch-node.js
- `nodeStorage` (function) `web/src/lib/private-fetch-node.js:5`
- `abs` (function) `web/src/lib/private-fetch-node.js:7`
- `fd` (function) `web/src/lib/private-fetch-node.js:8`
- `ensureDir` (method) `web/src/lib/private-fetch-node.js:10`
- `fileSize` (method) `web/src/lib/private-fetch-node.js:11`
- `writeAt` (method) `web/src/lib/private-fetch-node.js:12`
- `truncate` (method) `web/src/lib/private-fetch-node.js:19`
- `readAt` (method) `web/src/lib/private-fetch-node.js:24`
- `readAll` (method) `web/src/lib/private-fetch-node.js:32`
- `writeAll` (method) `web/src/lib/private-fetch-node.js:33`
- `rename` (method) `web/src/lib/private-fetch-node.js:34`
- `remove` (method) `web/src/lib/private-fetch-node.js:35`
- `close` (method) `web/src/lib/private-fetch-node.js:36`

## web/src/lib/private-fetch-opfs.d.ts
- `opfsStorage` (function) `web/src/lib/private-fetch-opfs.d.ts:7`

## web/src/lib/private-fetch-opfs.js
Imported by: `web/src/components/PrivatePanel.tsx`
- `opfsStorage` (function) `web/src/lib/private-fetch-opfs.js:5` -- Browser OPFS storage adapter for private-fetch core.
- `dirHandle` (function) `web/src/lib/private-fetch-opfs.js:8`
- `fileHandle` (function) `web/src/lib/private-fetch-opfs.js:13`
- `ensureDir` (method) `web/src/lib/private-fetch-opfs.js:19`
- `fileSize` (method) `web/src/lib/private-fetch-opfs.js:20`
- `writeAt` (method) `web/src/lib/private-fetch-opfs.js:21`
- `truncate` (method) `web/src/lib/private-fetch-opfs.js:26`
- `readAt` (method) `web/src/lib/private-fetch-opfs.js:31`
- `readAll` (method) `web/src/lib/private-fetch-opfs.js:35`
- `writeAll` (method) `web/src/lib/private-fetch-opfs.js:36`
- `rename` (method) `web/src/lib/private-fetch-opfs.js:41`
- `remove` (method) `web/src/lib/private-fetch-opfs.js:51`
- `exportFile` (method) `web/src/lib/private-fetch-opfs.js:56`

## web/src/lib/private-fetch.d.ts
- `privateFetch` (function) `web/src/lib/private-fetch.d.ts:34`
- `canon` (function) `web/src/lib/private-fetch.d.ts:44`
- `safePath` (function) `web/src/lib/private-fetch.d.ts:45`
- `normalizeWebseed` (function) `web/src/lib/private-fetch.d.ts:46`

## web/src/lib/private-fetch.js
Imported by: `web/src/components/PrivatePanel.tsx`
- `bdecode` (function) `web/src/lib/private-fetch.js:8`
- `val` (function) `web/src/lib/private-fetch.js:10`
- `str` (function) `web/src/lib/private-fetch.js:20`
- `bencodeInfo` (function) `web/src/lib/private-fetch.js:21`
- `cat` (function) `web/src/lib/private-fetch.js:28`
- `hex` (function) `web/src/lib/private-fetch.js:29`
- `canon` (function) `web/src/lib/private-fetch.js:31`
- `safePath` (function) `web/src/lib/private-fetch.js:37`
- `normalizeWebseed` (function) `web/src/lib/private-fetch.js:42`
- `b64urlToBytes` (function) `web/src/lib/private-fetch.js:52`
- `sha1` (function) `web/src/lib/private-fetch.js:54`
- `blobKey` (function) `web/src/lib/private-fetch.js:55`
- `nonce` (function) `web/src/lib/private-fetch.js:60`
- `decryptFile` (function) `web/src/lib/private-fetch.js:62`
- `privateFetch` (function) `web/src/lib/private-fetch.js:86`
- `getJson` (function) `web/src/lib/private-fetch.js:100`
- `entryFromIndex` (function) `web/src/lib/private-fetch.js:101`
- `payloadOf` (function) `web/src/lib/private-fetch.js:106`
- `refreshIndex` (function) `web/src/lib/private-fetch.js:145`
- `fileUrl` (function) `web/src/lib/private-fetch.js:155`
- `fetchRange` (function) `web/src/lib/private-fetch.js:158`
- `fetchPiece` (function) `web/src/lib/private-fetch.js:164`
- `saveResume` (function) `web/src/lib/private-fetch.js:188`

## web/src/lib/storage.ts
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`
- `loadIdentity` (function) `web/src/lib/storage.ts:5`
- `saveIdentity` (function) `web/src/lib/storage.ts:15`
- `clearIdentity` (function) `web/src/lib/storage.ts:19`

## web/src/lib/torrent.ts
Depends on: `cli/src/anna_cli/seed.py`, `web/src/lib/files.ts`, `web/src/lib/magnet.ts`
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/SeedPanel.tsx`
- `torrentClient` (function) `web/src/lib/torrent.ts:8`
- `seedFile` (function) `web/src/lib/torrent.ts:21`
- `snapshot` (function) `web/src/lib/torrent.ts:39`
- `addSource` (function) `web/src/lib/torrent.ts:50`
- `saveTorrentFile` (function) `web/src/lib/torrent.ts:64`

## web/src/lib/useWallet.ts
Depends on: `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `useWallet` (function) `web/src/lib/useWallet.ts:12`

## web/src/lib/wallet.ts
Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/useWallet.ts`
- `injectedProvider` (function) `web/src/lib/wallet.ts:12`
- `provider` (function) `web/src/lib/wallet.ts:13`
- `connectWallet` (function) `web/src/lib/wallet.ts:18`
- `accounts` (function) `web/src/lib/wallet.ts:20`
- `sendTransaction` (function) `web/src/lib/wallet.ts:25`
- `switchChain` (function) `web/src/lib/wallet.ts:30`

