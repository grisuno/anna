# cli/src/anna_cli: node

*Community 4 | 7 files | cohesion 0.67*

## Definition

This community groups 7 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.67). Central symbols: `Assignment`, `Bad`, `BridgeError`, `Check`, `Good`, `NodeError`, `NodeIdentity`, `NodeSpec`. Core file: `cli/src/anna_cli/node.py` (22 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/aa_torrents.py` | py | utility | 13 | no |
| `cli/src/anna_cli/bridge.py` | py | utility | 4 | no |
| `cli/src/anna_cli/doctor.py` | py | utility | 7 | no |
| `cli/src/anna_cli/node.py` | py | utility | 22 | no |
| `cli/tests/test_aa_torrents.py` | py | testing | 12 | no |
| `cli/tests/test_doctor.py` | py | testing | 9 | no |
| `cli/tests/test_node.py` | py | testing | 14 | no |

## Key Symbols

- `TorrentsError` (class, `cli/src/anna_cli/aa_torrents.py:45`) `class TorrentsError(ValueError)`
- `TorrentInfo` (class, `cli/src/anna_cli/aa_torrents.py:50`) `class TorrentInfo`
- `TorrentMatch` (class, `cli/src/anna_cli/aa_torrents.py:61`) `class TorrentMatch`
- `cache_dir` (function, `cli/src/anna_cli/aa_torrents.py:71`) `def cache_dir()`
- `torrents_json_path` (function, `cli/src/anna_cli/aa_torrents.py:79`) `def torrents_json_path()`
- `offsets_index_path` (function, `cli/src/anna_cli/aa_torrents.py:83`) `def offsets_index_path()`
- `sync_torrents` (function, `cli/src/anna_cli/aa_torrents.py:87`) `def sync_torrents()`
- `load_torrents` (function, `cli/src/anna_cli/aa_torrents.py:117`) `def load_torrents(path)`
- `_iter_lines` (function, `cli/src/anna_cli/aa_torrents.py:154`) `def _iter_lines(source)`
- `parse_record` (function, `cli/src/anna_cli/aa_torrents.py:172`) `def parse_record(payload)`
- `build_index` (function, `cli/src/anna_cli/aa_torrents.py:195`) `def build_index(source, db_path)`
- `lookup` (function, `cli/src/anna_cli/aa_torrents.py:270`) `def lookup(md5)`
- `print_matches` (function, `cli/src/anna_cli/aa_torrents.py:310`) `def print_matches(matches, out)`
- `BridgeError` (class, `cli/src/anna_cli/bridge.py:9`) `class BridgeError(ValueError)`
- `normalize_md5` (function, `cli/src/anna_cli/bridge.py:13`) `def normalize_md5(value)`
- `with_md5` (function, `cli/src/anna_cli/bridge.py:20`) `def with_md5(metadata_cid, md5)` - Attach the catalog md5 to a metadata URI as a query-style fragment.
- `md5_from_metadata_cid` (function, `cli/src/anna_cli/bridge.py:36`) `def md5_from_metadata_cid(metadata_cid)`
- `Check` (class, `cli/src/anna_cli/doctor.py:20`) `class Check`
- `check_python` (function, `cli/src/anna_cli/doctor.py:26`) `def check_python(minimum)`
- `check_optional` (function, `cli/src/anna_cli/doctor.py:32`) `def check_optional(module, extra)`
- `check_secret` (function, `cli/src/anna_cli/doctor.py:38`) `def check_secret(path)`
- `check_cache` (function, `cli/src/anna_cli/doctor.py:46`) `def check_cache(path)`
- `check_rpc` (function, `cli/src/anna_cli/doctor.py:55`) `def check_rpc(url, rpc_factory)`
- `run_checks` (function, `cli/src/anna_cli/doctor.py:63`) `def run_checks(rpc_url, rpc_factory)`
- `NodeError` (class, `cli/src/anna_cli/node.py:37`) `class NodeError(ValueError)`
- `parse_size` (function, `cli/src/anna_cli/node.py:41`) `def parse_size(value)`
- `format_size` (function, `cli/src/anna_cli/node.py:60`) `def format_size(value)`
- `default_dir` (function, `cli/src/anna_cli/node.py:68`) `def default_dir()`
- `NodeIdentity` (class, `cli/src/anna_cli/node.py:74`) `class NodeIdentity`
- `NodeSpec` (class, `cli/src/anna_cli/node.py:81`) `class NodeSpec`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 8
- Cross-boundary resolved imports (EXTRACTED): 4

## Connections

- [EXTRACTED] depends_on community 0 <-> 4 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/aa_torrents.py.
- [INFERRED] shares_context community 1 <-> 4 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 4 (cli/src/anna_cli: node).
- [INFERRED] shares_context community 4 <-> 6 (strength 0.5): Inferred shared context (language py and layer utility) with no import path between community 4 (cli/src/anna_cli: node) and community 6 (cli/src/anna_cli: torrent).
- [INFERRED] shares_context community 4 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 4 (cli/src/anna_cli: node) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 4 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 4 (cli/src/anna_cli: node) and community 8 (orphans).

## Risks

- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/aa_torrents.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/bridge.py` via `urllib.request` (1 hops)

## Open Questions

- Why do 7 file(s) lack file-level docs (e.g. `cli/src/anna_cli/aa_torrents.py`)? What purpose do they serve?
- Is the dangerous import `urllib.request` in `cli/src/anna_cli/aa_torrents.py` still required, or can it be isolated?
- What would break if the most connected file in cli/src/anna_cli: node changed?
- Should cli/src/anna_cli: node be split, given cohesion 0.67?

## Sources

- `cli/src/anna_cli/aa_torrents.py`
- `cli/src/anna_cli/bridge.py`
- `cli/src/anna_cli/doctor.py`
- `cli/src/anna_cli/node.py`
- `cli/tests/test_aa_torrents.py`
- `cli/tests/test_doctor.py`
- `cli/tests/test_node.py`
