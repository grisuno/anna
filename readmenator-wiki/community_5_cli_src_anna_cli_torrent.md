# cli/src/anna_cli: torrent

*Community 5 | 4 files | cohesion 0.75*

## Definition

This community groups 4 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.75). Central symbols: `BencodeError`, `CreatedTorrent`, `TorrentError`, `TorrentFile`, `_decode`, `_hash_pieces`, `build_magnet`, `choose_piece_length`. Core file: `cli/tests/test_torrent.py` (10 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/bencode.py` | py | utility | 4 | no |
| `cli/src/anna_cli/torrent.py` | py | utility | 8 | no |
| `cli/tests/test_bencode.py` | py | testing | 5 | no |
| `cli/tests/test_torrent.py` | py | testing | 10 | no |

## Key Symbols

- `BencodeError` (class, `cli/src/anna_cli/bencode.py:4`) `class BencodeError(ValueError)`
- `encode` (function, `cli/src/anna_cli/bencode.py:8`) `def encode(value)`
- `decode` (function, `cli/src/anna_cli/bencode.py:30`) `def decode(data)`
- `_decode` (function, `cli/src/anna_cli/bencode.py:37`) `def _decode(data, offset)`
- `TorrentError` (class, `cli/src/anna_cli/torrent.py:15`) `class TorrentError(ValueError)`
- `TorrentFile` (class, `cli/src/anna_cli/torrent.py:20`) `class TorrentFile`
- `CreatedTorrent` (class, `cli/src/anna_cli/torrent.py:26`) `class CreatedTorrent`
- `build_magnet` (function, `cli/src/anna_cli/torrent.py:36`) `def build_magnet(info_hash, name, trackers)`
- `choose_piece_length` (function, `cli/src/anna_cli/torrent.py:47`) `def choose_piece_length(total)`
- `collect_files` (function, `cli/src/anna_cli/torrent.py:56`) `def collect_files(root)`
- `_hash_pieces` (function, `cli/src/anna_cli/torrent.py:80`) `def _hash_pieces(root, files, piece_length)`
- `create_torrent` (function, `cli/src/anna_cli/torrent.py:102`) `def create_torrent(path)`
- `test_known_vectors` (function, `cli/tests/test_bencode.py:6`) `def test_known_vectors()`
- `test_roundtrip` (function, `cli/tests/test_bencode.py:15`) `def test_roundtrip()`
- `test_rejects_unsupported_types` (function, `cli/tests/test_bencode.py:21`) `def test_rejects_unsupported_types()`
- `test_decode_reports_truncated_input` (function, `cli/tests/test_bencode.py:27`) `def test_decode_reports_truncated_input()`
- `test_decode_rejects_malformed_input` (function, `cli/tests/test_bencode.py:32`) `def test_decode_rejects_malformed_input()`
- `test_single_file_torrent` (function, `cli/tests/test_torrent.py:12`) `def test_single_file_torrent(tmp_path)`
- `encode_info` (function, `cli/tests/test_torrent.py:32`) `def encode_info(info)`
- `test_folder_torrent_sorts_and_spans_files` (function, `cli/tests/test_torrent.py:38`) `def test_folder_torrent_sorts_and_spans_files(tmp_path)`
- `test_magnet_roundtrips_through_registry_parser` (function, `cli/tests/test_torrent.py:53`) `def test_magnet_roundtrips_through_registry_parser(tmp_path)`
- `test_deterministic_for_same_content` (function, `cli/tests/test_torrent.py:62`) `def test_deterministic_for_same_content(tmp_path)`
- `test_private_flag` (function, `cli/tests/test_torrent.py:71`) `def test_private_flag(tmp_path)`
- `test_rejects_invalid_inputs` (function, `cli/tests/test_torrent.py:78`) `def test_rejects_invalid_inputs(tmp_path)`
- `test_symlinks_are_not_shared` (function, `cli/tests/test_torrent.py:92`) `def test_symlinks_are_not_shared(tmp_path)`
- `test_choose_piece_length_scales` (function, `cli/tests/test_torrent.py:107`) `def test_choose_piece_length_scales()`
- `test_build_magnet_validates_hash` (function, `cli/tests/test_torrent.py:115`) `def test_build_magnet_validates_hash()`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 4
- Cross-boundary resolved imports (EXTRACTED): 1

## Connections

- [EXTRACTED] depends_on community 0 <-> 5 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/torrent.py.
- [INFERRED] shares_context community 3 <-> 5 (strength 0.5): Inferred shared context (layer utility) with no import path between community 3 (gateway/src) and community 5 (cli/src/anna_cli: torrent).
- [INFERRED] shares_context community 5 <-> 6 (strength 0.5): Inferred shared context (layer utility) with no import path between community 5 (cli/src/anna_cli: torrent) and community 6 (gateway/test).
- [INFERRED] shares_context community 5 <-> 7 (strength 0.5): Inferred shared context (language py and layer utility) with no import path between community 5 (cli/src/anna_cli: torrent) and community 7 (orphans).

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
