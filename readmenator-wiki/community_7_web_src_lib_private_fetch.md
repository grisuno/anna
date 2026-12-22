# web/src/lib: private-fetch

*Community 7 | 3 files | cohesion 0.67*

## Definition

This community groups 3 file(s) rooted at `web/src/lib` with dominant language js (cohesion 0.67). Central symbols: `PrivatePanel`, `append`, `b64urlToBytes`, `bdecode`, `bencodeInfo`, `blobKey`, `canon`, `cat`. Core file: `web/src/lib/private-fetch.js` (23 symbols). Documented purpose: Browser OPFS storage adapter for private-fetch core. Main-thread async OPFS (Chromium; Firefox with OPFS). Random access via createWritable+seek. rename uses mo.

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/src/components/PrivatePanel.tsx` | tsx | presentation | 4 | no |
| `web/src/lib/private-fetch-opfs.js` | js | utility | 13 | yes |
| `web/src/lib/private-fetch.js` | js | utility | 23 | yes |

## Key Symbols

- `PrivatePanel` (function, `web/src/components/PrivatePanel.tsx:5`)
- `append` (function, `web/src/components/PrivatePanel.tsx:13`)
- `run` (function, `web/src/components/PrivatePanel.tsx:15`)
- `onProgress` (function, `web/src/components/PrivatePanel.tsx:22`)
- `opfsStorage` (function, `web/src/lib/private-fetch-opfs.js:5`) - Browser OPFS storage adapter for private-fetch core. Main-thread async OPFS (Chromium; Firefox with
- `dirHandle` (function, `web/src/lib/private-fetch-opfs.js:8`)
- `fileHandle` (function, `web/src/lib/private-fetch-opfs.js:13`)
- `ensureDir` (method, `web/src/lib/private-fetch-opfs.js:19`)
- `fileSize` (method, `web/src/lib/private-fetch-opfs.js:20`)
- `writeAt` (method, `web/src/lib/private-fetch-opfs.js:21`)
- `truncate` (method, `web/src/lib/private-fetch-opfs.js:26`)
- `readAt` (method, `web/src/lib/private-fetch-opfs.js:31`)
- `readAll` (method, `web/src/lib/private-fetch-opfs.js:35`)
- `writeAll` (method, `web/src/lib/private-fetch-opfs.js:36`)
- `rename` (method, `web/src/lib/private-fetch-opfs.js:41`)
- `remove` (method, `web/src/lib/private-fetch-opfs.js:51`)
- `exportFile` (method, `web/src/lib/private-fetch-opfs.js:56`)
- `bdecode` (function, `web/src/lib/private-fetch.js:8`)
- `val` (function, `web/src/lib/private-fetch.js:10`)
- `str` (function, `web/src/lib/private-fetch.js:20`)
- `bencodeInfo` (function, `web/src/lib/private-fetch.js:21`)
- `cat` (function, `web/src/lib/private-fetch.js:28`)
- `hex` (function, `web/src/lib/private-fetch.js:29`)
- `canon` (function, `web/src/lib/private-fetch.js:31`)
- `safePath` (function, `web/src/lib/private-fetch.js:37`)
- `normalizeWebseed` (function, `web/src/lib/private-fetch.js:42`)
- `b64urlToBytes` (function, `web/src/lib/private-fetch.js:52`)
- `sha1` (function, `web/src/lib/private-fetch.js:54`)
- `blobKey` (function, `web/src/lib/private-fetch.js:55`)
- `nonce` (function, `web/src/lib/private-fetch.js:60`)

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 2
- Cross-boundary resolved imports (EXTRACTED): 1

## Connections

- [EXTRACTED] depends_on community 2 <-> 7 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/PrivatePanel.tsx.
- [INFERRED] shares_context community 0 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 1 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 4 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 4 (cli/src/anna_cli: node) and community 7 (web/src/lib: private-fetch).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 1 file(s) lack file-level docs (e.g. `web/src/components/PrivatePanel.tsx`)? What purpose do they serve?
- What would break if the most connected file in web/src/lib: private-fetch changed?
- Should web/src/lib: private-fetch be split, given cohesion 0.67?

## Sources

- `web/src/components/PrivatePanel.tsx`
- `web/src/lib/private-fetch-opfs.js`
- `web/src/lib/private-fetch.js`
