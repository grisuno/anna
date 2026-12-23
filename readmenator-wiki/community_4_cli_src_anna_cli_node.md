# cli/src/anna_cli: node

*Community 4 | 9 files | cohesion 0.67*

## Definition

This community groups 9 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.67). Central symbols: `Assignment`, `Bad`, `BridgeError`, `Check`, `Config`, `ExtractedFile`, `Good`, `NodeError`. Core file: `cli/src/anna_cli/node.py` (29 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/aa_torrents.py` | py | utility | 15 | no |
| `cli/src/anna_cli/bridge.py` | py | utility | 4 | no |
| `cli/src/anna_cli/config.py` | py | infrastructure | 4 | no |
| `cli/src/anna_cli/doctor.py` | py | utility | 7 | no |
| `cli/src/anna_cli/node.py` | py | utility | 29 | no |
| `cli/tests/test_aa_torrents.py` | py | testing | 16 | no |
| `cli/tests/test_config.py` | py | testing | 9 | no |
| `cli/tests/test_doctor.py` | py | testing | 9 | no |
| `cli/tests/test_node.py` | py | testing | 15 | no |

## Key Symbols

- `TorrentsError` (class, `cli/src/anna_cli/aa_torrents.py:47`) `class TorrentsError(ValueError)`
- `TorrentInfo` (class, `cli/src/anna_cli/aa_torrents.py:52`) `class TorrentInfo`
- `TorrentMatch` (class, `cli/src/anna_cli/aa_torrents.py:63`) `class TorrentMatch`
- `cache_dir` (function, `cli/src/anna_cli/aa_torrents.py:73`) `def cache_dir()`
- `torrents_json_path` (function, `cli/src/anna_cli/aa_torrents.py:86`) `def torrents_json_path()`
- `offsets_index_path` (function, `cli/src/anna_cli/aa_torrents.py:90`) `def offsets_index_path()`
- `sync_torrents` (function, `cli/src/anna_cli/aa_torrents.py:94`) `def sync_torrents()`
- `load_torrents` (function, `cli/src/anna_cli/aa_torrents.py:124`) `def load_torrents(path)`
- `_iter_lines` (function, `cli/src/anna_cli/aa_torrents.py:161`) `def _iter_lines(source)`
- `parse_record` (function, `cli/src/anna_cli/aa_torrents.py:179`) `def parse_record(payload)`
- `build_index` (function, `cli/src/anna_cli/aa_torrents.py:202`) `def build_index(source, db_path)`
- `lookup` (function, `cli/src/anna_cli/aa_torrents.py:277`) `def lookup(md5)`
- `print_matches` (function, `cli/src/anna_cli/aa_torrents.py:317`) `def print_matches(matches, out)`
- `ExtractedFile` (class, `cli/src/anna_cli/aa_torrents.py:332`) `class ExtractedFile`
- `extract_verified` (function, `cli/src/anna_cli/aa_torrents.py:337`) `def extract_verified(container, matches, md5, filesize, out)` - Pull the file at a byte offset out of a container and verify its md5.
- `BridgeError` (class, `cli/src/anna_cli/bridge.py:9`) `class BridgeError(ValueError)`
- `normalize_md5` (function, `cli/src/anna_cli/bridge.py:13`) `def normalize_md5(value)`
- `with_md5` (function, `cli/src/anna_cli/bridge.py:20`) `def with_md5(metadata_cid, md5)` - Attach the catalog md5 to a metadata URI as a query-style fragment.
- `md5_from_metadata_cid` (function, `cli/src/anna_cli/bridge.py:36`) `def md5_from_metadata_cid(metadata_cid)`
- `config_path` (function, `cli/src/anna_cli/config.py:9`) `def config_path()`
- `Config` (class, `cli/src/anna_cli/config.py:18`) `class Config`
- `load_config` (function, `cli/src/anna_cli/config.py:25`) `def load_config(path)`
- `text` (function, `cli/src/anna_cli/config.py:38`) `def text(name)`
- `Check` (class, `cli/src/anna_cli/doctor.py:20`) `class Check`
- `check_python` (function, `cli/src/anna_cli/doctor.py:26`) `def check_python(minimum)`
- `check_optional` (function, `cli/src/anna_cli/doctor.py:32`) `def check_optional(module, extra)`
- `check_secret` (function, `cli/src/anna_cli/doctor.py:38`) `def check_secret(path)`
- `check_cache` (function, `cli/src/anna_cli/doctor.py:46`) `def check_cache(path)`
- `check_rpc` (function, `cli/src/anna_cli/doctor.py:55`) `def check_rpc(url, rpc_factory)`
- `run_checks` (function, `cli/src/anna_cli/doctor.py:63`) `def run_checks(rpc_url, rpc_factory)`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 15
- Cross-boundary resolved imports (EXTRACTED): 9

## Connections

- [EXTRACTED] depends_on community 0 <-> 4 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/aa_torrents.py.
- [INFERRED] shares_context community 3 <-> 4 (strength 0.5): Inferred shared context (layer testing) with no import path between community 3 (web/src/lib: crypto) and community 4 (cli/src/anna_cli: node).
- [INFERRED] shares_context community 4 <-> 6 (strength 0.5): Inferred shared context (language py and layer testing) with no import path between community 4 (cli/src/anna_cli: node) and community 6 (cli/src/anna_cli: torrent).

## Risks

- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/aa_torrents.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/config.py` via `urllib.request` (1 hops)
- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/bridge.py` via `urllib.request` (1 hops)
- [taint medium] `cli/tests/test_node.py` -> `cli/tests/test_node.py` via `urllib.request` (0 hops)
- [taint medium] `cli/tests/test_node.py` -> `cli/src/anna_cli/node.py` via `urllib.request` (1 hops)
- [taint medium] `cli/tests/test_node.py` -> `cli/src/anna_cli/aa_torrents.py` via `urllib.request` (1 hops)
- [taint medium] `cli/tests/test_node.py` -> `cli/src/anna_cli/config.py` via `urllib.request` (2 hops)
- [taint medium] `cli/tests/test_node.py` -> `cli/src/anna_cli/bridge.py` via `urllib.request` (2 hops)

## Open Questions

- Why do 9 file(s) lack file-level docs (e.g. `cli/src/anna_cli/aa_torrents.py`)? What purpose do they serve?
- Is the dangerous import `urllib.request` in `cli/src/anna_cli/aa_torrents.py` still required, or can it be isolated?
- What would break if the most connected file in cli/src/anna_cli: node changed?
- Should cli/src/anna_cli: node be split, given cohesion 0.67?

## Sources

- `cli/src/anna_cli/aa_torrents.py`
- `cli/src/anna_cli/bridge.py`
- `cli/src/anna_cli/config.py`
- `cli/src/anna_cli/doctor.py`
- `cli/src/anna_cli/node.py`
- `cli/tests/test_aa_torrents.py`
- `cli/tests/test_config.py`
- `cli/tests/test_doctor.py`
- `cli/tests/test_node.py`
