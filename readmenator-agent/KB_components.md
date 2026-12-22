# Subsystem: components

## web/src/components/CatalogPanel.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `sizeLabel` (function, line 8)
  - `CatalogPanel` (function, line 15)
  - `load` (function, line 27)
- Depends on: `web/src/lib/config.ts`, `web/src/lib/gateway.ts`, `web/src/lib/magnet.ts`
- Imported by: `web/src/App.tsx`

## web/src/components/CollectionsPanel.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `CollectionsPanel` (function, line 9)
  - `run` (function, line 48)
  - `create` (function, line 62)
  - `grant` (function, line 72)
  - `archive` (function, line 82)
- Depends on: `web/src/lib/config.ts`, `web/src/lib/contracts.ts`, `web/src/lib/gateway.ts`, `web/src/lib/wallet.ts`
- Imported by: `web/src/App.tsx`

## web/src/components/DownloadPanel.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `DownloadPanel` (function, line 9)
  - `start` (function, line 26)
  - `addTorrentFile` (function, line 35)
  - `save` (function, line 46)
  - `decryptFile` (function, line 55)
- Depends on: `web/src/lib/config.ts`, `web/src/lib/crypto.ts`, `web/src/lib/files.ts`, `web/src/lib/storage.ts`, `web/src/lib/torrent.ts`
- Imported by: `web/src/App.tsx`

## web/src/components/IdentityPanel.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `IdentityPanel` (function, line 6)
  - `create` (function, line 10)
  - `remove` (function, line 17)
  - `exportIdentity` (function, line 22)
  - `importIdentity` (function, line 30)
- Depends on: `web/src/lib/crypto.ts`, `web/src/lib/files.ts`, `web/src/lib/storage.ts`
- Imported by: `web/src/App.tsx`

## web/src/components/IndexBrowser.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `IndexBrowser` (function, line 6)
- Depends on: `web/src/lib/config.ts`, `web/src/lib/gateway.ts`, `web/src/lib/magnet.ts`
- Imported by: `web/src/App.tsx`

## web/src/components/PrivatePanel.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `PrivatePanel` (function, line 5)
  - `append` (function, line 13)
  - `run` (function, line 15)
  - `onProgress` (function, line 22)
- Depends on: `web/src/lib/private-fetch-opfs.js`, `web/src/lib/private-fetch.js`
- Imported by: `web/src/App.tsx`

## web/src/components/SeedPanel.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `SeedPanel` (function, line 10)
  - `start` (function, line 20)
  - `publish` (function, line 48)
- Depends on: `web/src/lib/config.ts`, `web/src/lib/contracts.ts`, `web/src/lib/crypto.ts`, `web/src/lib/torrent.ts`, `web/src/lib/wallet.ts`
- Imported by: `web/src/App.tsx`

## web/src/components/WalletBar.tsx
- Layer: presentation
- Language: tsx
- Symbols:
  - `WalletBar` (function, line 5)
- Depends on: `web/src/lib/config.ts`, `web/src/lib/wallet.ts`
- Imported by: `web/src/App.tsx`
