# orphans

*Community 8 | 43 files | cohesion 0.00*

## Definition

This community groups 43 file(s) rooted at `scripts` with dominant language sh (cohesion 0.00). Central symbols: `BroadcastRpc`, `Cheatcode`, `Cheatcodes`, `CheatcodesPrinter`, `CmpCheatcode`, `Enum`, `EnumVariant`, `Error`. Core file: `contracts/lib/forge-std/scripts/vm.py` (75 symbols). Documented purpose: Bootstraps a download from the real on-chain index: publishes an entry with anna publish against a local Registry (bytes32 infohash), reads it back from the gat.

## Files

### `scripts` (16 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `scripts/check_no_rce.py` | py | utility | 1 | no |
| `scripts/demo_f0.sh` | sh | utility | 2 | no |
| `scripts/e2e_bootstrap_index.sh` | sh | infrastructure | 1 | yes |

### `cli/tests` (12 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/tests/test_abi.py` | py | testing | 8 | no |
| `cli/tests/test_bridge.py` | py | testing | 6 | no |
| `cli/tests/test_catalog.py` | py | testing | 17 | no |

### `deploy` (4 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `deploy/cloudflared_tunnel.sh` | sh | utility | 1 | no |
| `deploy/install_cloudflared.sh` | sh | utility | 0 | no |
| `deploy/install_kubo.sh` | sh | utility | 0 | no |

### `web/e2e` (3 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/e2e/daemon.spec.ts` | ts | testing | 2 | no |
| `web/e2e/private.spec.ts` | ts | testing | 2 | no |
| `web/e2e/transfer.spec.ts` | ts | testing | 1 | no |

### `web/src/lib` (3 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/src/lib/private-fetch-node.js` | js | utility | 13 | yes |
| `web/src/lib/private-fetch-opfs.d.ts` | ts | utility | 1 | no |
| `web/src/lib/private-fetch.d.ts` | ts | utility | 4 | no |

### `cli/src/anna_cli` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/__init__.py` | py | utility | 0 | no |

### `contracts/lib/forge-std/scripts` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `contracts/lib/forge-std/scripts/vm.py` | py | utility | 75 | no |

### `indexer/test` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `indexer/test/worker.test.ts` | ts | testing | 4 | no |

### `web` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/playwright.config.ts` | ts | infrastructure | 0 | no |

### `web/src` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/src/main.tsx` | tsx | presentation | 0 | no |

*... and 23 more files in this community.*


## Key Symbols

- `test_publish_selector_matches_foundry` (function, `cli/tests/test_abi.py:11`) `def test_publish_selector_matches_foundry()`
- `test_create_collection_selector_matches_foundry` (function, `cli/tests/test_abi.py:22`) `def test_create_collection_selector_matches_foundry()`
- `test_set_role_selector_matches_foundry` (function, `cli/tests/test_abi.py:26`) `def test_set_role_selector_matches_foundry()`
- `test_string_roundtrip` (function, `cli/tests/test_abi.py:32`) `def test_string_roundtrip()`
- `test_encode_abi_mixed_head_and_tail` (function, `cli/tests/test_abi.py:37`) `def test_encode_abi_mixed_head_and_tail()`
- `test_encode_abi_two_strings` (function, `cli/tests/test_abi.py:44`) `def test_encode_abi_two_strings()`
- `test_decode_address_from_topic` (function, `cli/tests/test_abi.py:51`) `def test_decode_address_from_topic()`
- `test_address_masks_to_160_bits` (function, `cli/tests/test_abi.py:56`) `def test_address_masks_to_160_bits()`
- `test_normalize_md5` (function, `cli/tests/test_bridge.py:8`) `def test_normalize_md5()`
- `test_with_md5_appends_fragment` (function, `cli/tests/test_bridge.py:14`) `def test_with_md5_appends_fragment()`
- `test_with_md5_keeps_other_fragment_params` (function, `cli/tests/test_bridge.py:18`) `def test_with_md5_keeps_other_fragment_params()`
- `test_with_md5_replaces_existing_value` (function, `cli/tests/test_bridge.py:22`) `def test_with_md5_replaces_existing_value()`
- `test_with_md5_rejects_empty_cid` (function, `cli/tests/test_bridge.py:27`) `def test_with_md5_rejects_empty_cid()`
- `test_md5_from_metadata_cid` (function, `cli/tests/test_bridge.py:32`) `def test_md5_from_metadata_cid()`
- `fake_opener` (function, `cli/tests/test_catalog.py:43`) `def fake_opener(payload, captured)`
- `opener` (function, `cli/tests/test_catalog.py:46`) `def opener(request, timeout)`
- `test_catalog_url_search_encodes_query` (function, `cli/tests/test_catalog.py:54`) `def test_catalog_url_search_encodes_query()`
- `test_catalog_url_uses_rows_without_query` (function, `cli/tests/test_catalog.py:63`) `def test_catalog_url_uses_rows_without_query()`
- `test_limits_are_clamped` (function, `cli/tests/test_catalog.py:67`) `def test_limits_are_clamped()`
- `test_md5_filter_url` (function, `cli/tests/test_catalog.py:73`) `def test_md5_filter_url()`
- `test_md5_filter_rejects_bad_value` (function, `cli/tests/test_catalog.py:79`) `def test_md5_filter_rejects_bad_value()`
- `test_fetch_catalog_parses_rows` (function, `cli/tests/test_catalog.py:84`) `def test_fetch_catalog_parses_rows()`
- `test_fetch_catalog_http_error` (function, `cli/tests/test_catalog.py:95`) `def test_fetch_catalog_http_error()`
- `opener` (function, `cli/tests/test_catalog.py:96`) `def opener(request, timeout)`
- `test_fetch_catalog_invalid_json` (function, `cli/tests/test_catalog.py:103`) `def test_fetch_catalog_invalid_json()`
- `test_lookup_md5_uses_filter` (function, `cli/tests/test_catalog.py:108`) `def test_lookup_md5_uses_filter()`
- `test_format_record` (function, `cli/tests/test_catalog.py:115`) `def test_format_record()`
- `test_record_includes_bridge_fields` (function, `cli/tests/test_catalog.py:122`) `def test_record_includes_bridge_fields()`
- `test_locate_archive_ranks_exact_and_flags_private` (function, `cli/tests/test_catalog.py:141`) `def test_locate_archive_ranks_exact_and_flags_private()`
- `test_locate_archive_without_ocaid_skips_network` (function, `cli/tests/test_catalog.py:168`) `def test_locate_archive_without_ocaid_skips_network()`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 0
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 8 (orphans).
- [INFERRED] shares_context community 1 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 8 (orphans).
- [INFERRED] shares_context community 4 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 4 (cli/src/anna_cli: node) and community 8 (orphans).

## Risks

- [taint high] `contracts/lib/forge-std/scripts/vm.py` -> `contracts/lib/forge-std/scripts/vm.py` via `subprocess` (0 hops)
- [taint high] `scripts/mutants.py` -> `scripts/mutants.py` via `subprocess` (0 hops)
- [dataflow UNCHECKED_ALLOC] `scripts/demo_f0.sh:72` `deploy` `data`: Result of allocator stored in `data` is never checked against NULL.
- [dataflow UNCHECKED_ALLOC] `scripts/e2e_bootstrap_index.sh:96` `cleanup` `meta`: Result of allocator stored in `meta` is never checked against NULL.
- [dataflow UNCHECKED_ALLOC] `scripts/e2e_bootstrap_index.sh:152` `cleanup` `cid`: Result of allocator stored in `cid` is never checked against NULL.
- [dataflow UNCHECKED_ALLOC] `scripts/e2e_ipfs_mirror_local.sh:65` `rewrite` `m`: Result of allocator stored in `m` is never checked against NULL.
- [dataflow UNCHECKED_ALLOC] `scripts/e2e_webseed_retry_local.sh:55` `cleanup` `m`: Result of allocator stored in `m` is never checked against NULL.
- [dataflow UNCHECKED_ALLOC] `scripts/e2e_webseed_swap_local.sh:58` `cleanup` `meta`: Result of allocator stored in `meta` is never checked against NULL.
- [dataflow UNCHECKED_ALLOC] `scripts/share_local.sh:273` `write_private_artifacts` `info`: Result of allocator stored in `info` is never checked against NULL.

## Open Questions

- Why do 37 file(s) lack file-level docs (e.g. `cli/src/anna_cli/__init__.py`)? What purpose do they serve?
- Is the dangerous import `subprocess` in `contracts/lib/forge-std/scripts/vm.py` still required, or can it be isolated?
- What would break if the most connected file in orphans changed?
- Should orphans be split, given cohesion 0.00?

## Sources

- `cli/src/anna_cli/__init__.py`
- `cli/tests/test_abi.py`
- `cli/tests/test_bridge.py`
- `cli/tests/test_catalog.py`
- `cli/tests/test_chain.py`
- `cli/tests/test_crypto.py`
- `cli/tests/test_encryption_bdd.py`
- `cli/tests/test_events.py`
- `cli/tests/test_index.py`
- `cli/tests/test_laws.py`
- `cli/tests/test_magnet.py`
- `cli/tests/test_publish_bdd.py`
- `cli/tests/test_vectors.py`
- `contracts/lib/forge-std/scripts/vm.py`
- `deploy/cloudflared_tunnel.sh`
- `deploy/install_cloudflared.sh`
- `deploy/install_kubo.sh`
- `deploy/ipfs_mirror.sh`
- `indexer/test/worker.test.ts`
- `scripts/check_no_rce.py`
- *... and 23 more*
