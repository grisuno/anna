# cli/src/anna_cli: torrent

*Community 6 | 4 files | cohesion 0.75*

## Definition

This community groups 4 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.75). Central symbols: `BencodeError`, `CreatedTorrent`, `TorrentError`, `TorrentFile`, `_decode`, `_hash_pieces`, `_random_value`, `build_magnet`. Core file: `cli/tests/test_torrent.py` (13 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/bencode.py` | py | utility | 4 | no |
| `cli/src/anna_cli/torrent.py` | py | utility | 9 | no |
| `cli/tests/test_bencode.py` | py | testing | 8 | no |
| `cli/tests/test_torrent.py` | py | testing | 13 | no |

## Key Symbols

- `BencodeError` (class, `cli/src/anna_cli/bencode.py:4`) `class BencodeError(ValueError)`
- `encode` (function, `cli/src/anna_cli/bencode.py:8`) `def encode(value)`
- `decode` (function, `cli/src/anna_cli/bencode.py:30`) `def decode(data)`
- `_decode` (function, `cli/src/anna_cli/bencode.py:37`) `def _decode(data, offset)`
- `TorrentError` (class, `cli/src/anna_cli/torrent.py:15`) `class TorrentError(ValueError)`
- `TorrentFile` (class, `cli/src/anna_cli/torrent.py:20`) `class TorrentFile`
- `CreatedTorrent` (class, `cli/src/anna_cli/torrent.py:26`) `class CreatedTorrent`
- `is_local_url` (function, `cli/src/anna_cli/torrent.py:36`) `def is_local_url(url)`
- `build_magnet` (function, `cli/src/anna_cli/torrent.py:55`) `def build_magnet(info_hash, name, trackers, webseeds)`
- `choose_piece_length` (function, `cli/src/anna_cli/torrent.py:73`) `def choose_piece_length(total)`
- `collect_files` (function, `cli/src/anna_cli/torrent.py:82`) `def collect_files(root)`
- `_hash_pieces` (function, `cli/src/anna_cli/torrent.py:106`) `def _hash_pieces(root, files, piece_length)`
- `create_torrent` (function, `cli/src/anna_cli/torrent.py:128`) `def create_torrent(path)`
- `test_known_vectors` (function, `cli/tests/test_bencode.py:8`) `def test_known_vectors()`
- `test_roundtrip` (function, `cli/tests/test_bencode.py:17`) `def test_roundtrip()`
- `test_rejects_unsupported_types` (function, `cli/tests/test_bencode.py:23`) `def test_rejects_unsupported_types()`
- `test_decode_reports_truncated_input` (function, `cli/tests/test_bencode.py:29`) `def test_decode_reports_truncated_input()`
- `test_decode_rejects_malformed_input` (function, `cli/tests/test_bencode.py:34`) `def test_decode_rejects_malformed_input()`
- `_random_value` (function, `cli/tests/test_bencode.py:42`) `def _random_value(rng, depth)`
- `test_roundtrip_deterministic_fuzz` (function, `cli/tests/test_bencode.py:59`) `def test_roundtrip_deterministic_fuzz()`
- `test_decode_only_raises_bencode_error_on_garbage` (function, `cli/tests/test_bencode.py:66`) `def test_decode_only_raises_bencode_error_on_garbage()`
- `test_single_file_torrent` (function, `cli/tests/test_torrent.py:18`) `def test_single_file_torrent(tmp_path)`
- `encode_info` (function, `cli/tests/test_torrent.py:38`) `def encode_info(info)`
- `test_folder_torrent_sorts_and_spans_files` (function, `cli/tests/test_torrent.py:44`) `def test_folder_torrent_sorts_and_spans_files(tmp_path)`
- `test_magnet_roundtrips_through_registry_parser` (function, `cli/tests/test_torrent.py:59`) `def test_magnet_roundtrips_through_registry_parser(tmp_path)`
- `test_webseeds_land_in_metainfo_and_magnet` (function, `cli/tests/test_torrent.py:68`) `def test_webseeds_land_in_metainfo_and_magnet(tmp_path)`
- `test_deterministic_for_same_content` (function, `cli/tests/test_torrent.py:78`) `def test_deterministic_for_same_content(tmp_path)`
- `test_private_flag` (function, `cli/tests/test_torrent.py:87`) `def test_private_flag(tmp_path)`
- `test_rejects_invalid_inputs` (function, `cli/tests/test_torrent.py:94`) `def test_rejects_invalid_inputs(tmp_path)`
- `test_symlinks_are_not_shared` (function, `cli/tests/test_torrent.py:108`) `def test_symlinks_are_not_shared(tmp_path)`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 4
- Cross-boundary resolved imports (EXTRACTED): 1

## Connections

- [EXTRACTED] depends_on community 0 <-> 6 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/torrent.py.
- [INFERRED] shares_context community 3 <-> 6 (strength 0.5): Inferred shared context (layer testing) with no import path between community 3 (web/src/lib: crypto) and community 6 (cli/src/anna_cli: torrent).
- [INFERRED] shares_context community 4 <-> 6 (strength 0.5): Inferred shared context (language py and layer testing) with no import path between community 4 (cli/src/anna_cli: node) and community 6 (cli/src/anna_cli: torrent).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 4 file(s) lack file-level docs (e.g. `cli/src/anna_cli/bencode.py`)? What purpose do they serve?
- What would break if the most connected file in cli/src/anna_cli: torrent changed?
- Should cli/src/anna_cli: torrent be split, given cohesion 0.75?

## Sources

- `cli/src/anna_cli/bencode.py`
- `cli/src/anna_cli/torrent.py`
- `cli/tests/test_bencode.py`
- `cli/tests/test_torrent.py`
