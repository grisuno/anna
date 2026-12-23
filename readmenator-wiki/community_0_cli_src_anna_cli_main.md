# cli/src/anna_cli: main

*Community 0 | 19 files | cohesion 0.77*

## Definition

This community groups 19 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.77). Central symbols: `Ann1Error`, `ArchiveMatch`, `CatalogError`, `CatalogRecord`, `ChainError`, `CryptoUnavailable`, `FakeRpc`, `Index`. Core file: `cli/src/anna_cli/main.py` (36 symbols). Documented purpose: ANN1 capability envelopes: chunked AES-256-GCM with a per-blob HKDF key.  Mirror of scripts/anna_crypto.mjs so native-client downloads (KTorrent and friends) ca.

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/abi.py` | py | utility | 8 | no |
| `cli/src/anna_cli/ann1.py` | py | utility | 11 | yes |
| `cli/src/anna_cli/catalog.py` | py | utility | 24 | no |
| `cli/src/anna_cli/chain.py` | py | utility | 12 | no |
| `cli/src/anna_cli/completions.py` | py | utility | 4 | no |
| `cli/src/anna_cli/crypto.py` | py | utility | 16 | no |
| `cli/src/anna_cli/events.py` | py | infrastructure | 8 | no |
| `cli/src/anna_cli/index.py` | py | utility | 7 | no |
| `cli/src/anna_cli/ipfs.py` | py | utility | 7 | no |
| `cli/src/anna_cli/keccak.py` | py | utility | 3 | no |
| `cli/src/anna_cli/magnet.py` | py | utility | 5 | no |
| `cli/src/anna_cli/main.py` | py | utility | 36 | no |
| `cli/src/anna_cli/pure.py` | py | utility | 2 | no |
| `cli/src/anna_cli/rpc.py` | py | utility | 8 | no |
| `cli/tests/test_ann1.py` | py | testing | 14 | no |
| `cli/tests/test_cli.py` | py | testing | 31 | no |
| `cli/tests/test_completions.py` | py | testing | 3 | no |
| `cli/tests/test_ipfs.py` | py | testing | 14 | no |
| `cli/tests/test_keccak.py` | py | testing | 3 | no |

## Key Symbols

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
- `_safe_component` (function, `cli/src/anna_cli/ann1.py:119`) `def _safe_component(part)`
- `decrypt_share` (function, `cli/src/anna_cli/ann1.py:125`) `def decrypt_share(in_dir, out_dir, master, keep_blobs)`
- `CatalogError` (class, `cli/src/anna_cli/catalog.py:25`) `class CatalogError(Exception)`
- `CatalogRecord` (class, `cli/src/anna_cli/catalog.py:30`) `class CatalogRecord`
- `to_dict` (method, `cli/src/anna_cli/catalog.py:46`) `def to_dict(self)`
- `ArchiveMatch` (class, `cli/src/anna_cli/catalog.py:51`) `class ArchiveMatch`
- `normalize_query` (function, `cli/src/anna_cli/catalog.py:61`) `def normalize_query(query)`
- `normalize_limit` (function, `cli/src/anna_cli/catalog.py:65`) `def normalize_limit(limit)`
- `normalize_offset` (function, `cli/src/anna_cli/catalog.py:69`) `def normalize_offset(offset)`
- `_base_params` (function, `cli/src/anna_cli/catalog.py:73`) `def _base_params(dataset, config, split)`
- `catalog_url` (function, `cli/src/anna_cli/catalog.py:77`) `def catalog_url(query)`
- `md5_filter_url` (function, `cli/src/anna_cli/catalog.py:97`) `def md5_filter_url(md5)`
- `_request_json` (function, `cli/src/anna_cli/catalog.py:115`) `def _request_json(url)`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 27
- Cross-boundary resolved imports (EXTRACTED): 12

## Connections

- [EXTRACTED] depends_on community 0 <-> 4 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/aa_torrents.py.
- [EXTRACTED] depends_on community 0 <-> 3 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/seed.py.
- [EXTRACTED] depends_on community 0 <-> 6 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/torrent.py.
- [INFERRED] shares_context community 0 <-> 1 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 1 (gateway/src).
- [INFERRED] shares_context community 0 <-> 7 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 7 (web/src/lib: private-fetch).
- [INFERRED] shares_context community 0 <-> 8 (strength 0.5): Inferred shared context (language py and layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 8 (cli/src/anna_cli: transport).
- [INFERRED] shares_context community 0 <-> 9 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 9 (orphans).

## Risks

- [taint medium] `cli/src/anna_cli/catalog.py` -> `cli/src/anna_cli/catalog.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/ipfs.py` -> `cli/src/anna_cli/ipfs.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/rpc.py` -> `cli/src/anna_cli/rpc.py` via `urllib.request` (0 hops)

## Open Questions

- Why do 18 file(s) lack file-level docs (e.g. `cli/src/anna_cli/abi.py`)? What purpose do they serve?
- Is the dangerous import `urllib.request` in `cli/src/anna_cli/catalog.py` still required, or can it be isolated?
- What would break if the most connected file in cli/src/anna_cli: main changed?
- Should cli/src/anna_cli: main be split, given cohesion 0.77?

## Sources

- `cli/src/anna_cli/abi.py`
- `cli/src/anna_cli/ann1.py`
- `cli/src/anna_cli/catalog.py`
- `cli/src/anna_cli/chain.py`
- `cli/src/anna_cli/completions.py`
- `cli/src/anna_cli/crypto.py`
- `cli/src/anna_cli/events.py`
- `cli/src/anna_cli/index.py`
- `cli/src/anna_cli/ipfs.py`
- `cli/src/anna_cli/keccak.py`
- `cli/src/anna_cli/magnet.py`
- `cli/src/anna_cli/main.py`
- `cli/src/anna_cli/pure.py`
- `cli/src/anna_cli/rpc.py`
- `cli/tests/test_ann1.py`
- `cli/tests/test_cli.py`
- `cli/tests/test_completions.py`
- `cli/tests/test_ipfs.py`
- `cli/tests/test_keccak.py`
