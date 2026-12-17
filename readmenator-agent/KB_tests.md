# Subsystem: tests

## cli/tests/test_abi.py
- Layer: testing
- Language: py
- Symbols:
  - `test_publish_selector_matches_foundry` (function, line 11) `def test_publish_selector_matches_foundry()`
  - `test_create_collection_selector_matches_foundry` (function, line 22) `def test_create_collection_selector_matches_foundry()`
  - `test_set_role_selector_matches_foundry` (function, line 26) `def test_set_role_selector_matches_foundry()`
  - `test_string_roundtrip` (function, line 32) `def test_string_roundtrip()`
  - `test_encode_abi_mixed_head_and_tail` (function, line 37) `def test_encode_abi_mixed_head_and_tail()`
  - `test_encode_abi_two_strings` (function, line 44) `def test_encode_abi_two_strings()`
  - `test_decode_address_from_topic` (function, line 51) `def test_decode_address_from_topic()`
  - `test_address_masks_to_160_bits` (function, line 56) `def test_address_masks_to_160_bits()`

## cli/tests/test_bencode.py
- Layer: testing
- Language: py
- Symbols:
  - `test_known_vectors` (function, line 6) `def test_known_vectors()`
  - `test_roundtrip` (function, line 15) `def test_roundtrip()`
  - `test_rejects_unsupported_types` (function, line 21) `def test_rejects_unsupported_types()`
  - `test_decode_reports_truncated_input` (function, line 27) `def test_decode_reports_truncated_input()`
  - `test_decode_rejects_malformed_input` (function, line 32) `def test_decode_rejects_malformed_input()`
- Depends on: `cli/src/anna_cli/bencode.py`

## cli/tests/test_cli.py
- Layer: testing
- Language: py
- Symbols:
  - `test_magnet_command` (function, line 8) `def test_magnet_command(capsys)`
  - `test_magnet_json` (function, line 14) `def test_magnet_json(capsys)`
  - `test_invalid_magnet_returns_error` (function, line 21) `def test_invalid_magnet_returns_error(capsys)`
  - `test_publish_dry_run_prints_calldata` (function, line 26) `def test_publish_dry_run_prints_calldata(capsys)`
  - `test_index_without_addresses_fails` (function, line 44) `def test_index_without_addresses_fails(capsys)`
  - `test_keys_encrypt_decrypt_roundtrip` (function, line 49) `def test_keys_encrypt_decrypt_roundtrip(tmp_path)`
  - `test_keys_generate_refuses_overwrite` (function, line 67) `def test_keys_generate_refuses_overwrite(tmp_path)`
  - `test_torrent_create_writes_outputs` (function, line 73) `def test_torrent_create_writes_outputs(tmp_path, capsys)`

## cli/tests/test_crypto.py
- Layer: testing
- Language: py
- Symbols:
  - `identity` (function, line 18) `def identity()`
  - `test_roundtrip` (function, line 22) `def test_roundtrip(identity)`
  - `test_multi_recipient` (function, line 28) `def test_multi_recipient(identity)`
  - `test_wrong_identity_rejected` (function, line 36) `def test_wrong_identity_rejected(identity)`
  - `test_tampered_payload_rejected` (function, line 42) `def test_tampered_payload_rejected(identity)`
  - `test_tampered_recipient_list_rejected` (function, line 51) `def test_tampered_recipient_list_rejected(identity)`
  - `test_requires_recipient` (function, line 58) `def test_requires_recipient(identity)`

## cli/tests/test_encryption_bdd.py
- Layer: testing
- Language: py
- Symbols:
  - `test_recipient_decrypts` (function, line 19) `def test_recipient_decrypts()`
  - `test_other_identity_cannot_decrypt` (function, line 24) `def test_other_identity_cannot_decrypt()`
  - `ml_kem_identity` (function, line 29) `def ml_kem_identity()`
  - `another_identity` (function, line 34) `def another_identity()`
  - `encrypt_to_identity` (function, line 39) `def encrypt_to_identity(identity)`
  - `encrypt_to_first` (function, line 44) `def encrypt_to_first(identity, other)`
  - `decrypts` (function, line 49) `def decrypts(identity, envelope)`
  - `cannot_decrypt` (function, line 54) `def cannot_decrypt(other, envelope)`

## cli/tests/test_events.py
- Layer: testing
- Language: py
- Symbols:
  - `topic` (function, line 15) `def topic(raw)`
  - `address_topic` (function, line 19) `def address_topic(address)`
  - `log` (function, line 23) `def log(topics, data, block, index)`
  - `test_decode_published` (function, line 33) `def test_decode_published()`
  - `test_decode_metadata_updated` (function, line 57) `def test_decode_metadata_updated()`
  - `test_decode_withdrawn` (function, line 69) `def test_decode_withdrawn()`
  - `test_decode_collection_created` (function, line 78) `def test_decode_collection_created()`
  - `test_decode_member_changed` (function, line 97) `def test_decode_member_changed()`
  - `test_unknown_topic_returns_none` (function, line 115) `def test_unknown_topic_returns_none()`

## cli/tests/test_index.py
- Layer: testing
- Language: py
- Symbols:
  - `base` (function, line 9) `def base(kind, event)`
  - `events` (function, line 15) `def events()`
  - `test_merge_dedupes_and_folds_updates` (function, line 82) `def test_merge_dedupes_and_folds_updates()`
  - `test_restore_clears_withdrawn` (function, line 95) `def test_restore_clears_withdrawn()`
  - `test_member_roles_and_export` (function, line 100) `def test_member_roles_and_export()`
  - `test_reputation_counts` (function, line 110) `def test_reputation_counts()`
  - `test_archive_flag` (function, line 116) `def test_archive_flag()`

## cli/tests/test_ipfs.py
- Layer: testing
- Language: py
- Symbols:
  - `_Handler` (class, line 10) `class _Handler(BaseHTTPRequestHandler)`
  - `ipfs_server` (function, line 27) `def ipfs_server()`
  - `test_add_file_returns_cid` (function, line 38) `def test_add_file_returns_cid(tmp_path, ipfs_server)`
  - `do_POST` (method, line 11) `def do_POST(self)`
  - `log_message` (method, line 22) `def log_message(self)`
- Depends on: `cli/src/anna_cli/ipfs.py`

## cli/tests/test_keccak.py
- Layer: testing
- Language: py
- Symbols:
  - `test_known_vectors` (function, line 13) `def test_known_vectors()`
  - `test_event_topic_matches_foundry` (function, line 18) `def test_event_topic_matches_foundry()`
  - `test_always_32_bytes` (function, line 23) `def test_always_32_bytes()`
- Depends on: `cli/src/anna_cli/keccak.py`

## cli/tests/test_laws.py
- Layer: testing
- Language: py
- Symbols:
  - `role_name` (function, line 4) `def role_name(role)`
  - `clamp` (function, line 14) `def clamp(value, low, high)`
  - `test_role_name_none` (function, line 23) `def test_role_name_none()`
  - `test_role_name_owner` (function, line 28) `def test_role_name_owner()`
  - `test_clamp_inside` (function, line 33) `def test_clamp_inside()`
  - `test_clamp_below` (function, line 38) `def test_clamp_below()`

## cli/tests/test_magnet.py
- Layer: testing
- Language: py
- Symbols:
  - `test_parse_v2_magnet` (function, line 10) `def test_parse_v2_magnet()`
  - `test_parse_v1_hex_magnet_left_pads` (function, line 21) `def test_parse_v1_hex_magnet_left_pads()`
  - `test_parse_v1_base32_magnet` (function, line 27) `def test_parse_v1_base32_magnet()`
  - `test_v2_wins_when_both_present` (function, line 33) `def test_v2_wins_when_both_present()`
  - `test_multiple_trackers_and_webseeds` (function, line 40) `def test_multiple_trackers_and_webseeds()`
  - `test_invalid_magnets` (function, line 63) `def test_invalid_magnets(uri)`

## cli/tests/test_publish_bdd.py
- Layer: testing
- Language: py
- Symbols:
  - `context` (function, line 10) `def context()`
  - `test_publish_dry_run` (function, line 18) `def test_publish_dry_run()`
  - `test_publish_invalid_magnet` (function, line 23) `def test_publish_invalid_magnet()`
  - `run_publish_dry_run` (function, line 28) `def run_publish_dry_run(context, capsys)`
  - `run_publish_invalid` (function, line 46) `def run_publish_invalid(context, capsys)`
  - `exits_successfully` (function, line 56) `def exits_successfully(context)`
  - `output_has_selector` (function, line 61) `def output_has_selector(context)`
  - `exits_with_error` (function, line 66) `def exits_with_error(context)`
  - `error_mentions_magnet` (function, line 71) `def error_mentions_magnet(context)`

## cli/tests/test_torrent.py
- Layer: testing
- Language: py
- Symbols:
  - `test_single_file_torrent` (function, line 12) `def test_single_file_torrent(tmp_path)`
  - `encode_info` (function, line 32) `def encode_info(info)`
  - `test_folder_torrent_sorts_and_spans_files` (function, line 38) `def test_folder_torrent_sorts_and_spans_files(tmp_path)`
  - `test_magnet_roundtrips_through_registry_parser` (function, line 53) `def test_magnet_roundtrips_through_registry_parser(tmp_path)`
  - `test_deterministic_for_same_content` (function, line 62) `def test_deterministic_for_same_content(tmp_path)`
  - `test_private_flag` (function, line 71) `def test_private_flag(tmp_path)`
  - `test_rejects_invalid_inputs` (function, line 78) `def test_rejects_invalid_inputs(tmp_path)`
  - `test_symlinks_are_not_shared` (function, line 92) `def test_symlinks_are_not_shared(tmp_path)`
  - `test_choose_piece_length_scales` (function, line 107) `def test_choose_piece_length_scales()`
  - `test_build_magnet_validates_hash` (function, line 115) `def test_build_magnet_validates_hash()`
- Depends on: `cli/src/anna_cli/bencode.py`
