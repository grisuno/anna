# web/src/lib: crypto

*Community 2 | 11 files | cohesion 0.64*

## Definition

This community groups 11 file(s) rooted at `web/src/lib` with dominant language ts (cohesion 0.64). Central symbols: `DownloadPanel`, `IdentityPanel`, `SeedPanel`, `SeedUnavailable`, `_libtorrent`, `aad`, `addMagnet`, `aesDecrypt`. Core file: `web/src/lib/crypto.ts` (13 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/seed.py` | py | data_access | 4 | no |
| `web/src/components/DownloadPanel.tsx` | tsx | presentation | 4 | no |
| `web/src/components/IdentityPanel.tsx` | tsx | presentation | 5 | no |
| `web/src/components/SeedPanel.tsx` | tsx | presentation | 3 | no |
| `web/src/lib/crypto.ts` | ts | utility | 13 | no |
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
- `DownloadPanel` (function, `web/src/components/DownloadPanel.tsx:8`)
- `start` (function, `web/src/components/DownloadPanel.tsx:25`)
- `save` (function, `web/src/components/DownloadPanel.tsx:34`)
- `decryptFile` (function, `web/src/components/DownloadPanel.tsx:43`)
- `IdentityPanel` (function, `web/src/components/IdentityPanel.tsx:6`)
- `create` (function, `web/src/components/IdentityPanel.tsx:10`)
- `remove` (function, `web/src/components/IdentityPanel.tsx:17`)
- `exportIdentity` (function, `web/src/components/IdentityPanel.tsx:22`)
- `importIdentity` (function, `web/src/components/IdentityPanel.tsx:30`)
- `SeedPanel` (function, `web/src/components/SeedPanel.tsx:11`)
- `start` (function, `web/src/components/SeedPanel.tsx:21`)
- `publish` (function, `web/src/components/SeedPanel.tsx:49`)
- `toBase64` (function, `web/src/lib/crypto.ts:28`)
- `fromBase64` (function, `web/src/lib/crypto.ts:34`)
- `generateIdentity` (function, `web/src/lib/crypto.ts:41`)
- `toBytes` (function, `web/src/lib/crypto.ts:51`)
- `publicKeyOf` (function, `web/src/lib/crypto.ts:57`)
- `secretKeyOf` (function, `web/src/lib/crypto.ts:61`)
- `parsePublicKeys` (function, `web/src/lib/crypto.ts:65`)
- `deriveKey` (function, `web/src/lib/crypto.ts:77`)
- `aesEncrypt` (function, `web/src/lib/crypto.ts:95`)
- `aesDecrypt` (function, `web/src/lib/crypto.ts:110`)
- `aad` (function, `web/src/lib/crypto.ts:125`)
- `encrypt` (function, `web/src/lib/crypto.ts:133`)
- `decrypt` (function, `web/src/lib/crypto.ts:170`)
- `safeFileName` (function, `web/src/lib/files.ts:1`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 14
- Cross-boundary resolved imports (EXTRACTED): 8

## Connections

- [EXTRACTED] depends_on community 0 <-> 2 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/seed.py.
- [EXTRACTED] depends_on community 1 <-> 2 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/DownloadPanel.tsx.
- [INFERRED] shares_context community 2 <-> 3 (strength 0.5): Inferred shared context (language ts) with no import path between community 2 (web/src/lib: crypto) and community 3 (gateway/src).
- [INFERRED] shares_context community 2 <-> 4 (strength 0.5): Inferred shared context (language ts) with no import path between community 2 (web/src/lib: crypto) and community 4 (indexer/src).
- [INFERRED] shares_context community 2 <-> 6 (strength 0.5): Inferred shared context (language ts) with no import path between community 2 (web/src/lib: crypto) and community 6 (gateway/test).

## Risks

- [layer strict] `web/src/components/DownloadPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access)
- [layer strict] `web/src/components/IdentityPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access)

## Open Questions

- Why do 11 file(s) lack file-level docs (e.g. `cli/src/anna_cli/seed.py`)? What purpose do they serve?
- What would break if the most connected file in web/src/lib: crypto changed?
- Should web/src/lib: crypto be split, given cohesion 0.64?

## Sources

- `cli/src/anna_cli/seed.py`
- `web/src/components/DownloadPanel.tsx`
- `web/src/components/IdentityPanel.tsx`
- `web/src/components/SeedPanel.tsx`
- `web/src/lib/crypto.ts`
- `web/src/lib/files.ts`
- `web/src/lib/storage.ts`
- `web/src/lib/torrent.ts`
- `web/test/crypto.test.ts`
- `web/test/files.test.ts`
- `web/test/interop.test.ts`
