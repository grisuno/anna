# Subsystem: tests

## cli/tests/test_aa_torrents.py
- Layer: testing
- Language: py
- Symbols:
  - `write_jsonl` (function, line 51) `def write_jsonl(path)`
  - `write_torrents` (function, line 55) `def write_torrents(path)`
  - `test_parse_record_wrapped_and_raw` (function, line 59) `def test_parse_record_wrapped_and_raw()`
  - `test_load_torrents_keys_by_url_basename` (function, line 66) `def test_load_torrents_keys_by_url_basename(tmp_path)`
  - `test_load_torrents_reads_gzip` (function, line 74) `def test_load_torrents_reads_gzip(tmp_path)`
  - `test_load_torrents_missing_file` (function, line 80) `def test_load_torrents_missing_file(tmp_path)`
  - `test_build_and_lookup` (function, line 85) `def test_build_and_lookup(tmp_path)`
  - `test_build_refuses_existing_without_force` (function, line 100) `def test_build_refuses_existing_without_force(tmp_path)`
  - `test_lookup_without_index` (function, line 110) `def test_lookup_without_index(tmp_path)`
  - `test_lookup_unresolved_torrent_has_no_magnet` (function, line 114) `def test_lookup_unresolved_torrent_has_no_magnet(tmp_path)`
  - `test_sync_torrents` (function, line 124) `def test_sync_torrents(tmp_path)`
  - `test_extract_verified` (function, line 136) `def test_extract_verified(tmp_path)`
  - `test_extract_skips_non_matching_offsets` (function, line 161) `def test_extract_skips_non_matching_offsets(tmp_path)`
  - `test_extract_fails_without_match` (function, line 177) `def test_extract_fails_without_match(tmp_path)`
  - `test_extract_verified_compressed` (function, line 200) `def test_extract_verified_compressed(tmp_path)`
  - `opener` (function, line 127) `def opener(request, timeout)`
- Depends on: `cli/src/anna_cli/aa_torrents.py`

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

## cli/tests/test_ann1.py
- Layer: testing
- Language: py
- Symbols:
  - `_aesgcm` (function, line 22) `def _aesgcm()`
  - `encrypt_bytes` (function, line 28) `def encrypt_bytes(data, master, label, base)`
  - `test_decrypts_the_node_vector` (function, line 37) `def test_decrypts_the_node_vector()`
  - `test_roundtrips_multi_chunk` (function, line 41) `def test_roundtrips_multi_chunk()`
  - `test_rejects_a_wrong_key` (function, line 47) `def test_rejects_a_wrong_key()`
  - `test_rejects_a_bad_header` (function, line 52) `def test_rejects_a_bad_header()`
  - `_build_share` (function, line 57) `def _build_share(root)`
  - `test_decrypt_share_rebuilds_the_tree` (function, line 69) `def test_decrypt_share_rebuilds_the_tree(tmp_path)`
  - `test_decrypt_share_keeps_blobs_when_asked` (function, line 79) `def test_decrypt_share_keeps_blobs_when_asked(tmp_path)`
  - `test_decrypt_share_rejects_a_wrong_key` (function, line 86) `def test_decrypt_share_rejects_a_wrong_key(tmp_path)`
  - `test_cli_decrypt_cap` (function, line 92) `def test_cli_decrypt_cap(tmp_path, capsys)`
  - `test_truncated_envelope_leaves_no_partial_file` (function, line 100) `def test_truncated_envelope_leaves_no_partial_file(tmp_path)`
  - `test_exact_chunk_boundary_and_empty_file` (function, line 111) `def test_exact_chunk_boundary_and_empty_file(tmp_path)`
  - `test_decrypt_share_rejects_an_ambiguous_blob` (function, line 121) `def test_decrypt_share_rejects_an_ambiguous_blob(tmp_path)`
- Depends on: `cli/src/anna_cli/ann1.py`

## cli/tests/test_bencode.py
- Layer: testing
- Language: py
- Symbols:
  - `test_known_vectors` (function, line 8) `def test_known_vectors()`
  - `test_roundtrip` (function, line 17) `def test_roundtrip()`
  - `test_rejects_unsupported_types` (function, line 23) `def test_rejects_unsupported_types()`
  - `test_decode_reports_truncated_input` (function, line 29) `def test_decode_reports_truncated_input()`
  - `test_decode_rejects_malformed_input` (function, line 34) `def test_decode_rejects_malformed_input()`
  - `_random_value` (function, line 42) `def _random_value(rng, depth)`
  - `test_roundtrip_deterministic_fuzz` (function, line 59) `def test_roundtrip_deterministic_fuzz()`
  - `test_decode_only_raises_bencode_error_on_garbage` (function, line 66) `def test_decode_only_raises_bencode_error_on_garbage()`
- Depends on: `cli/src/anna_cli/bencode.py`

## cli/tests/test_bridge.py
- Layer: testing
- Language: py
- Symbols:
  - `test_normalize_md5` (function, line 8) `def test_normalize_md5()`
  - `test_with_md5_appends_fragment` (function, line 14) `def test_with_md5_appends_fragment()`
  - `test_with_md5_keeps_other_fragment_params` (function, line 18) `def test_with_md5_keeps_other_fragment_params()`
  - `test_with_md5_replaces_existing_value` (function, line 22) `def test_with_md5_replaces_existing_value()`
  - `test_with_md5_rejects_empty_cid` (function, line 27) `def test_with_md5_rejects_empty_cid()`
  - `test_md5_from_metadata_cid` (function, line 32) `def test_md5_from_metadata_cid()`

## cli/tests/test_catalog.py
- Layer: testing
- Language: py
- Symbols:
  - `fake_opener` (function, line 43) `def fake_opener(payload, captured)`
  - `test_catalog_url_search_encodes_query` (function, line 54) `def test_catalog_url_search_encodes_query()`
  - `test_catalog_url_uses_rows_without_query` (function, line 63) `def test_catalog_url_uses_rows_without_query()`
  - `test_limits_are_clamped` (function, line 67) `def test_limits_are_clamped()`
  - `test_md5_filter_url` (function, line 73) `def test_md5_filter_url()`
  - `test_md5_filter_rejects_bad_value` (function, line 79) `def test_md5_filter_rejects_bad_value()`
  - `test_fetch_catalog_parses_rows` (function, line 84) `def test_fetch_catalog_parses_rows()`
  - `test_fetch_catalog_http_error` (function, line 95) `def test_fetch_catalog_http_error()`
  - `test_fetch_catalog_invalid_json` (function, line 103) `def test_fetch_catalog_invalid_json()`
  - `test_lookup_md5_uses_filter` (function, line 108) `def test_lookup_md5_uses_filter()`
  - `test_format_record` (function, line 115) `def test_format_record()`
  - `test_record_includes_bridge_fields` (function, line 122) `def test_record_includes_bridge_fields()`
  - `test_locate_archive_ranks_exact_and_flags_private` (function, line 141) `def test_locate_archive_ranks_exact_and_flags_private()`
  - `test_locate_archive_without_ocaid_skips_network` (function, line 168) `def test_locate_archive_without_ocaid_skips_network()`
  - `opener` (function, line 46) `def opener(request, timeout)`
  - `opener` (function, line 96) `def opener(request, timeout)`
  - `opener` (function, line 169) `def opener(request, timeout)`

## cli/tests/test_chain.py
- Layer: testing
- Language: py
- Symbols:
  - `ReceiptRpc` (class, line 16) `class ReceiptRpc`
  - `RevertedRpc` (class, line 28) `class RevertedRpc`
  - `TxRpc` (class, line 33) `class TxRpc`
  - `BroadcastRpc` (class, line 49) `class BroadcastRpc`
  - `test_wait_receipt_with_confirmations` (function, line 59) `def test_wait_receipt_with_confirmations()`
  - `test_wait_receipt_reverted` (function, line 64) `def test_wait_receipt_reverted()`
  - `test_build_transaction_eip1559` (function, line 69) `def test_build_transaction_eip1559()`
  - `test_build_transaction_legacy` (function, line 78) `def test_build_transaction_legacy()`
  - `test_sign_transaction_binds_chain_id` (function, line 84) `def test_sign_transaction_binds_chain_id()`
  - `test_broadcast_raw_without_confirm` (function, line 101) `def test_broadcast_raw_without_confirm()`
  - `FinalizedRpc` (class, line 107) `class FinalizedRpc`
  - `test_wait_receipt_waits_for_finalized` (function, line 119) `def test_wait_receipt_waits_for_finalized()`
  - `__init__` (method, line 17) `def __init__(self, head)`
  - `call` (method, line 20) `def call(self, method, params)`
  - `block_number` (method, line 24) `def block_number(self)`
  - `call` (method, line 29) `def call(self, method, params)`
  - `__init__` (method, line 34) `def __init__(self, base_fee)`
  - `call` (method, line 37) `def call(self, method, params)`
  - `chain_id` (method, line 45) `def chain_id(self)`
  - `__init__` (method, line 50) `def __init__(self)`
  - `call` (method, line 53) `def call(self, method, params)`
  - `__init__` (method, line 108) `def __init__(self, finalized_block)`
  - `call` (method, line 111) `def call(self, method, params)`

## cli/tests/test_cli.py
- Layer: testing
- Language: py
- Symbols:
  - `test_magnet_command` (function, line 9) `def test_magnet_command(capsys)`
  - `test_magnet_json` (function, line 15) `def test_magnet_json(capsys)`
  - `test_invalid_magnet_returns_error` (function, line 22) `def test_invalid_magnet_returns_error(capsys)`
  - `test_publish_dry_run_prints_calldata` (function, line 27) `def test_publish_dry_run_prints_calldata(capsys)`
  - `test_index_without_addresses_fails` (function, line 45) `def test_index_without_addresses_fails(capsys)`
  - `test_keys_encrypt_decrypt_roundtrip` (function, line 50) `def test_keys_encrypt_decrypt_roundtrip(tmp_path)`
  - `test_keys_generate_refuses_overwrite` (function, line 68) `def test_keys_generate_refuses_overwrite(tmp_path)`
  - `test_torrent_create_writes_outputs` (function, line 74) `def test_torrent_create_writes_outputs(tmp_path, capsys)`
  - `test_torrent_create_warns_on_local_tracker` (function, line 102) `def test_torrent_create_warns_on_local_tracker(tmp_path, capsys)`
  - `test_publish_update_dry_run_uses_update_metadata` (function, line 121) `def test_publish_update_dry_run_uses_update_metadata(capsys)`
  - `test_catalog_search_prints_records` (function, line 135) `def test_catalog_search_prints_records(capsys, monkeypatch)`
  - `test_publish_dry_run_embeds_md5` (function, line 165) `def test_publish_dry_run_embeds_md5(capsys)`
  - `test_catalog_torrents_sync` (function, line 196) `def test_catalog_torrents_sync(capsys, monkeypatch, tmp_path)`
  - `test_version_flag` (function, line 221) `def test_version_flag(capsys)`
  - `test_index_checkpoint_resumes` (function, line 228) `def test_index_checkpoint_resumes(monkeypatch, tmp_path, capsys)`
  - `test_exit_codes` (function, line 263) `def test_exit_codes(monkeypatch)`
  - `test_broadcast_cli` (function, line 283) `def test_broadcast_cli(monkeypatch, capsys)`
  - `test_publish_sign_only` (function, line 302) `def test_publish_sign_only(monkeypatch, capsys)`
  - `FakeRpc` (class, line 234) `class FakeRpc`
  - `FakeRpc` (class, line 288) `class FakeRpc`
  - `FakeRpc` (class, line 307) `class FakeRpc`
  - `__init__` (method, line 235) `def __init__(self, url)`
  - `block_number` (method, line 238) `def block_number(self)`
  - `get_logs` (method, line 241) `def get_logs(self, address, topics, start, end)`
  - `chain_id` (method, line 245) `def chain_id(self)`
  - `handler` (function, line 276) `def handler(args, error)`
  - `__init__` (method, line 289) `def __init__(self, url)`
  - `call` (method, line 292) `def call(self, method, params)`
  - `__init__` (method, line 308) `def __init__(self, url)`
  - `call` (method, line 311) `def call(self, method, params)`
  - `chain_id` (method, line 321) `def chain_id(self)`
- Depends on: `cli/src/anna_cli/rpc.py`

## cli/tests/test_completions.py
- Layer: testing
- Language: py
- Symbols:
  - `test_bash_completion_covers_commands_and_flags` (function, line 5) `def test_bash_completion_covers_commands_and_flags()`
  - `test_zsh_completion_covers_commands` (function, line 16) `def test_zsh_completion_covers_commands()`
  - `test_completions_command_parses` (function, line 24) `def test_completions_command_parses()`
- Depends on: `cli/src/anna_cli/completions.py`

## cli/tests/test_config.py
- Layer: testing
- Language: py
- Symbols:
  - `write` (function, line 8) `def write(tmp_path, text)`
  - `test_missing_config` (function, line 14) `def test_missing_config(tmp_path, monkeypatch)`
  - `test_xdg_path` (function, line 20) `def test_xdg_path(tmp_path, monkeypatch)`
  - `test_parse_table` (function, line 26) `def test_parse_table(tmp_path)`
  - `test_top_level_keys` (function, line 38) `def test_top_level_keys(tmp_path)`
  - `test_invalid_toml` (function, line 42) `def test_invalid_toml(tmp_path)`
  - `test_cli_defaults_from_config` (function, line 47) `def test_cli_defaults_from_config(tmp_path, monkeypatch)`
  - `test_env_wins_over_config` (function, line 63) `def test_env_wins_over_config(tmp_path, monkeypatch)`
  - `test_cache_dir_from_config` (function, line 70) `def test_cache_dir_from_config(tmp_path, monkeypatch)`
- Depends on: `cli/src/anna_cli/aa_torrents.py`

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
  - `test_envelope_is_self_describing` (function, line 63) `def test_envelope_is_self_describing(identity)`
  - `test_rejects_unknown_kem_or_suite` (function, line 69) `def test_rejects_unknown_kem_or_suite(identity)`
  - `test_old_envelopes_without_kem_fields_still_decrypt` (function, line 80) `def test_old_envelopes_without_kem_fields_still_decrypt(identity)`
  - `_drop_recipients` (function, line 90) `def _drop_recipients(envelope)`
  - `_empty_recipients` (function, line 94) `def _empty_recipients(envelope)`
  - `_null_payload` (function, line 98) `def _null_payload(envelope)`
  - `_payload_without_data` (function, line 102) `def _payload_without_data(envelope)`
  - `_recipient_without_kem_ct` (function, line 106) `def _recipient_without_kem_ct(envelope)`
  - `_bad_version` (function, line 110) `def _bad_version(envelope)`
  - `_bad_alg` (function, line 114) `def _bad_alg(envelope)`
  - `test_malformed_envelopes_fail_cleanly` (function, line 130) `def test_malformed_envelopes_fail_cleanly(identity, mutate)`
  - `test_non_object_envelope_rejected` (function, line 139) `def test_non_object_envelope_rejected(identity)`
  - `test_flipping_any_sealed_byte_is_rejected` (function, line 145) `def test_flipping_any_sealed_byte_is_rejected(identity, target)`
  - `test_container_roundtrip_and_legacy_fallback` (function, line 173) `def test_container_roundtrip_and_legacy_fallback(identity)`
  - `test_container_rejects_bad_header` (function, line 185) `def test_container_rejects_bad_header(identity)`

## cli/tests/test_doctor.py
- Layer: testing
- Language: py
- Symbols:
  - `test_python_check` (function, line 13) `def test_python_check()`
  - `test_secret_permissions` (function, line 17) `def test_secret_permissions(tmp_path)`
  - `test_cache_check` (function, line 27) `def test_cache_check(tmp_path, monkeypatch)`
  - `test_rpc_check` (function, line 39) `def test_rpc_check()`
  - `test_run_checks_with_rpc` (function, line 52) `def test_run_checks_with_rpc(tmp_path, monkeypatch)`
  - `Good` (class, line 40) `class Good`
  - `Bad` (class, line 44) `class Bad`
  - `block_number` (method, line 41) `def block_number(self)`
  - `block_number` (method, line 45) `def block_number(self)`
- Depends on: `cli/src/anna_cli/doctor.py`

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
  - `test_dedupe_events_by_tx_and_log_index` (function, line 124) `def test_dedupe_events_by_tx_and_log_index()`

## cli/tests/test_ipfs.py
- Layer: testing
- Language: py
- Symbols:
  - `_Handler` (class, line 10) `class _Handler(BaseHTTPRequestHandler)`
  - `ipfs_server` (function, line 39) `def ipfs_server()`
  - `api` (function, line 53) `def api(server)`
  - `test_expected_raw_cid_v1_structure` (function, line 57) `def test_expected_raw_cid_v1_structure()`
  - `test_add_file_verifies_cid` (function, line 69) `def test_add_file_verifies_cid(tmp_path, ipfs_server)`
  - `test_add_file_rejects_wrong_cid` (function, line 78) `def test_add_file_rejects_wrong_cid(tmp_path, ipfs_server)`
  - `test_add_file_can_skip_verification` (function, line 85) `def test_add_file_can_skip_verification(tmp_path, ipfs_server)`
  - `test_cat_from_apis_falls_back` (function, line 91) `def test_cat_from_apis_falls_back(ipfs_server)`
  - `test_cat_from_apis_reports_failures` (function, line 97) `def test_cat_from_apis_reports_failures(ipfs_server)`
  - `test_add_to_apis_requires_agreement` (function, line 102) `def test_add_to_apis_requires_agreement(tmp_path, ipfs_server)`
  - `test_add_to_apis_rejects_disagreement` (function, line 112) `def test_add_to_apis_rejects_disagreement(tmp_path, ipfs_server)`
  - `test_add_to_apis_rejects_wrong_cid` (function, line 124) `def test_add_to_apis_rejects_wrong_cid(tmp_path, ipfs_server)`
  - `do_POST` (method, line 11) `def do_POST(self)`
  - `log_message` (method, line 34) `def log_message(self)`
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

## cli/tests/test_node.py
- Layer: testing
- Language: py
- Symbols:
  - `universe` (function, line 29) `def universe(count)`
  - `test_parse_size` (function, line 44) `def test_parse_size()`
  - `test_format_size` (function, line 55) `def test_format_size()`
  - `test_init_and_load_identity` (function, line 60) `def test_init_and_load_identity(tmp_path)`
  - `test_load_identity_missing` (function, line 71) `def test_load_identity_missing(tmp_path)`
  - `test_load_nodes` (function, line 76) `def test_load_nodes(tmp_path)`
  - `test_rank_nodes_is_deterministic_and_distinct` (function, line 92) `def test_rank_nodes_is_deterministic_and_distinct()`
  - `test_weight_influences_top_choice` (function, line 100) `def test_weight_influences_top_choice()`
  - `test_plan_assigns_replicas` (function, line 107) `def test_plan_assigns_replicas()`
  - `test_plan_replication_clamped_to_nodes` (function, line 113) `def test_plan_replication_clamped_to_nodes()`
  - `test_fill_respects_quota_and_rarity` (function, line 118) `def test_fill_respects_quota_and_rarity()`
  - `test_fill_skips_items_that_do_not_fit` (function, line 127) `def test_fill_skips_items_that_do_not_fit()`
  - `test_manifest_roundtrip` (function, line 134) `def test_manifest_roundtrip(tmp_path)`
  - `test_cli_init_assign_status` (function, line 153) `def test_cli_init_assign_status(tmp_path, capsys)`
  - `test_node_server_serves_manifest_and_ranges` (function, line 179) `def test_node_server_serves_manifest_and_ranges(tmp_path)`
- Depends on: `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/node.py`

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

## cli/tests/test_seed.py
- Layer: testing
- Language: py
- Symbols:
  - `fake_lt` (function, line 7) `def fake_lt()`
  - `test_seed_persistent_writes_resume` (function, line 50) `def test_seed_persistent_writes_resume(tmp_path, monkeypatch)`
  - `test_seed_persistent_reloads_resume` (function, line 61) `def test_seed_persistent_reloads_resume(tmp_path, monkeypatch)`
  - `SaveAlert` (class, line 11) `class SaveAlert`
  - `Session` (class, line 22) `class Session`
  - `__init__` (method, line 12) `def __init__(self, params)`
  - `__init__` (method, line 23) `def __init__(self, settings)`
  - `add_torrent` (method, line 29) `def add_torrent(self, params)`
  - `pop_alerts` (method, line 39) `def pop_alerts(self)`
  - `pause` (method, line 43) `def pause(self)`
  - `Handle` (class, line 33) `class Handle`
  - `save_resume_data` (method, line 34) `def save_resume_data(self)`
- Depends on: `cli/src/anna_cli/seed.py`

## cli/tests/test_torrent.py
- Layer: testing
- Language: py
- Symbols:
  - `test_single_file_torrent` (function, line 18) `def test_single_file_torrent(tmp_path)`
  - `encode_info` (function, line 38) `def encode_info(info)`
  - `test_folder_torrent_sorts_and_spans_files` (function, line 44) `def test_folder_torrent_sorts_and_spans_files(tmp_path)`
  - `test_magnet_roundtrips_through_registry_parser` (function, line 59) `def test_magnet_roundtrips_through_registry_parser(tmp_path)`
  - `test_webseeds_land_in_metainfo_and_magnet` (function, line 68) `def test_webseeds_land_in_metainfo_and_magnet(tmp_path)`
  - `test_deterministic_for_same_content` (function, line 78) `def test_deterministic_for_same_content(tmp_path)`
  - `test_private_flag` (function, line 87) `def test_private_flag(tmp_path)`
  - `test_rejects_invalid_inputs` (function, line 94) `def test_rejects_invalid_inputs(tmp_path)`
  - `test_symlinks_are_not_shared` (function, line 108) `def test_symlinks_are_not_shared(tmp_path)`
  - `test_choose_piece_length_scales` (function, line 123) `def test_choose_piece_length_scales()`
  - `test_build_magnet_validates_hash` (function, line 131) `def test_build_magnet_validates_hash()`
  - `test_is_local_url` (function, line 138) `def test_is_local_url()`
  - `test_v1_infohash_matches_create_torrent_oracle` (function, line 157) `def test_v1_infohash_matches_create_torrent_oracle(tmp_path)`
- Depends on: `cli/src/anna_cli/bencode.py`

## cli/tests/test_transport.py
- Layer: testing
- Language: py
- Symbols:
  - `FakeSam` (class, line 9) `class FakeSam(ThreadingTCPServer)`
  - `Handler` (class, line 31) `class Handler(StreamRequestHandler)`
  - `test_sam_transport_dials_through_bridge` (function, line 60) `def test_sam_transport_dials_through_bridge()`
  - `test_sam_transport_reports_rejection` (function, line 75) `def test_sam_transport_reports_rejection()`
  - `__init__` (method, line 12) `def __init__(self)`
  - `port` (method, line 19) `def port(self)`
  - `__enter__` (method, line 22) `def __enter__(self)`
  - `__exit__` (method, line 26) `def __exit__(self)`
  - `handle` (method, line 32) `def handle(self)`
- Depends on: `cli/src/anna_cli/transport.py`

## cli/tests/test_vectors.py
- Layer: testing
- Language: py
- Symbols:
  - `load` (function, line 13) `def load(name)`
  - `test_hkdf_sha256_rfc5869` (function, line 17) `def test_hkdf_sha256_rfc5869()`
  - `test_aes_256_gcm_nist` (function, line 28) `def test_aes_256_gcm_nist()`
  - `test_mlkem768_cctv` (function, line 39) `def test_mlkem768_cctv()`
