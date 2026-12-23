# web/src/lib: crypto

*Community 3 | 11 files | cohesion 0.65*

## Definition

This community groups 11 file(s) rooted at `web/src/lib` with dominant language ts (cohesion 0.65). Central symbols: `DownloadPanel`, `Handle`, `IdentityPanel`, `SaveAlert`, `SeedUnavailable`, `Session`, `__init__`, `_libtorrent`. Core file: `web/src/lib/crypto.ts` (15 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/seed.py` | py | data_access | 7 | no |
| `cli/tests/test_seed.py` | py | testing | 12 | no |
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
- `make_seed_session` (function, `cli/src/anna_cli/seed.py:53`) `def make_seed_session(settings)` - Session with DHT, LSD and port mapping on, so a seeder is discoverable.
- `resume_file` (function, `cli/src/anna_cli/seed.py:65`) `def resume_file(resume_dir, info_hash)`
- `seed_persistent` (function, `cli/src/anna_cli/seed.py:69`) `def seed_persistent(torrent_bytes, save_path, resume_dir, settings, poll, iterat` - Seed and keep fastresume data, reloading it on the next start.
- `fake_lt` (function, `cli/tests/test_seed.py:7`) `def fake_lt()`
- `SaveAlert` (class, `cli/tests/test_seed.py:11`) `class SaveAlert`
- `__init__` (method, `cli/tests/test_seed.py:12`) `def __init__(self, params)`
- `Session` (class, `cli/tests/test_seed.py:22`) `class Session`
- `__init__` (method, `cli/tests/test_seed.py:23`) `def __init__(self, settings)`
- `add_torrent` (method, `cli/tests/test_seed.py:29`) `def add_torrent(self, params)`
- `Handle` (class, `cli/tests/test_seed.py:33`) `class Handle`
- `save_resume_data` (method, `cli/tests/test_seed.py:34`) `def save_resume_data(self)`
- `pop_alerts` (method, `cli/tests/test_seed.py:39`) `def pop_alerts(self)`
- `pause` (method, `cli/tests/test_seed.py:43`) `def pause(self)`
- `test_seed_persistent_writes_resume` (function, `cli/tests/test_seed.py:50`) `def test_seed_persistent_writes_resume(tmp_path, monkeypatch)`
- `test_seed_persistent_reloads_resume` (function, `cli/tests/test_seed.py:61`) `def test_seed_persistent_reloads_resume(tmp_path, monkeypatch)`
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

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 13
- Cross-boundary resolved imports (EXTRACTED): 8

## Connections

- [EXTRACTED] depends_on community 0 <-> 3 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/seed.py.
- [EXTRACTED] depends_on community 2 <-> 3 (strength 0.9): Extracted import edge crosses communities: web/src/App.tsx imports web/src/components/DownloadPanel.tsx.
- [INFERRED] shares_context community 1 <-> 3 (strength 0.5): Inferred shared context (language ts) with no import path between community 1 (gateway/src) and community 3 (web/src/lib: crypto).
- [INFERRED] shares_context community 3 <-> 4 (strength 0.5): Inferred shared context (layer testing) with no import path between community 3 (web/src/lib: crypto) and community 4 (cli/src/anna_cli: node).
- [INFERRED] shares_context community 3 <-> 5 (strength 0.5): Inferred shared context (language ts) with no import path between community 3 (web/src/lib: crypto) and community 5 (indexer/src).
- [INFERRED] shares_context community 3 <-> 6 (strength 0.5): Inferred shared context (layer testing) with no import path between community 3 (web/src/lib: crypto) and community 6 (cli/src/anna_cli: torrent).

## Risks

- [layer strict] `web/src/components/DownloadPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access)
- [layer strict] `web/src/components/IdentityPanel.tsx` (presentation) -> `web/src/lib/storage.ts` (data_access)

## Open Questions

- Why do 11 file(s) lack file-level docs (e.g. `cli/src/anna_cli/seed.py`)? What purpose do they serve?
- What would break if the most connected file in web/src/lib: crypto changed?
- Should web/src/lib: crypto be split, given cohesion 0.65?

## Sources

- `cli/src/anna_cli/seed.py`
- `cli/tests/test_seed.py`
- `web/src/components/DownloadPanel.tsx`
- `web/src/components/IdentityPanel.tsx`
- `web/src/lib/crypto.ts`
- `web/src/lib/files.ts`
- `web/src/lib/storage.ts`
- `web/src/lib/torrent.ts`
- `web/test/crypto.test.ts`
- `web/test/files.test.ts`
- `web/test/interop.test.ts`
