# orphans

*Community 6 | 22 files | cohesion 0.00*

## Definition

This community groups 22 file(s) rooted at `cli/tests` with dominant language py (cohesion 0.00). Central symbols: `Cheatcode`, `Cheatcodes`, `CheatcodesPrinter`, `CmpCheatcode`, `Enum`, `EnumVariant`, `Error`, `Event`. Core file: `contracts/lib/forge-std/scripts/vm.py` (75 symbols).

## Files

### `cli/tests` (9 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/tests/test_abi.py` | py | testing | 8 | no |
| `cli/tests/test_cli.py` | py | testing | 7 | no |
| `cli/tests/test_crypto.py` | py | testing | 7 | no |
| `cli/tests/test_encryption_bdd.py` | py | testing | 8 | no |
| `cli/tests/test_events.py` | py | testing | 9 | no |
| `cli/tests/test_index.py` | py | testing | 7 | no |
| `cli/tests/test_laws.py` | py | testing | 6 | no |

### `scripts` (5 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `scripts/demo_f0.sh` | sh | utility | 2 | no |
| `scripts/e2e_browser.sh` | sh | utility | 3 | no |
| `scripts/e2e_local.sh` | sh | utility | 3 | no |
| `scripts/interop_crypto.sh` | sh | utility | 0 | no |
| `scripts/mutants.py` | py | utility | 6 | no |

### `deploy` (2 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `deploy/cloudflared_tunnel.sh` | sh | utility | 0 | no |
| `deploy/ipfs_mirror.sh` | sh | utility | 0 | no |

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

### `web/e2e` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/e2e/transfer.spec.ts` | ts | testing | 1 | no |

### `web/src` (1 files)

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `web/src/main.tsx` | tsx | presentation | 0 | no |

*... and 2 more files in this community.*


## Key Symbols

- `test_publish_selector_matches_foundry` (function, `cli/tests/test_abi.py:11`) `def test_publish_selector_matches_foundry()`
- `test_create_collection_selector_matches_foundry` (function, `cli/tests/test_abi.py:22`) `def test_create_collection_selector_matches_foundry()`
- `test_set_role_selector_matches_foundry` (function, `cli/tests/test_abi.py:26`) `def test_set_role_selector_matches_foundry()`
- `test_string_roundtrip` (function, `cli/tests/test_abi.py:32`) `def test_string_roundtrip()`
- `test_encode_abi_mixed_head_and_tail` (function, `cli/tests/test_abi.py:37`) `def test_encode_abi_mixed_head_and_tail()`
- `test_encode_abi_two_strings` (function, `cli/tests/test_abi.py:44`) `def test_encode_abi_two_strings()`
- `test_decode_address_from_topic` (function, `cli/tests/test_abi.py:51`) `def test_decode_address_from_topic()`
- `test_address_masks_to_160_bits` (function, `cli/tests/test_abi.py:56`) `def test_address_masks_to_160_bits()`
- `test_magnet_command` (function, `cli/tests/test_cli.py:6`) `def test_magnet_command(capsys)`
- `test_magnet_json` (function, `cli/tests/test_cli.py:12`) `def test_magnet_json(capsys)`
- `test_invalid_magnet_returns_error` (function, `cli/tests/test_cli.py:19`) `def test_invalid_magnet_returns_error(capsys)`
- `test_publish_dry_run_prints_calldata` (function, `cli/tests/test_cli.py:24`) `def test_publish_dry_run_prints_calldata(capsys)`
- `test_index_without_addresses_fails` (function, `cli/tests/test_cli.py:42`) `def test_index_without_addresses_fails(capsys)`
- `test_keys_encrypt_decrypt_roundtrip` (function, `cli/tests/test_cli.py:47`) `def test_keys_encrypt_decrypt_roundtrip(tmp_path)`
- `test_keys_generate_refuses_overwrite` (function, `cli/tests/test_cli.py:65`) `def test_keys_generate_refuses_overwrite(tmp_path)`
- `identity` (function, `cli/tests/test_crypto.py:18`) `def identity()`
- `test_roundtrip` (function, `cli/tests/test_crypto.py:22`) `def test_roundtrip(identity)`
- `test_multi_recipient` (function, `cli/tests/test_crypto.py:28`) `def test_multi_recipient(identity)`
- `test_wrong_identity_rejected` (function, `cli/tests/test_crypto.py:36`) `def test_wrong_identity_rejected(identity)`
- `test_tampered_payload_rejected` (function, `cli/tests/test_crypto.py:42`) `def test_tampered_payload_rejected(identity)`
- `test_tampered_recipient_list_rejected` (function, `cli/tests/test_crypto.py:51`) `def test_tampered_recipient_list_rejected(identity)`
- `test_requires_recipient` (function, `cli/tests/test_crypto.py:58`) `def test_requires_recipient(identity)`
- `test_recipient_decrypts` (function, `cli/tests/test_encryption_bdd.py:19`) `def test_recipient_decrypts()`
- `test_other_identity_cannot_decrypt` (function, `cli/tests/test_encryption_bdd.py:24`) `def test_other_identity_cannot_decrypt()`
- `ml_kem_identity` (function, `cli/tests/test_encryption_bdd.py:29`) `def ml_kem_identity()`
- `another_identity` (function, `cli/tests/test_encryption_bdd.py:34`) `def another_identity()`
- `encrypt_to_identity` (function, `cli/tests/test_encryption_bdd.py:39`) `def encrypt_to_identity(identity)`
- `encrypt_to_first` (function, `cli/tests/test_encryption_bdd.py:44`) `def encrypt_to_first(identity, other)`
- `decrypts` (function, `cli/tests/test_encryption_bdd.py:49`) `def decrypts(identity, envelope)`
- `cannot_decrypt` (function, `cli/tests/test_encryption_bdd.py:54`) `def cannot_decrypt(other, envelope)`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 0
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 6 (strength 0.5): Inferred shared context (language py) with no import path between community 0 (cli/src/anna_cli) and community 6 (orphans).
- [INFERRED] shares_context community 5 <-> 6 (strength 0.5): Inferred shared context (layer testing) with no import path between community 5 (gateway/test) and community 6 (orphans).

## Risks

- [taint high] `contracts/lib/forge-std/scripts/vm.py` -> `contracts/lib/forge-std/scripts/vm.py` via `subprocess` (0 hops)
- [taint high] `scripts/mutants.py` -> `scripts/mutants.py` via `subprocess` (0 hops)
- [dataflow UNCHECKED_ALLOC] `scripts/demo_f0.sh:72` `deploy` `data`: Result of allocator stored in `data` is never checked against NULL.

## Open Questions

- Why do 22 file(s) lack file-level docs (e.g. `cli/src/anna_cli/__init__.py`)? What purpose do they serve?
- Is the dangerous import `subprocess` in `contracts/lib/forge-std/scripts/vm.py` still required, or can it be isolated?
- What would break if the most connected file in orphans changed?
- Should orphans be split, given cohesion 0.00?

## Sources

- `cli/src/anna_cli/__init__.py`
- `cli/tests/test_abi.py`
- `cli/tests/test_cli.py`
- `cli/tests/test_crypto.py`
- `cli/tests/test_encryption_bdd.py`
- `cli/tests/test_events.py`
- `cli/tests/test_index.py`
- `cli/tests/test_laws.py`
- `cli/tests/test_magnet.py`
- `cli/tests/test_publish_bdd.py`
- `contracts/lib/forge-std/scripts/vm.py`
- `deploy/cloudflared_tunnel.sh`
- `deploy/ipfs_mirror.sh`
- `indexer/test/worker.test.ts`
- `scripts/demo_f0.sh`
- `scripts/e2e_browser.sh`
- `scripts/e2e_local.sh`
- `scripts/interop_crypto.sh`
- `scripts/mutants.py`
- `web/e2e/transfer.spec.ts`
- *... and 2 more*
