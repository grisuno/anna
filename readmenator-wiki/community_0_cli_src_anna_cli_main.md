# cli/src/anna_cli: main

*Community 0 | 19 files | cohesion 0.93*

## Definition

This community groups 19 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.93). Central symbols: `Ann1Error`, `ArchiveMatch`, `BridgeError`, `CatalogError`, `CatalogRecord`, `ChainError`, `CryptoUnavailable`, `Index`. Core file: `cli/src/anna_cli/main.py` (25 symbols). Documented purpose: ANN1 capability envelopes: chunked AES-256-GCM with a per-blob HKDF key.  Mirror of scripts/anna_crypto.mjs so native-client downloads (KTorrent and friends) ca.

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/aa_torrents.py` | py | utility | 13 | no |
| `cli/src/anna_cli/abi.py` | py | utility | 8 | no |
| `cli/src/anna_cli/ann1.py` | py | utility | 11 | yes |
| `cli/src/anna_cli/bridge.py` | py | utility | 4 | no |
| `cli/src/anna_cli/catalog.py` | py | utility | 24 | no |
| `cli/src/anna_cli/chain.py` | py | utility | 8 | no |
| `cli/src/anna_cli/crypto.py` | py | utility | 14 | no |
| `cli/src/anna_cli/events.py` | py | infrastructure | 8 | no |
| `cli/src/anna_cli/index.py` | py | utility | 6 | no |
| `cli/src/anna_cli/ipfs.py` | py | utility | 2 | no |
| `cli/src/anna_cli/keccak.py` | py | utility | 3 | no |
| `cli/src/anna_cli/magnet.py` | py | utility | 5 | no |
| `cli/src/anna_cli/main.py` | py | utility | 25 | no |
| `cli/src/anna_cli/pure.py` | py | utility | 2 | no |
| `cli/src/anna_cli/rpc.py` | py | utility | 8 | no |
| `cli/tests/test_aa_torrents.py` | py | testing | 12 | no |
| `cli/tests/test_ann1.py` | py | testing | 14 | no |
| `cli/tests/test_ipfs.py` | py | testing | 5 | no |
| `cli/tests/test_keccak.py` | py | testing | 3 | no |

## Key Symbols

- `TorrentsError` (class, `cli/src/anna_cli/aa_torrents.py:45`) `class TorrentsError(ValueError)`
- `TorrentInfo` (class, `cli/src/anna_cli/aa_torrents.py:50`) `class TorrentInfo`
- `TorrentMatch` (class, `cli/src/anna_cli/aa_torrents.py:60`) `class TorrentMatch`
- `cache_dir` (function, `cli/src/anna_cli/aa_torrents.py:70`) `def cache_dir()`
- `torrents_json_path` (function, `cli/src/anna_cli/aa_torrents.py:78`) `def torrents_json_path()`
- `offsets_index_path` (function, `cli/src/anna_cli/aa_torrents.py:82`) `def offsets_index_path()`
- `sync_torrents` (function, `cli/src/anna_cli/aa_torrents.py:86`) `def sync_torrents()`
- `load_torrents` (function, `cli/src/anna_cli/aa_torrents.py:116`) `def load_torrents(path)`
- `_iter_lines` (function, `cli/src/anna_cli/aa_torrents.py:152`) `def _iter_lines(source)`
- `parse_record` (function, `cli/src/anna_cli/aa_torrents.py:170`) `def parse_record(payload)`
- `build_index` (function, `cli/src/anna_cli/aa_torrents.py:193`) `def build_index(source, db_path)`
- `lookup` (function, `cli/src/anna_cli/aa_torrents.py:268`) `def lookup(md5)`
- `print_matches` (function, `cli/src/anna_cli/aa_torrents.py:308`) `def print_matches(matches, out)`
- `word` (function, `cli/src/anna_cli/abi.py:8`) `def word(value)`
- `as_word` (function, `cli/src/anna_cli/abi.py:12`) `def as_word(value)`
- `encode_string` (function, `cli/src/anna_cli/abi.py:27`) `def encode_string(value)`
- `encode_abi` (function, `cli/src/anna_cli/abi.py:33`) `def encode_abi(types, values)`
- `encode_call` (function, `cli/src/anna_cli/abi.py:53`) `def encode_call(signature)`
- `read_word` (function, `cli/src/anna_cli/abi.py:61`) `def read_word(data, index)`
- `decode_string` (function, `cli/src/anna_cli/abi.py:65`) `def decode_string(data, offset)`
- `decode_address` (function, `cli/src/anna_cli/abi.py:70`) `def decode_address(topic)`
- `Ann1Error` (class, `cli/src/anna_cli/ann1.py:20`) `class Ann1Error(RuntimeError)`
- `_aesgcm` (function, `cli/src/anna_cli/ann1.py:24`) `def _aesgcm()`
- `_hkdf` (function, `cli/src/anna_cli/ann1.py:32`) `def _hkdf()`
- `key_from_b64url` (function, `cli/src/anna_cli/ann1.py:41`) `def key_from_b64url(value)`
- `derive_key` (function, `cli/src/anna_cli/ann1.py:52`) `def derive_key(master, label)`
- `_nonce` (function, `cli/src/anna_cli/ann1.py:57`) `def _nonce(base, index)`
- `decrypt_bytes` (function, `cli/src/anna_cli/ann1.py:61`) `def decrypt_bytes(data, key)`
- `decrypt_file` (function, `cli/src/anna_cli/ann1.py:83`) `def decrypt_file(src, dst, master, label)`
- `_decrypt_file_into` (function, `cli/src/anna_cli/ann1.py:93`) `def _decrypt_file_into(src, dst, key)`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 25
- Cross-boundary resolved imports (EXTRACTED): 2

## Connections

- [EXTRACTED] depends_on community 0 <-> 3 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/seed.py.
- [EXTRACTED] depends_on community 0 <-> 5 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/torrent.py.
- [INFERRED] shares_context community 0 <-> 2 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 2 (gateway/src).
- [INFERRED] shares_context community 0 <-> 4 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 4 (indexer/src).
- [INFERRED] shares_context community 0 <-> 6 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 6 (gateway/test).
- [INFERRED] shares_context community 0 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 0 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 8 (orphans).

## Risks

- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/aa_torrents.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/aa_torrents.py` -> `cli/src/anna_cli/bridge.py` via `urllib.request` (1 hops)
- [taint medium] `cli/src/anna_cli/catalog.py` -> `cli/src/anna_cli/catalog.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/ipfs.py` -> `cli/src/anna_cli/ipfs.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/rpc.py` -> `cli/src/anna_cli/rpc.py` via `urllib.request` (0 hops)

## Open Questions

- Why do 18 file(s) lack file-level docs (e.g. `cli/src/anna_cli/aa_torrents.py`)? What purpose do they serve?
- Is the dangerous import `urllib.request` in `cli/src/anna_cli/aa_torrents.py` still required, or can it be isolated?
- What would break if the most connected file in cli/src/anna_cli: main changed?
- Should cli/src/anna_cli: main be split, given cohesion 0.93?

## Sources

- `cli/src/anna_cli/aa_torrents.py`
- `cli/src/anna_cli/abi.py`
- `cli/src/anna_cli/ann1.py`
- `cli/src/anna_cli/bridge.py`
- `cli/src/anna_cli/catalog.py`
- `cli/src/anna_cli/chain.py`
- `cli/src/anna_cli/crypto.py`
- `cli/src/anna_cli/events.py`
- `cli/src/anna_cli/index.py`
- `cli/src/anna_cli/ipfs.py`
- `cli/src/anna_cli/keccak.py`
- `cli/src/anna_cli/magnet.py`
- `cli/src/anna_cli/main.py`
- `cli/src/anna_cli/pure.py`
- `cli/src/anna_cli/rpc.py`
- `cli/tests/test_aa_torrents.py`
- `cli/tests/test_ann1.py`
- `cli/tests/test_ipfs.py`
- `cli/tests/test_keccak.py`
