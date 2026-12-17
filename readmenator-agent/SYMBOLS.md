# Symbols

| Symbol | Kind | File:Line | Signature |
|--------|------|-----------|-----------|
| `as_word` | function | `cli/src/anna_cli/abi.py:12` | `def as_word(value)` |
| `decode_address` | function | `cli/src/anna_cli/abi.py:70` | `def decode_address(topic)` |
| `decode_string` | function | `cli/src/anna_cli/abi.py:65` | `def decode_string(data, offset)` |
| `encode_abi` | function | `cli/src/anna_cli/abi.py:33` | `def encode_abi(types, values)` |
| `encode_call` | function | `cli/src/anna_cli/abi.py:53` | `def encode_call(signature)` |
| `encode_string` | function | `cli/src/anna_cli/abi.py:27` | `def encode_string(value)` |
| `read_word` | function | `cli/src/anna_cli/abi.py:61` | `def read_word(data, index)` |
| `word` | function | `cli/src/anna_cli/abi.py:8` | `def word(value)` |
| `BencodeError` | class | `cli/src/anna_cli/bencode.py:4` | `class BencodeError(ValueError)` |
| `_decode` | function | `cli/src/anna_cli/bencode.py:37` | `def _decode(data, offset)` |
| `decode` | function | `cli/src/anna_cli/bencode.py:30` | `def decode(data)` |
| `encode` | function | `cli/src/anna_cli/bencode.py:8` | `def encode(value)` |
| `ChainError` | class | `cli/src/anna_cli/chain.py:12` | `class ChainError(RuntimeError)` |
| `_send` | function | `cli/src/anna_cli/chain.py:41` | `def _send(rpc, private_key, to, data, value, confirm)` |
| `address_of` | function | `cli/src/anna_cli/chain.py:23` | `def address_of(private_key)` |
| `call_uint` | function | `cli/src/anna_cli/chain.py:90` | `def call_uint(rpc, to, signature)` |
| `load_key` | function | `cli/src/anna_cli/chain.py:16` | `def load_key(env)` |
| `send_call` | function | `cli/src/anna_cli/chain.py:74` | `def send_call(rpc, private_key, to, signature)` |
| `send_value` | function | `cli/src/anna_cli/chain.py:86` | `def send_value(rpc, private_key, to, amount_wei, confirm)` |
| `wait_receipt` | function | `cli/src/anna_cli/chain.py:29` | `def wait_receipt(rpc, tx_hash, timeout)` |
| `CryptoUnavailable` | class | `cli/src/anna_cli/crypto.py:12` | `class CryptoUnavailable(RuntimeError)` |
| `_aad` | function | `cli/src/anna_cli/crypto.py:61` | `def _aad(alg, recipients)` |
| `_derive` | function | `cli/src/anna_cli/crypto.py:54` | `def _derive(shared_secret, kem_ciphertext)` |
| `_require` | function | `cli/src/anna_cli/crypto.py:16` | `def _require()` |
| `b64d` | function | `cli/src/anna_cli/crypto.py:31` | `def b64d(text)` |
| `b64e` | function | `cli/src/anna_cli/crypto.py:27` | `def b64e(raw)` |
| `decrypt` | function | `cli/src/anna_cli/crypto.py:89` | `def decrypt(envelope, secret_key)` |
| `encrypt` | function | `cli/src/anna_cli/crypto.py:67` | `def encrypt(plaintext, public_keys)` |
| `generate_identity` | function | `cli/src/anna_cli/crypto.py:35` | `def generate_identity()` |
| `public_key_of` | function | `cli/src/anna_cli/crypto.py:46` | `def public_key_of(identity)` |
| `secret_key_of` | function | `cli/src/anna_cli/crypto.py:50` | `def secret_key_of(identity)` |
| `_base` | function | `cli/src/anna_cli/events.py:48` | `def _base(log, kind, name)` |
| `_data` | function | `cli/src/anna_cli/events.py:31` | `def _data(log)` |
| `_hex` | function | `cli/src/anna_cli/events.py:36` | `def _hex(raw)` |
| `_int` | function | `cli/src/anna_cli/events.py:40` | `def _int(value)` |
| `_topics` | function | `cli/src/anna_cli/events.py:27` | `def _topics(log)` |
| `decode_collections_log` | function | `cli/src/anna_cli/events.py:92` | `def decode_collections_log(log)` |
| `decode_log` | function | `cli/src/anna_cli/events.py:128` | `def decode_log(log)` |
| `decode_registry_log` | function | `cli/src/anna_cli/events.py:58` | `def decode_registry_log(log)` |
| `Index` | class | `cli/src/anna_cli/index.py:10` | `class Index` |
| `apply_event` | function | `cli/src/anna_cli/index.py:22` | `def apply_event(index, event)` |
| `bucket` | function | `cli/src/anna_cli/index.py:112` | `def bucket(address)` |
| `merge_events` | function | `cli/src/anna_cli/index.py:101` | `def merge_events(events)` |
| `reputation` | function | `cli/src/anna_cli/index.py:109` | `def reputation(index)` |
| `to_json` | function | `cli/src/anna_cli/index.py:125` | `def to_json(index)` |
| `IpfsError` | class | `cli/src/anna_cli/ipfs.py:9` | `class IpfsError(RuntimeError)` |
| `add_file` | function | `cli/src/anna_cli/ipfs.py:13` | `def add_file(api, path, timeout, pin)` |
| `_permute` | function | `cli/src/anna_cli/keccak.py:47` | `def _permute(state)` |
| `_rotl` | function | `cli/src/anna_cli/keccak.py:41` | `def _rotl(value, shift)` |
| `keccak256` | function | `cli/src/anna_cli/keccak.py:67` | `def keccak256(data)` |
| `Magnet` | class | `cli/src/anna_cli/magnet.py:13` | `class Magnet` |
| `MagnetError` | class | `cli/src/anna_cli/magnet.py:8` | `class MagnetError(ValueError)` |
| `_parse_xt` | function | `cli/src/anna_cli/magnet.py:26` | `def _parse_xt(value)` |
| `infohash_hex` | method | `cli/src/anna_cli/magnet.py:22` | `def infohash_hex(self)` |
| `parse_magnet` | function | `cli/src/anna_cli/magnet.py:53` | `def parse_magnet(uri)` |
| `_require_address` | function | `cli/src/anna_cli/main.py:52` | `def _require_address(value, env_name, label)` |
| `_write_secret` | function | `cli/src/anna_cli/main.py:47` | `def _write_secret(path, text)` |
| `build_parser` | function | `cli/src/anna_cli/main.py:316` | `def build_parser()` |
| `cmd_collections_archive` | function | `cli/src/anna_cli/main.py:292` | `def cmd_collections_archive(args)` |
| `cmd_collections_create` | function | `cli/src/anna_cli/main.py:267` | `def cmd_collections_create(args)` |
| `cmd_collections_grant` | function | `cli/src/anna_cli/main.py:281` | `def cmd_collections_grant(args)` |
| `cmd_decrypt` | function | `cli/src/anna_cli/main.py:209` | `def cmd_decrypt(args)` |
| `cmd_encrypt` | function | `cli/src/anna_cli/main.py:198` | `def cmd_encrypt(args)` |
| `cmd_index` | function | `cli/src/anna_cli/main.py:155` | `def cmd_index(args)` |
| `cmd_ipfs_add` | function | `cli/src/anna_cli/main.py:217` | `def cmd_ipfs_add(args)` |
| `cmd_keys_generate` | function | `cli/src/anna_cli/main.py:188` | `def cmd_keys_generate(args)` |
| `cmd_magnet` | function | `cli/src/anna_cli/main.py:59` | `def cmd_magnet(args)` |
| `cmd_moderate_restore` | function | `cli/src/anna_cli/main.py:308` | `def cmd_moderate_restore(args)` |
| `cmd_moderate_withdraw` | function | `cli/src/anna_cli/main.py:300` | `def cmd_moderate_withdraw(args)` |
| `cmd_publish` | function | `cli/src/anna_cli/main.py:80` | `def cmd_publish(args)` |
| `cmd_seed` | function | `cli/src/anna_cli/main.py:255` | `def cmd_seed(args)` |
| `cmd_torrent_create` | function | `cli/src/anna_cli/main.py:222` | `def cmd_torrent_create(args)` |
| `main` | function | `cli/src/anna_cli/main.py:441` | `def main(argv)` |
| `clamp` | function | `cli/src/anna_cli/pure.py:11` | `def clamp(value, low, high)` |
| `role_name` | function | `cli/src/anna_cli/pure.py:1` | `def role_name(role)` |
| `Rpc` | class | `cli/src/anna_cli/rpc.py:13` | `class Rpc` |
| `RpcError` | class | `cli/src/anna_cli/rpc.py:9` | `class RpcError(RuntimeError)` |
| `__init__` | method | `cli/src/anna_cli/rpc.py:14` | `def __init__(self, url, timeout)` |
| `block_number` | method | `cli/src/anna_cli/rpc.py:36` | `def block_number(self)` |
| `call` | method | `cli/src/anna_cli/rpc.py:19` | `def call(self, method, params)` |
| `chain_id` | method | `cli/src/anna_cli/rpc.py:39` | `def chain_id(self)` |
| `get_code` | method | `cli/src/anna_cli/rpc.py:55` | `def get_code(self, address)` |
| `get_logs` | method | `cli/src/anna_cli/rpc.py:42` | `def get_logs(self, address, topics, from_block, to_block)` |
| `SeedUnavailable` | class | `cli/src/anna_cli/seed.py:7` | `class SeedUnavailable(RuntimeError)` |
| `_libtorrent` | function | `cli/src/anna_cli/seed.py:11` | `def _libtorrent()` |
| `create_torrent` | function | `cli/src/anna_cli/seed.py:19` | `def create_torrent(path, trackers, webseeds)` |
| `seed_forever` | function | `cli/src/anna_cli/seed.py:41` | `def seed_forever(torrent_bytes, save_path)` |
| `CreatedTorrent` | class | `cli/src/anna_cli/torrent.py:26` | `class CreatedTorrent` |
| `TorrentError` | class | `cli/src/anna_cli/torrent.py:15` | `class TorrentError(ValueError)` |
| `TorrentFile` | class | `cli/src/anna_cli/torrent.py:20` | `class TorrentFile` |
| `_hash_pieces` | function | `cli/src/anna_cli/torrent.py:80` | `def _hash_pieces(root, files, piece_length)` |
| `build_magnet` | function | `cli/src/anna_cli/torrent.py:36` | `def build_magnet(info_hash, name, trackers)` |
| `choose_piece_length` | function | `cli/src/anna_cli/torrent.py:47` | `def choose_piece_length(total)` |
| `collect_files` | function | `cli/src/anna_cli/torrent.py:56` | `def collect_files(root)` |
| `create_torrent` | function | `cli/src/anna_cli/torrent.py:102` | `def create_torrent(path)` |
| `test_address_masks_to_160_bits` | function | `cli/tests/test_abi.py:56` | `def test_address_masks_to_160_bits()` |
| `test_create_collection_selector_matches_foundry` | function | `cli/tests/test_abi.py:22` | `def test_create_collection_selector_matches_foundry()` |
| `test_decode_address_from_topic` | function | `cli/tests/test_abi.py:51` | `def test_decode_address_from_topic()` |
| `test_encode_abi_mixed_head_and_tail` | function | `cli/tests/test_abi.py:37` | `def test_encode_abi_mixed_head_and_tail()` |
| `test_encode_abi_two_strings` | function | `cli/tests/test_abi.py:44` | `def test_encode_abi_two_strings()` |
| `test_publish_selector_matches_foundry` | function | `cli/tests/test_abi.py:11` | `def test_publish_selector_matches_foundry()` |
| `test_set_role_selector_matches_foundry` | function | `cli/tests/test_abi.py:26` | `def test_set_role_selector_matches_foundry()` |
| `test_string_roundtrip` | function | `cli/tests/test_abi.py:32` | `def test_string_roundtrip()` |
| `test_decode_rejects_malformed_input` | function | `cli/tests/test_bencode.py:32` | `def test_decode_rejects_malformed_input()` |
| `test_decode_reports_truncated_input` | function | `cli/tests/test_bencode.py:27` | `def test_decode_reports_truncated_input()` |
| `test_known_vectors` | function | `cli/tests/test_bencode.py:6` | `def test_known_vectors()` |
| `test_rejects_unsupported_types` | function | `cli/tests/test_bencode.py:21` | `def test_rejects_unsupported_types()` |
| `test_roundtrip` | function | `cli/tests/test_bencode.py:15` | `def test_roundtrip()` |
| `test_index_without_addresses_fails` | function | `cli/tests/test_cli.py:44` | `def test_index_without_addresses_fails(capsys)` |
| `test_invalid_magnet_returns_error` | function | `cli/tests/test_cli.py:21` | `def test_invalid_magnet_returns_error(capsys)` |
| `test_keys_encrypt_decrypt_roundtrip` | function | `cli/tests/test_cli.py:49` | `def test_keys_encrypt_decrypt_roundtrip(tmp_path)` |
| `test_keys_generate_refuses_overwrite` | function | `cli/tests/test_cli.py:67` | `def test_keys_generate_refuses_overwrite(tmp_path)` |
| `test_magnet_command` | function | `cli/tests/test_cli.py:8` | `def test_magnet_command(capsys)` |
| `test_magnet_json` | function | `cli/tests/test_cli.py:14` | `def test_magnet_json(capsys)` |
| `test_publish_dry_run_prints_calldata` | function | `cli/tests/test_cli.py:26` | `def test_publish_dry_run_prints_calldata(capsys)` |
| `test_torrent_create_writes_outputs` | function | `cli/tests/test_cli.py:73` | `def test_torrent_create_writes_outputs(tmp_path, capsys)` |
| `identity` | function | `cli/tests/test_crypto.py:18` | `def identity()` |
| `test_multi_recipient` | function | `cli/tests/test_crypto.py:28` | `def test_multi_recipient(identity)` |
| `test_requires_recipient` | function | `cli/tests/test_crypto.py:58` | `def test_requires_recipient(identity)` |
| `test_roundtrip` | function | `cli/tests/test_crypto.py:22` | `def test_roundtrip(identity)` |
| `test_tampered_payload_rejected` | function | `cli/tests/test_crypto.py:42` | `def test_tampered_payload_rejected(identity)` |
| `test_tampered_recipient_list_rejected` | function | `cli/tests/test_crypto.py:51` | `def test_tampered_recipient_list_rejected(identity)` |
| `test_wrong_identity_rejected` | function | `cli/tests/test_crypto.py:36` | `def test_wrong_identity_rejected(identity)` |
| `another_identity` | function | `cli/tests/test_encryption_bdd.py:34` | `def another_identity()` |
| `cannot_decrypt` | function | `cli/tests/test_encryption_bdd.py:54` | `def cannot_decrypt(other, envelope)` |
| `decrypts` | function | `cli/tests/test_encryption_bdd.py:49` | `def decrypts(identity, envelope)` |
| `encrypt_to_first` | function | `cli/tests/test_encryption_bdd.py:44` | `def encrypt_to_first(identity, other)` |
| `encrypt_to_identity` | function | `cli/tests/test_encryption_bdd.py:39` | `def encrypt_to_identity(identity)` |
| `ml_kem_identity` | function | `cli/tests/test_encryption_bdd.py:29` | `def ml_kem_identity()` |
| `test_other_identity_cannot_decrypt` | function | `cli/tests/test_encryption_bdd.py:24` | `def test_other_identity_cannot_decrypt()` |
| `test_recipient_decrypts` | function | `cli/tests/test_encryption_bdd.py:19` | `def test_recipient_decrypts()` |
| `address_topic` | function | `cli/tests/test_events.py:19` | `def address_topic(address)` |
| `log` | function | `cli/tests/test_events.py:23` | `def log(topics, data, block, index)` |
| `test_decode_collection_created` | function | `cli/tests/test_events.py:78` | `def test_decode_collection_created()` |
| `test_decode_member_changed` | function | `cli/tests/test_events.py:97` | `def test_decode_member_changed()` |
| `test_decode_metadata_updated` | function | `cli/tests/test_events.py:57` | `def test_decode_metadata_updated()` |
| `test_decode_published` | function | `cli/tests/test_events.py:33` | `def test_decode_published()` |
| `test_decode_withdrawn` | function | `cli/tests/test_events.py:69` | `def test_decode_withdrawn()` |
| `test_unknown_topic_returns_none` | function | `cli/tests/test_events.py:115` | `def test_unknown_topic_returns_none()` |
| `topic` | function | `cli/tests/test_events.py:15` | `def topic(raw)` |
| `base` | function | `cli/tests/test_index.py:9` | `def base(kind, event)` |
| `events` | function | `cli/tests/test_index.py:15` | `def events()` |
| `test_archive_flag` | function | `cli/tests/test_index.py:116` | `def test_archive_flag()` |
| `test_member_roles_and_export` | function | `cli/tests/test_index.py:100` | `def test_member_roles_and_export()` |
| `test_merge_dedupes_and_folds_updates` | function | `cli/tests/test_index.py:82` | `def test_merge_dedupes_and_folds_updates()` |
| `test_reputation_counts` | function | `cli/tests/test_index.py:110` | `def test_reputation_counts()` |
| `test_restore_clears_withdrawn` | function | `cli/tests/test_index.py:95` | `def test_restore_clears_withdrawn()` |
| `_Handler` | class | `cli/tests/test_ipfs.py:10` | `class _Handler(BaseHTTPRequestHandler)` |
| `do_POST` | method | `cli/tests/test_ipfs.py:11` | `def do_POST(self)` |
| `ipfs_server` | function | `cli/tests/test_ipfs.py:27` | `def ipfs_server()` |
| `log_message` | method | `cli/tests/test_ipfs.py:22` | `def log_message(self)` |
| `test_add_file_returns_cid` | function | `cli/tests/test_ipfs.py:38` | `def test_add_file_returns_cid(tmp_path, ipfs_server)` |
| `test_always_32_bytes` | function | `cli/tests/test_keccak.py:23` | `def test_always_32_bytes()` |
| `test_event_topic_matches_foundry` | function | `cli/tests/test_keccak.py:18` | `def test_event_topic_matches_foundry()` |
| `test_known_vectors` | function | `cli/tests/test_keccak.py:13` | `def test_known_vectors()` |
| `clamp` | function | `cli/tests/test_laws.py:14` | `def clamp(value, low, high)` |
| `role_name` | function | `cli/tests/test_laws.py:4` | `def role_name(role)` |
| `test_clamp_below` | function | `cli/tests/test_laws.py:38` | `def test_clamp_below()` |
| `test_clamp_inside` | function | `cli/tests/test_laws.py:33` | `def test_clamp_inside()` |
| `test_role_name_none` | function | `cli/tests/test_laws.py:23` | `def test_role_name_none()` |
| `test_role_name_owner` | function | `cli/tests/test_laws.py:28` | `def test_role_name_owner()` |
| `test_invalid_magnets` | function | `cli/tests/test_magnet.py:63` | `def test_invalid_magnets(uri)` |
| `test_multiple_trackers_and_webseeds` | function | `cli/tests/test_magnet.py:40` | `def test_multiple_trackers_and_webseeds()` |
| `test_parse_v1_base32_magnet` | function | `cli/tests/test_magnet.py:27` | `def test_parse_v1_base32_magnet()` |
| `test_parse_v1_hex_magnet_left_pads` | function | `cli/tests/test_magnet.py:21` | `def test_parse_v1_hex_magnet_left_pads()` |
| `test_parse_v2_magnet` | function | `cli/tests/test_magnet.py:10` | `def test_parse_v2_magnet()` |
| `test_v2_wins_when_both_present` | function | `cli/tests/test_magnet.py:33` | `def test_v2_wins_when_both_present()` |
| `context` | function | `cli/tests/test_publish_bdd.py:10` | `def context()` |
| `error_mentions_magnet` | function | `cli/tests/test_publish_bdd.py:71` | `def error_mentions_magnet(context)` |
| `exits_successfully` | function | `cli/tests/test_publish_bdd.py:56` | `def exits_successfully(context)` |
| `exits_with_error` | function | `cli/tests/test_publish_bdd.py:66` | `def exits_with_error(context)` |
| `output_has_selector` | function | `cli/tests/test_publish_bdd.py:61` | `def output_has_selector(context)` |
| `run_publish_dry_run` | function | `cli/tests/test_publish_bdd.py:28` | `def run_publish_dry_run(context, capsys)` |
| `run_publish_invalid` | function | `cli/tests/test_publish_bdd.py:46` | `def run_publish_invalid(context, capsys)` |
| `test_publish_dry_run` | function | `cli/tests/test_publish_bdd.py:18` | `def test_publish_dry_run()` |
| `test_publish_invalid_magnet` | function | `cli/tests/test_publish_bdd.py:23` | `def test_publish_invalid_magnet()` |
| `encode_info` | function | `cli/tests/test_torrent.py:32` | `def encode_info(info)` |
| `test_build_magnet_validates_hash` | function | `cli/tests/test_torrent.py:115` | `def test_build_magnet_validates_hash()` |
| `test_choose_piece_length_scales` | function | `cli/tests/test_torrent.py:107` | `def test_choose_piece_length_scales()` |
| `test_deterministic_for_same_content` | function | `cli/tests/test_torrent.py:62` | `def test_deterministic_for_same_content(tmp_path)` |
| `test_folder_torrent_sorts_and_spans_files` | function | `cli/tests/test_torrent.py:38` | `def test_folder_torrent_sorts_and_spans_files(tmp_path)` |
| `test_magnet_roundtrips_through_registry_parser` | function | `cli/tests/test_torrent.py:53` | `def test_magnet_roundtrips_through_registry_parser(tmp_path)` |
| `test_private_flag` | function | `cli/tests/test_torrent.py:71` | `def test_private_flag(tmp_path)` |
| `test_rejects_invalid_inputs` | function | `cli/tests/test_torrent.py:78` | `def test_rejects_invalid_inputs(tmp_path)` |
| `test_single_file_torrent` | function | `cli/tests/test_torrent.py:12` | `def test_single_file_torrent(tmp_path)` |
| `test_symlinks_are_not_shared` | function | `cli/tests/test_torrent.py:92` | `def test_symlinks_are_not_shared(tmp_path)` |
| `Cheatcode` | class | `contracts/lib/forge-std/scripts/vm.py:243` | `class Cheatcode` |
| `Cheatcodes` | class | `contracts/lib/forge-std/scripts/vm.py:353` | `class Cheatcodes` |
| `CheatcodesPrinter` | class | `contracts/lib/forge-std/scripts/vm.py:427` | `class CheatcodesPrinter` |
| `CmpCheatcode` | class | `contracts/lib/forge-std/scripts/vm.py:128` | `class CmpCheatcode` |
| `Enum` | class | `contracts/lib/forge-std/scripts/vm.py:304` | `class Enum` |
| `EnumVariant` | class | `contracts/lib/forge-std/scripts/vm.py:295` | `class EnumVariant` |
| `Error` | class | `contracts/lib/forge-std/scripts/vm.py:265` | `class Error` |
| `Event` | class | `contracts/lib/forge-std/scripts/vm.py:280` | `class Event` |
| `Function` | class | `contracts/lib/forge-std/scripts/vm.py:199` | `class Function` |
| `Item` | class | `contracts/lib/forge-std/scripts/vm.py:394` | `class Item(PyEnum)` |
| `ItemOrder` | class | `contracts/lib/forge-std/scripts/vm.py:402` | `class ItemOrder` |
| `Mutability` | class | `contracts/lib/forge-std/scripts/vm.py:190` | `class Mutability(PyEnum)` |
| `Struct` | class | `contracts/lib/forge-std/scripts/vm.py:334` | `class Struct` |
| `StructField` | class | `contracts/lib/forge-std/scripts/vm.py:323` | `class StructField` |
| `Visibility` | class | `contracts/lib/forge-std/scripts/vm.py:180` | `class Visibility(PyEnum)` |
| `__eq__` | method | `contracts/lib/forge-std/scripts/vm.py:137` | `def __eq__(self, other)` |
| `__gt__` | method | `contracts/lib/forge-std/scripts/vm.py:140` | `def __gt__(self, other)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:131` | `def __init__(self, cheatcode)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:209` | `def __init__(self, id, description, declaration, visibility, mutability, signature, selector, selector_bytes)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:249` | `def __init__(self, func, group, status, safety)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:270` | `def __init__(self, name, description, declaration)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:285` | `def __init__(self, name, description, declaration)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:299` | `def __init__(self, name, description)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:309` | `def __init__(self, name, description, variants)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:328` | `def __init__(self, name, ty, description)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:339` | `def __init__(self, name, description, fields)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:360` | `def __init__(self, errors, events, enums, structs, cheatcodes)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:405` | `def __init__(self, list)` |
| `__init__` | method | `contracts/lib/forge-std/scripts/vm.py:443` | `def __init__(self, buffer, prelude, spdx_identifier, solidity_requirement, block_doc_style, indent_level...` |
| `__lt__` | method | `contracts/lib/forge-std/scripts/vm.py:134` | `def __lt__(self, other)` |
| `__str__` | method | `contracts/lib/forge-std/scripts/vm.py:186` | `def __str__(self)` |
| `__str__` | method | `contracts/lib/forge-std/scripts/vm.py:195` | `def __str__(self)` |
| `_dec_indent` | method | `contracts/lib/forge-std/scripts/vm.py:650` | `def _dec_indent(self)` |
| `_inc_indent` | method | `contracts/lib/forge-std/scripts/vm.py:647` | `def _inc_indent(self)` |
| `_p_comment` | method | `contracts/lib/forge-std/scripts/vm.py:588` | `def _p_comment(self, s, doc)` |
| `_p_indent` | method | `contracts/lib/forge-std/scripts/vm.py:637` | `def _p_indent(self)` |
| `_p_indented` | method | `contracts/lib/forge-std/scripts/vm.py:633` | `def _p_indented(self, f)` |
| `_p_items` | method | `contracts/lib/forge-std/scripts/vm.py:497` | `def _p_items(self, contract)` |
| `_p_line` | method | `contracts/lib/forge-std/scripts/vm.py:628` | `def _p_line(self, f)` |
| `_p_nl` | method | `contracts/lib/forge-std/scripts/vm.py:641` | `def _p_nl(self)` |
| `_p_str` | method | `contracts/lib/forge-std/scripts/vm.py:644` | `def _p_str(self, txt)` |
| `_with_indent` | method | `contracts/lib/forge-std/scripts/vm.py:623` | `def _with_indent(self, f)` |
| `cmp_cheatcode` | function | `contracts/lib/forge-std/scripts/vm.py:144` | `def cmp_cheatcode(a, b)` |
| `default` | method | `contracts/lib/forge-std/scripts/vm.py:415` | `def default()` |
| `finish` | method | `contracts/lib/forge-std/scripts/vm.py:473` | `def finish(self)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:230` | `def from_dict(d)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:256` | `def from_dict(d)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:276` | `def from_dict(d)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:291` | `def from_dict(d)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:315` | `def from_dict(d)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:345` | `def from_dict(d)` |
| `from_dict` | method | `contracts/lib/forge-std/scripts/vm.py:375` | `def from_dict(d)` |
| `from_json` | method | `contracts/lib/forge-std/scripts/vm.py:385` | `def from_json(s)` |
| `from_json_file` | method | `contracts/lib/forge-std/scripts/vm.py:389` | `def from_json_file(file_path)` |
| `get_list` | method | `contracts/lib/forge-std/scripts/vm.py:411` | `def get_list(self)` |
| `group` | function | `contracts/lib/forge-std/scripts/vm.py:172` | `def group(s)` |
| `main` | function | `contracts/lib/forge-std/scripts/vm.py:31` | `def main()` |
| `memory_to_calldata` | function | `contracts/lib/forge-std/scripts/vm.py:97` | `def memory_to_calldata(m)` |
| `p_contract` | method | `contracts/lib/forge-std/scripts/vm.py:478` | `def p_contract(self, contract, name, inherits)` |
| `p_enum` | method | `contracts/lib/forge-std/scripts/vm.py:545` | `def p_enum(self, enum)` |
| `p_enum_variants` | method | `contracts/lib/forge-std/scripts/vm.py:551` | `def p_enum_variants(self, variants)` |
| `p_enums` | method | `contracts/lib/forge-std/scripts/vm.py:541` | `def p_enums(self, enums)` |
| `p_error` | method | `contracts/lib/forge-std/scripts/vm.py:529` | `def p_error(self, error)` |
| `p_errors` | method | `contracts/lib/forge-std/scripts/vm.py:525` | `def p_errors(self, errors)` |
| `p_event` | method | `contracts/lib/forge-std/scripts/vm.py:537` | `def p_event(self, event)` |
| `p_events` | method | `contracts/lib/forge-std/scripts/vm.py:533` | `def p_events(self, events)` |
| `p_function` | method | `contracts/lib/forge-std/scripts/vm.py:584` | `def p_function(self, func)` |
| `p_functions` | method | `contracts/lib/forge-std/scripts/vm.py:580` | `def p_functions(self, cheatcodes)` |
| `p_prelude` | method | `contracts/lib/forge-std/scripts/vm.py:512` | `def p_prelude(self, contract)` |
| `p_struct` | method | `contracts/lib/forge-std/scripts/vm.py:566` | `def p_struct(self, struct)` |
| `p_struct_field` | method | `contracts/lib/forge-std/scripts/vm.py:576` | `def p_struct_field(self, field)` |
| `p_struct_fields` | method | `contracts/lib/forge-std/scripts/vm.py:572` | `def p_struct_fields(self, fields)` |
| `p_structs` | method | `contracts/lib/forge-std/scripts/vm.py:562` | `def p_structs(self, structs)` |
| `prefix_with_group_headers` | function | `contracts/lib/forge-std/scripts/vm.py:157` | `def prefix_with_group_headers(cheats)` |
| `update_interface_ids` | function | `contracts/lib/forge-std/scripts/vm.py:112` | `def update_interface_ids(safe, unsafe)` |
| `cacheTtl` | function | `gateway/src/chain.ts:19` | `` |
| `publicClient` | function | `gateway/src/chain.ts:15` | `` |
| `normalizeEnsName` | function | `gateway/src/ens.ts:8` | `` |
| `resolveGatewayUrl` | function | `gateway/src/ens.ts:17` | `` |
| `fetchEntries` | function | `gateway/src/entries.ts:33` | `` |
| `filterEntries` | function | `gateway/src/entries.ts:23` | `` |
| `normalizeLimit` | function | `gateway/src/entries.ts:17` | `` |
| `chooseTargets` | function | `gateway/src/tracker-protocol.ts:88` | `` |
| `parseTrackerMessage` | function | `gateway/src/tracker-protocol.ts:49` | `` |
| `signal` | function | `gateway/src/tracker-protocol.ts:34` | `` |
| `text` | function | `gateway/src/tracker-protocol.ts:30` | `` |
| `TrackerRoom` | class | `gateway/src/tracker.ts:11` | `` |
| `attachmentOf` | method | `gateway/src/tracker.ts:99` | `` |
| `constructor` | method | `gateway/src/tracker.ts:12` | `` |
| `fetch` | method | `gateway/src/tracker.ts:17` | `` |
| `infoHashOf` | method | `gateway/src/tracker.ts:95` | `` |
| `peerIdOf` | method | `gateway/src/tracker.ts:91` | `` |
| `send` | method | `gateway/src/tracker.ts:103` | `` |
| `webSocketClose` | method | `gateway/src/tracker.ts:85` | `` |
| `webSocketMessage` | method | `gateway/src/tracker.ts:30` | `` |
| `cell` | function | `gateway/src/ui.ts:104` | `` |
| `load` | function | `gateway/src/ui.ts:117` | `` |
| `short` | function | `gateway/src/ui.ts:111` | `` |
| `FakeSocket` | class | `gateway/test/tracker.test.ts:5` | `` |
| `announce` | function | `gateway/test/tracker.test.ts:33` | `` |
| `asSocket` | function | `gateway/test/tracker.test.ts:48` | `` |
| `deserializeAttachment` | method | `gateway/test/tracker.test.ts:17` | `` |
| `makeRoom` | function | `gateway/test/tracker.test.ts:25` | `` |
| `send` | method | `gateway/test/tracker.test.ts:9` | `` |
| `serializeAttachment` | method | `gateway/test/tracker.test.ts:13` | `` |
| `IndexBuilder` | class | `indexer/src/events.ts:213` | `` |
| `apply` | method | `indexer/src/events.ts:233` | `` |
| `base` | function | `indexer/src/events.ts:49` | `` |
| `bucket` | function | `indexer/src/events.ts:329` | `` |
| `decodeCollectionsLog` | function | `indexer/src/events.ts:110` | `` |
| `decodeRegistryLog` | function | `indexer/src/events.ts:58` | `` |
| `fromDocument` | method | `indexer/src/events.ts:220` | `` |
| `toDocument` | method | `indexer/src/events.ts:325` | `` |
| `previous` | function | `indexer/src/scan.ts:55` | `` |
| `scanOnce` | function | `indexer/src/scan.ts:42` | `` |
| `viemScanClient` | function | `indexer/src/scan.ts:26` | `` |
| `fetch` | method | `indexer/src/worker.ts:20` | `` |
| `scheduled` | method | `indexer/src/worker.ts:6` | `` |
| `ALICE` | function | `indexer/test/events.test.ts:12` | `` |
| `BOB` | function | `indexer/test/events.test.ts:13` | `` |
| `COLLECTION` | function | `indexer/test/events.test.ts:11` | `` |
| `INFOHASH` | function | `indexer/test/events.test.ts:10` | `` |
| `event` | function | `indexer/test/events.test.ts:98` | `` |
| `log` | function | `indexer/test/events.test.ts:15` | `` |
| `populated` | function | `indexer/test/events.test.ts:105` | `` |
| `COLLECTIONS` | function | `indexer/test/scan.test.ts:6` | `` |
| `FakeKV` | class | `indexer/test/scan.test.ts:8` | `` |
| `REGISTRY` | function | `indexer/test/scan.test.ts:5` | `` |
| `document` | function | `indexer/test/scan.test.ts:95` | `` |
| `document` | function | `indexer/test/scan.test.ts:120` | `` |
| `env` | function | `indexer/test/scan.test.ts:71` | `` |
| `fakeClient` | function | `indexer/test/scan.test.ts:52` | `` |
| `get` | method | `indexer/test/scan.test.ts:11` | `` |
| `publishedLog` | function | `indexer/test/scan.test.ts:22` | `` |
| `put` | method | `indexer/test/scan.test.ts:17` | `` |
| `FakeKV` | class | `indexer/test/worker.test.ts:4` | `` |
| `get` | method | `indexer/test/worker.test.ts:7` | `` |
| `makeEnv` | function | `indexer/test/worker.test.ts:16` | `` |
| `put` | method | `indexer/test/worker.test.ts:11` | `` |
| `main` | function | `scripts/check_no_rce.py:27` | `def main()` |
| `cleanup` | function | `scripts/demo_f0.sh:13` | `` |
| `deploy` | function | `scripts/demo_f0.sh:27` | `` |
| `cleanup` | function | `scripts/e2e_browser.sh:16` | `` |
| `deploy` | function | `scripts/e2e_browser.sh:30` | `` |
| `wait_rpc` | function | `scripts/e2e_browser.sh:21` | `` |
| `cleanup` | function | `scripts/e2e_local.sh:15` | `` |
| `deploy` | function | `scripts/e2e_local.sh:29` | `` |
| `wait_for_rpc` | function | `scripts/e2e_local.sh:20` | `` |
| `main` | function | `scripts/mutants.py:144` | `def main()` |
| `mutate` | function | `scripts/mutants.py:36` | `def mutate(source)` |
| `python_mutants` | function | `scripts/mutants.py:80` | `def python_mutants()` |
| `run_forge` | function | `scripts/mutants.py:66` | `def run_forge(project)` |
| `run_python` | function | `scripts/mutants.py:48` | `def run_python(project, test_file)` |
| `solidity_mutants` | function | `scripts/mutants.py:111` | `def solidity_mutants()` |
| `sha256` | function | `web/e2e/transfer.spec.ts:10` | `` |
| `App` | function | `web/src/App.tsx:13` | `` |
| `openDownload` | function | `web/src/App.tsx:18` | `` |
| `CollectionsPanel` | function | `web/src/components/CollectionsPanel.tsx:9` | `` |
| `archive` | function | `web/src/components/CollectionsPanel.tsx:82` | `` |
| `create` | function | `web/src/components/CollectionsPanel.tsx:62` | `` |
| `grant` | function | `web/src/components/CollectionsPanel.tsx:72` | `` |
| `run` | function | `web/src/components/CollectionsPanel.tsx:48` | `` |
| `DownloadPanel` | function | `web/src/components/DownloadPanel.tsx:8` | `` |
| `decryptFile` | function | `web/src/components/DownloadPanel.tsx:43` | `` |
| `save` | function | `web/src/components/DownloadPanel.tsx:34` | `` |
| `start` | function | `web/src/components/DownloadPanel.tsx:25` | `` |
| `IdentityPanel` | function | `web/src/components/IdentityPanel.tsx:6` | `` |
| `create` | function | `web/src/components/IdentityPanel.tsx:10` | `` |
| `exportIdentity` | function | `web/src/components/IdentityPanel.tsx:22` | `` |
| `importIdentity` | function | `web/src/components/IdentityPanel.tsx:30` | `` |
| `remove` | function | `web/src/components/IdentityPanel.tsx:17` | `` |
| `IndexBrowser` | function | `web/src/components/IndexBrowser.tsx:6` | `` |
| `SeedPanel` | function | `web/src/components/SeedPanel.tsx:11` | `` |
| `publish` | function | `web/src/components/SeedPanel.tsx:49` | `` |
| `start` | function | `web/src/components/SeedPanel.tsx:21` | `` |
| `WalletBar` | function | `web/src/components/WalletBar.tsx:5` | `` |
| `COLLECTIONS_ADDRESS` | function | `web/src/lib/config.ts:26` | `` |
| `GATEWAY_URL` | function | `web/src/lib/config.ts:19` | `` |
| `REGISTRY_ADDRESS` | function | `web/src/lib/config.ts:23` | `` |
| `ZERO_COLLECTION` | function | `web/src/lib/config.ts:32` | `` |
| `defaultGateway` | function | `web/src/lib/config.ts:13` | `` |
| `aad` | function | `web/src/lib/crypto.ts:125` | `` |
| `aesDecrypt` | function | `web/src/lib/crypto.ts:110` | `` |
| `aesEncrypt` | function | `web/src/lib/crypto.ts:95` | `` |
| `decrypt` | function | `web/src/lib/crypto.ts:170` | `` |
| `deriveKey` | function | `web/src/lib/crypto.ts:77` | `` |
| `encrypt` | function | `web/src/lib/crypto.ts:133` | `` |
| `fromBase64` | function | `web/src/lib/crypto.ts:34` | `` |
| `generateIdentity` | function | `web/src/lib/crypto.ts:41` | `` |
| `parsePublicKeys` | function | `web/src/lib/crypto.ts:65` | `` |
| `publicKeyOf` | function | `web/src/lib/crypto.ts:57` | `` |
| `secretKeyOf` | function | `web/src/lib/crypto.ts:61` | `` |
| `toBase64` | function | `web/src/lib/crypto.ts:28` | `` |
| `toBytes` | function | `web/src/lib/crypto.ts:51` | `` |
| `downloadBlob` | function | `web/src/lib/files.ts:8` | `` |
| `safeFileName` | function | `web/src/lib/files.ts:1` | `` |
| `getCollections` | function | `web/src/lib/gateway.ts:39` | `` |
| `getEntries` | function | `web/src/lib/gateway.ts:33` | `` |
| `getJson` | function | `web/src/lib/gateway.ts:27` | `` |
| `getMembers` | function | `web/src/lib/gateway.ts:44` | `` |
| `infohashFromMagnet` | function | `web/src/lib/magnet.ts:25` | `` |
| `magnetFromInfohash` | function | `web/src/lib/magnet.ts:8` | `` |
| `registryInfohash` | function | `web/src/lib/magnet.ts:1` | `` |
| `trackerUrlFor` | function | `web/src/lib/magnet.ts:43` | `` |
| `clearIdentity` | function | `web/src/lib/storage.ts:19` | `` |
| `loadIdentity` | function | `web/src/lib/storage.ts:5` | `` |
| `saveIdentity` | function | `web/src/lib/storage.ts:15` | `` |
| `addMagnet` | function | `web/src/lib/torrent.ts:49` | `` |
| `saveTorrentFile` | function | `web/src/lib/torrent.ts:53` | `` |
| `seedFile` | function | `web/src/lib/torrent.ts:20` | `` |
| `snapshot` | function | `web/src/lib/torrent.ts:38` | `` |
| `torrentClient` | function | `web/src/lib/torrent.ts:7` | `` |
| `useWallet` | function | `web/src/lib/useWallet.ts:12` | `` |
| `accounts` | function | `web/src/lib/wallet.ts:20` | `` |
| `connectWallet` | function | `web/src/lib/wallet.ts:18` | `` |
| `injectedProvider` | function | `web/src/lib/wallet.ts:12` | `` |
| `provider` | function | `web/src/lib/wallet.ts:13` | `` |
| `sendTransaction` | function | `web/src/lib/wallet.ts:25` | `` |
| `switchChain` | function | `web/src/lib/wallet.ts:30` | `` |
| `xtOf` | function | `web/test/magnet.test.ts:12` | `` |
