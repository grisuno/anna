# web/src/lib: crypto

*Community 3 | 10 files | cohesion 0.63*

## Definition

This community groups 10 file(s) rooted at `web/src/lib` with dominant language ts (cohesion 0.63). Central symbols: `DownloadPanel`, `IdentityPanel`, `SeedUnavailable`, `_libtorrent`, `aad`, `addSource`, `addTorrentFile`, `aesDecrypt`. Core file: `web/src/lib/crypto.ts` (15 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/seed.py` | py | data_access | 4 | no |
| `web/src/components/DownloadPanel.tsx` | tsx | presentation | 5 | no |
| `web/src/components/IdentityPanel.tsx` | tsx | presentation | 5 | no |
| `web/src/lib/crypto.ts` | ts | utility | 15 | no |
| `web/src/lib/files.ts` | ts | utility | 2 | no |
| `web/src/lib/storage.ts` | ts | data_access | 3 | no |
| `web/src/lib/torrent.ts` | ts | utility | 5 | no |
| `web/test/crypto.test.ts` | ts | testing | 0 | no |
| `web/test/files.test.ts` | ts | testing | 0 | no |
| `web/test/interop.test.ts` | ts | testing | 0 | no |

## Key Symbols

- `SeedUnavailable` (class, `cli/src/anna_cli/seed.py:7`) `class SeedUnavailable(RuntimeError)`
- `_libtorrent` (function, `cli/src/anna_cli/seed.py:11`) `def _libtorrent()`
- `create_torrent` (function, `cli/src/anna_cli/seed.py:19`) `def create_torrent(path, trackers, webseeds)`
- `seed_forever` (function, `cli/src/anna_cli/seed.py:41`) `def seed_forever(torrent_bytes, save_path)`
- `DownloadPanel` (function, `web/src/components/DownloadPanel.tsx:9`)
- `start` (function, `web/src/components/DownloadPanel.tsx:26`)
- `addTorrentFile` (function, `web/src/components/DownloadPanel.tsx:35`)
- `save` (function, `web/src/components/DownloadPanel.tsx:46`)
- `decryptFile` (function, `web/src/components/DownloadPanel.tsx:55`)
- `IdentityPanel` (function, `web/src/components/IdentityPanel.tsx:6`)
- `create` (function, `web/src/components/IdentityPanel.tsx:10`)
- `remove` (function, `web/src/components/IdentityPanel.tsx:17`)
- `exportIdentity` (function, `web/src/components/IdentityPanel.tsx:22`)
- `importIdentity` (function, `web/src/components/IdentityPanel.tsx:30`)
- `unpackEnvelope` (function, `web/src/lib/crypto.ts:29`)
- `length` (function, `web/src/lib/crypto.ts:39`)
- `toBase64` (function, `web/src/lib/crypto.ts:47`)
- `fromBase64` (function, `web/src/lib/crypto.ts:53`)
- `generateIdentity` (function, `web/src/lib/crypto.ts:60`)
- `toBytes` (function, `web/src/lib/crypto.ts:70`)
- `publicKeyOf` (function, `web/src/lib/crypto.ts:76`)
- `secretKeyOf` (function, `web/src/lib/crypto.ts:80`)
- `parsePublicKeys` (function, `web/src/lib/crypto.ts:84`)
- `deriveKey` (function, `web/src/lib/crypto.ts:96`)
- `aesEncrypt` (function, `web/src/lib/crypto.ts:114`)
- `aesDecrypt` (function, `web/src/lib/crypto.ts:129`)
- `aad` (function, `web/src/lib/crypto.ts:144`)
- `encrypt` (function, `web/src/lib/crypto.ts:152`)
- `decrypt` (function, `web/src/lib/crypto.ts:189`)
- `safeFileName` (function, `web/src/lib/files.ts:1`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 12
- Cross-boundary resolved imports (EXTRACTED): 7

## Connections

- [EXTRACTED] depends_on community 0 <-> 3 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/seed.py.
- [EXTRACTED] depends_on community 2 <-> 3 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/DownloadPanel.tsx.
- [INFERRED] shares_context community 1 <-> 3 (strength 0.5): Inferred shared context (language ts and layer utility) with no import path between community 1 (gateway/src) and community 3 (web/src/lib: crypto).
- [INFERRED] shares_context community 3 <-> 4 (strength 0.5): Inferred shared context (layer utility) with no import path between community 3 (web/src/lib: crypto) and community 4 (cli/src/anna_cli: node).
- [INFERRED] shares_context community 3 <-> 5 (strength 0.5): Inferred shared context (language ts) with no import path between community 3 (web/src/lib: crypto) and community 5 (indexer/src).
- [INFERRED] shares_context community 3 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 3 (web/src/lib: crypto) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 3 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 3 (web/src/lib: crypto) and community 8 (orphans).

## Risks

- [layer strict] `web/src/components/DownloadPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access)
- [layer strict] `web/src/components/IdentityPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access)

## Open Questions

- Why do 10 file(s) lack file-level docs (e.g. `cli/src/anna_cli/seed.py`)? What purpose do they serve?
- What would break if the most connected file in web/src/lib: crypto changed?
- Should web/src/lib: crypto be split, given cohesion 0.63?

## Sources

- `cli/src/anna_cli/seed.py`
- `web/src/components/DownloadPanel.tsx`
- `web/src/components/IdentityPanel.tsx`
- `web/src/lib/crypto.ts`
- `web/src/lib/files.ts`
- `web/src/lib/storage.ts`
- `web/src/lib/torrent.ts`
- `web/test/crypto.test.ts`
- `web/test/files.test.ts`
- `web/test/interop.test.ts`
