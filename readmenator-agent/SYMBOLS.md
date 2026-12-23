# Symbols (page 1 of 2)
Pages: [SYMBOLS.md](SYMBOLS.md), [SYMBOLS_p2.md](SYMBOLS_p2.md)

| Symbol | Kind | File:Line | Signature |
|--------|------|-----------|-----------|
| `TorrentInfo` | class | `cli/src/anna_cli/aa_torrents.py:50` | `class TorrentInfo` |
| `TorrentMatch` | class | `cli/src/anna_cli/aa_torrents.py:61` | `class TorrentMatch` |
| `TorrentsError` | class | `cli/src/anna_cli/aa_torrents.py:45` | `class TorrentsError(ValueError)` |
| `_iter_lines` | function | `cli/src/anna_cli/aa_torrents.py:154` | `def _iter_lines(source)` |
| `build_index` | function | `cli/src/anna_cli/aa_torrents.py:195` | `def build_index(source, db_path)` |
| `cache_dir` | function | `cli/src/anna_cli/aa_torrents.py:71` | `def cache_dir()` |
| `load_torrents` | function | `cli/src/anna_cli/aa_torrents.py:117` | `def load_torrents(path)` |
| `lookup` | function | `cli/src/anna_cli/aa_torrents.py:270` | `def lookup(md5)` |
| `offsets_index_path` | function | `cli/src/anna_cli/aa_torrents.py:83` | `def offsets_index_path()` |
| `parse_record` | function | `cli/src/anna_cli/aa_torrents.py:172` | `def parse_record(payload)` |
| `print_matches` | function | `cli/src/anna_cli/aa_torrents.py:310` | `def print_matches(matches, out)` |
| `sync_torrents` | function | `cli/src/anna_cli/aa_torrents.py:87` | `def sync_torrents()` |
| `torrents_json_path` | function | `cli/src/anna_cli/aa_torrents.py:79` | `def torrents_json_path()` |
| `as_word` | function | `cli/src/anna_cli/abi.py:12` | `def as_word(value)` |
| `decode_address` | function | `cli/src/anna_cli/abi.py:70` | `def decode_address(topic)` |
| `decode_string` | function | `cli/src/anna_cli/abi.py:65` | `def decode_string(data, offset)` |
| `encode_abi` | function | `cli/src/anna_cli/abi.py:33` | `def encode_abi(types, values)` |
| `encode_call` | function | `cli/src/anna_cli/abi.py:53` | `def encode_call(signature)` |
| `encode_string` | function | `cli/src/anna_cli/abi.py:27` | `def encode_string(value)` |
| `read_word` | function | `cli/src/anna_cli/abi.py:61` | `def read_word(data, index)` |
| `word` | function | `cli/src/anna_cli/abi.py:8` | `def word(value)` |
| `Ann1Error` | class | `cli/src/anna_cli/ann1.py:20` | `class Ann1Error(RuntimeError)` |
| `_aesgcm` | function | `cli/src/anna_cli/ann1.py:24` | `def _aesgcm()` |
| `_decrypt_file_into` | function | `cli/src/anna_cli/ann1.py:93` | `def _decrypt_file_into(src, dst, key)` |
| `_hkdf` | function | `cli/src/anna_cli/ann1.py:32` | `def _hkdf()` |
| `_nonce` | function | `cli/src/anna_cli/ann1.py:57` | `def _nonce(base, index)` |
| `_safe_component` | function | `cli/src/anna_cli/ann1.py:119` | `def _safe_component(part)` |
| `decrypt_bytes` | function | `cli/src/anna_cli/ann1.py:61` | `def decrypt_bytes(data, key)` |
| `decrypt_file` | function | `cli/src/anna_cli/ann1.py:83` | `def decrypt_file(src, dst, master, label)` |
| `decrypt_share` | function | `cli/src/anna_cli/ann1.py:125` | `def decrypt_share(in_dir, out_dir, master, keep_blobs)` |
| `derive_key` | function | `cli/src/anna_cli/ann1.py:52` | `def derive_key(master, label)` |
| `key_from_b64url` | function | `cli/src/anna_cli/ann1.py:41` | `def key_from_b64url(value)` |
| `BencodeError` | class | `cli/src/anna_cli/bencode.py:4` | `class BencodeError(ValueError)` |
| `_decode` | function | `cli/src/anna_cli/bencode.py:37` | `def _decode(data, offset)` |
| `decode` | function | `cli/src/anna_cli/bencode.py:30` | `def decode(data)` |
| `encode` | function | `cli/src/anna_cli/bencode.py:8` | `def encode(value)` |
| `BridgeError` | class | `cli/src/anna_cli/bridge.py:9` | `class BridgeError(ValueError)` |
| `md5_from_metadata_cid` | function | `cli/src/anna_cli/bridge.py:36` | `def md5_from_metadata_cid(metadata_cid)` |
| `normalize_md5` | function | `cli/src/anna_cli/bridge.py:13` | `def normalize_md5(value)` |
| `with_md5` | function | `cli/src/anna_cli/bridge.py:20` | `def with_md5(metadata_cid, md5)` |
| `ArchiveMatch` | class | `cli/src/anna_cli/catalog.py:51` | `class ArchiveMatch` |
| `CatalogError` | class | `cli/src/anna_cli/catalog.py:25` | `class CatalogError(Exception)` |
| `CatalogRecord` | class | `cli/src/anna_cli/catalog.py:30` | `class CatalogRecord` |
| `_as_int` | function | `cli/src/anna_cli/catalog.py:148` | `def _as_int(value)` |
| `_base_params` | function | `cli/src/anna_cli/catalog.py:73` | `def _base_params(dataset, config, split)` |
| `_integer` | function | `cli/src/anna_cli/catalog.py:143` | `def _integer(row, name)` |
| `_ocaids` | function | `cli/src/anna_cli/catalog.py:155` | `def _ocaids(row)` |
| `_request_json` | function | `cli/src/anna_cli/catalog.py:115` | `def _request_json(url)` |
| `_text` | function | `cli/src/anna_cli/catalog.py:138` | `def _text(row, name)` |
| `archive_item_url` | function | `cli/src/anna_cli/catalog.py:243` | `def archive_item_url(ocaid)` |
| `archive_metadata_url` | function | `cli/src/anna_cli/catalog.py:239` | `def archive_metadata_url(ocaid)` |
| `catalog_url` | function | `cli/src/anna_cli/catalog.py:77` | `def catalog_url(query)` |
| `fetch_catalog` | function | `cli/src/anna_cli/catalog.py:200` | `def fetch_catalog(query)` |
| `format_detail` | function | `cli/src/anna_cli/catalog.py:298` | `def format_detail(record)` |
| `format_record` | function | `cli/src/anna_cli/catalog.py:289` | `def format_record(record)` |
| `locate_archive` | function | `cli/src/anna_cli/catalog.py:247` | `def locate_archive(record)` |
| `lookup_md5` | function | `cli/src/anna_cli/catalog.py:224` | `def lookup_md5(md5)` |
| `md5_filter_url` | function | `cli/src/anna_cli/catalog.py:97` | `def md5_filter_url(md5)` |
| `normalize_limit` | function | `cli/src/anna_cli/catalog.py:65` | `def normalize_limit(limit)` |
| `normalize_offset` | function | `cli/src/anna_cli/catalog.py:69` | `def normalize_offset(offset)` |
| `normalize_query` | function | `cli/src/anna_cli/catalog.py:61` | `def normalize_query(query)` |
| `parse_payload` | function | `cli/src/anna_cli/catalog.py:185` | `def parse_payload(payload)` |
| `record_from_row` | function | `cli/src/anna_cli/catalog.py:166` | `def record_from_row(row)` |
| `to_dict` | method | `cli/src/anna_cli/catalog.py:46` | `def to_dict(self)` |
| `ChainError` | class | `cli/src/anna_cli/chain.py:12` | `class ChainError(RuntimeError)` |
| `_send` | function | `cli/src/anna_cli/chain.py:98` | `def _send(rpc, private_key, to, data, value, confirm, confirmations)` |
| `address_of` | function | `cli/src/anna_cli/chain.py:23` | `def address_of(private_key)` |
| `broadcast_raw` | function | `cli/src/anna_cli/chain.py:86` | `def broadcast_raw(rpc, raw, confirm, confirmations)` |
| `build_transaction` | function | `cli/src/anna_cli/chain.py:51` | `def build_transaction(rpc, private_key, to, data, value)` |
| `call_uint` | function | `cli/src/anna_cli/chain.py:144` | `def call_uint(rpc, to, signature)` |
| `load_key` | function | `cli/src/anna_cli/chain.py:16` | `def load_key(env)` |
| `send_call` | function | `cli/src/anna_cli/chain.py:116` | `def send_call(rpc, private_key, to, signature)` |
| `send_value` | function | `cli/src/anna_cli/chain.py:140` | `def send_value(rpc, private_key, to, amount_wei, confirm)` |
| `sign_call` | function | `cli/src/anna_cli/chain.py:128` | `def sign_call(rpc, private_key, to, signature)` |
| `sign_transaction` | function | `cli/src/anna_cli/chain.py:76` | `def sign_transaction(private_key, transaction)` |
| `wait_receipt` | function | `cli/src/anna_cli/chain.py:29` | `def wait_receipt(rpc, tx_hash, timeout, confirmations)` |
| `CryptoUnavailable` | class | `cli/src/anna_cli/crypto.py:19` | `class CryptoUnavailable(RuntimeError)` |
| `_aad` | function | `cli/src/anna_cli/crypto.py:80` | `def _aad(alg, recipients)` |
| `_derive` | function | `cli/src/anna_cli/crypto.py:76` | `def _derive(shared_secret, kem_ciphertext)` |
| `_require` | function | `cli/src/anna_cli/crypto.py:23` | `def _require()` |
| `aes_gcm_decrypt` | function | `cli/src/anna_cli/crypto.py:71` | `def aes_gcm_decrypt(key, nonce, data, aad)` |
| `aes_gcm_encrypt` | function | `cli/src/anna_cli/crypto.py:66` | `def aes_gcm_encrypt(key, nonce, data, aad)` |
| `b64d` | function | `cli/src/anna_cli/crypto.py:38` | `def b64d(text)` |
| `b64e` | function | `cli/src/anna_cli/crypto.py:34` | `def b64e(raw)` |
| `decrypt` | function | `cli/src/anna_cli/crypto.py:110` | `def decrypt(envelope, secret_key)` |
| `encrypt` | function | `cli/src/anna_cli/crypto.py:86` | `def encrypt(plaintext, public_keys)` |
| `generate_identity` | function | `cli/src/anna_cli/crypto.py:42` | `def generate_identity()` |
| `hkdf_sha256` | function | `cli/src/anna_cli/crypto.py:61` | `def hkdf_sha256(ikm, salt, info, length)` |
| `pack_envelope` | function | `cli/src/anna_cli/crypto.py:151` | `def pack_envelope(envelope)` |
| `public_key_of` | function | `cli/src/anna_cli/crypto.py:53` | `def public_key_of(identity)` |
| `secret_key_of` | function | `cli/src/anna_cli/crypto.py:57` | `def secret_key_of(identity)` |
| `unpack_envelope` | function | `cli/src/anna_cli/crypto.py:161` | `def unpack_envelope(data)` |
| `Check` | class | `cli/src/anna_cli/doctor.py:20` | `class Check` |
| `check_cache` | function | `cli/src/anna_cli/doctor.py:46` | `def check_cache(path)` |
| `check_optional` | function | `cli/src/anna_cli/doctor.py:32` | `def check_optional(module, extra)` |
| `check_python` | function | `cli/src/anna_cli/doctor.py:26` | `def check_python(minimum)` |
| `check_rpc` | function | `cli/src/anna_cli/doctor.py:55` | `def check_rpc(url, rpc_factory)` |
| `check_secret` | function | `cli/src/anna_cli/doctor.py:38` | `def check_secret(path)` |
| `run_checks` | function | `cli/src/anna_cli/doctor.py:63` | `def run_checks(rpc_url, rpc_factory)` |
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
| `bucket` | function | `cli/src/anna_cli/index.py:131` | `def bucket(address)` |
| `dedupe_events` | function | `cli/src/anna_cli/index.py:101` | `def dedupe_events(events)` |
| `merge_events` | function | `cli/src/anna_cli/index.py:120` | `def merge_events(events)` |
| `reputation` | function | `cli/src/anna_cli/index.py:128` | `def reputation(index)` |
| `to_json` | function | `cli/src/anna_cli/index.py:144` | `def to_json(index)` |
| `IpfsError` | class | `cli/src/anna_cli/ipfs.py:16` | `class IpfsError(RuntimeError)` |
| `_post` | function | `cli/src/anna_cli/ipfs.py:29` | `def _post(url, body, headers, timeout)` |
| `add_file` | function | `cli/src/anna_cli/ipfs.py:53` | `def add_file(api, path, timeout, pin, verify)` |
| `cat_file` | function | `cli/src/anna_cli/ipfs.py:38` | `def cat_file(api, cid, timeout)` |
| `cat_from_apis` | function | `cli/src/anna_cli/ipfs.py:43` | `def cat_from_apis(apis, cid, timeout)` |
| `expected_raw_cid_v1` | function | `cli/src/anna_cli/ipfs.py:20` | `def expected_raw_cid_v1(data)` |
| `_permute` | function | `cli/src/anna_cli/keccak.py:47` | `def _permute(state)` |
| `_rotl` | function | `cli/src/anna_cli/keccak.py:41` | `def _rotl(value, shift)` |
| `keccak256` | function | `cli/src/anna_cli/keccak.py:67` | `def keccak256(data)` |
| `Magnet` | class | `cli/src/anna_cli/magnet.py:13` | `class Magnet` |
| `MagnetError` | class | `cli/src/anna_cli/magnet.py:8` | `class MagnetError(ValueError)` |
| `_parse_xt` | function | `cli/src/anna_cli/magnet.py:26` | `def _parse_xt(value)` |
| `infohash_hex` | method | `cli/src/anna_cli/magnet.py:22` | `def infohash_hex(self)` |
| `parse_magnet` | function | `cli/src/anna_cli/magnet.py:53` | `def parse_magnet(uri)` |
| `_load_checkpoint` | function | `cli/src/anna_cli/main.py:259` | `def _load_checkpoint(path, registry, collections)` |
| `_require_address` | function | `cli/src/anna_cli/main.py:110` | `def _require_address(value, env_name, label)` |
| `_write_secret` | function | `cli/src/anna_cli/main.py:105` | `def _write_secret(path, text)` |
| `build_parser` | function | `cli/src/anna_cli/main.py:722` | `def build_parser()` |
| `cmd_broadcast` | function | `cli/src/anna_cli/main.py:431` | `def cmd_broadcast(args)` |
| `cmd_catalog_locate` | function | `cli/src/anna_cli/main.py:368` | `def cmd_catalog_locate(args)` |
| `cmd_catalog_search` | function | `cli/src/anna_cli/main.py:326` | `def cmd_catalog_search(args)` |
| `cmd_catalog_show` | function | `cli/src/anna_cli/main.py:351` | `def cmd_catalog_show(args)` |
| `cmd_catalog_torrents_index` | function | `cli/src/anna_cli/main.py:544` | `def cmd_catalog_torrents_index(args)` |
| `cmd_catalog_torrents_sync` | function | `cli/src/anna_cli/main.py:537` | `def cmd_catalog_torrents_sync(args)` |
| `cmd_collections_archive` | function | `cli/src/anna_cli/main.py:698` | `def cmd_collections_archive(args)` |
| `cmd_collections_create` | function | `cli/src/anna_cli/main.py:673` | `def cmd_collections_create(args)` |
| `cmd_collections_grant` | function | `cli/src/anna_cli/main.py:687` | `def cmd_collections_grant(args)` |
| `cmd_decrypt` | function | `cli/src/anna_cli/main.py:580` | `def cmd_decrypt(args)` |
| `cmd_decrypt_cap` | function | `cli/src/anna_cli/main.py:588` | `def cmd_decrypt_cap(args)` |
| `cmd_doctor` | function | `cli/src/anna_cli/main.py:443` | `def cmd_doctor(args)` |
| `cmd_encrypt` | function | `cli/src/anna_cli/main.py:569` | `def cmd_encrypt(args)` |
| `cmd_index` | function | `cli/src/anna_cli/main.py:270` | `def cmd_index(args)` |
| `cmd_ipfs_add` | function | `cli/src/anna_cli/main.py:600` | `def cmd_ipfs_add(args)` |
| `cmd_ipfs_cat` | function | `cli/src/anna_cli/main.py:605` | `def cmd_ipfs_cat(args)` |
| `cmd_keys_generate` | function | `cli/src/anna_cli/main.py:559` | `def cmd_keys_generate(args)` |
| `cmd_magnet` | function | `cli/src/anna_cli/main.py:117` | `def cmd_magnet(args)` |
| `cmd_moderate_restore` | function | `cli/src/anna_cli/main.py:714` | `def cmd_moderate_restore(args)` |
| `cmd_moderate_withdraw` | function | `cli/src/anna_cli/main.py:706` | `def cmd_moderate_withdraw(args)` |
| `cmd_node_assign` | function | `cli/src/anna_cli/main.py:479` | `def cmd_node_assign(args)` |
| `cmd_node_init` | function | `cli/src/anna_cli/main.py:460` | `def cmd_node_init(args)` |
| `cmd_node_status` | function | `cli/src/anna_cli/main.py:513` | `def cmd_node_status(args)` |
| `cmd_publish` | function | `cli/src/anna_cli/main.py:138` | `def cmd_publish(args)` |
| `cmd_seed` | function | `cli/src/anna_cli/main.py:661` | `def cmd_seed(args)` |
| `cmd_torrent_create` | function | `cli/src/anna_cli/main.py:616` | `def cmd_torrent_create(args)` |
| `main` | function | `cli/src/anna_cli/main.py:936` | `def main(argv)` |
| `progress` | function | `cli/src/anna_cli/main.py:545` | `def progress(count)` |
| `Assignment` | class | `cli/src/anna_cli/node.py:87` | `class Assignment` |
| `NodeError` | class | `cli/src/anna_cli/node.py:37` | `class NodeError(ValueError)` |
| `NodeIdentity` | class | `cli/src/anna_cli/node.py:74` | `class NodeIdentity` |
| `NodeSpec` | class | `cli/src/anna_cli/node.py:81` | `class NodeSpec` |
| `_rarity_key` | function | `cli/src/anna_cli/node.py:215` | `def _rarity_key(assignment)` |
| `_unit` | function | `cli/src/anna_cli/node.py:170` | `def _unit(node_id, key)` |
| `_validate_node_id` | function | `cli/src/anna_cli/node.py:95` | `def _validate_node_id(value)` |
| `default_dir` | function | `cli/src/anna_cli/node.py:68` | `def default_dir()` |
| `fill` | function | `cli/src/anna_cli/node.py:219` | `def fill(assignments, node_id, quota)` |
| `format_size` | function | `cli/src/anna_cli/node.py:60` | `def format_size(value)` |
| `identity_path` | function | `cli/src/anna_cli/node.py:102` | `def identity_path(directory)` |
| `init_node` | function | `cli/src/anna_cli/node.py:110` | `def init_node(directory, quota)` |
| `load_identity` | function | `cli/src/anna_cli/node.py:129` | `def load_identity(directory)` |
| `load_manifest` | function | `cli/src/anna_cli/node.py:271` | `def load_manifest(directory)` |
| `load_nodes` | function | `cli/src/anna_cli/node.py:150` | `def load_nodes(path)` |
| `load_universe` | function | `cli/src/anna_cli/node.py:284` | `def load_universe(path, limit)` |
| `manifest_path` | function | `cli/src/anna_cli/node.py:106` | `def manifest_path(directory)` |
| `parse_size` | function | `cli/src/anna_cli/node.py:41` | `def parse_size(value)` |
| `plan` | function | `cli/src/anna_cli/node.py:193` | `def plan(torrents, nodes, replication)` |
| `rank_nodes` | function | `cli/src/anna_cli/node.py:185` | `def rank_nodes(key, nodes, replication)` |
| `rendezvous_score` | function | `cli/src/anna_cli/node.py:179` | `def rendezvous_score(node_id, key, weight)` |
| `write_manifest` | function | `cli/src/anna_cli/node.py:236` | `def write_manifest(directory, identity, selected, used)` |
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
| `_hash_pieces` | function | `cli/src/anna_cli/torrent.py:106` | `def _hash_pieces(root, files, piece_length)` |
| `build_magnet` | function | `cli/src/anna_cli/torrent.py:55` | `def build_magnet(info_hash, name, trackers, webseeds)` |
| `choose_piece_length` | function | `cli/src/anna_cli/torrent.py:73` | `def choose_piece_length(total)` |
| `collect_files` | function | `cli/src/anna_cli/torrent.py:82` | `def collect_files(root)` |
| `create_torrent` | function | `cli/src/anna_cli/torrent.py:128` | `def create_torrent(path)` |
| `is_local_url` | function | `cli/src/anna_cli/torrent.py:36` | `def is_local_url(url)` |
| `opener` | function | `cli/tests/test_aa_torrents.py:127` | `def opener(request, timeout)` |
| `test_build_and_lookup` | function | `cli/tests/test_aa_torrents.py:85` | `def test_build_and_lookup(tmp_path)` |
| `test_build_refuses_existing_without_force` | function | `cli/tests/test_aa_torrents.py:100` | `def test_build_refuses_existing_without_force(tmp_path)` |
| `test_load_torrents_keys_by_url_basename` | function | `cli/tests/test_aa_torrents.py:66` | `def test_load_torrents_keys_by_url_basename(tmp_path)` |
| `test_load_torrents_missing_file` | function | `cli/tests/test_aa_torrents.py:80` | `def test_load_torrents_missing_file(tmp_path)` |
| `test_load_torrents_reads_gzip` | function | `cli/tests/test_aa_torrents.py:74` | `def test_load_torrents_reads_gzip(tmp_path)` |
| `test_lookup_unresolved_torrent_has_no_magnet` | function | `cli/tests/test_aa_torrents.py:114` | `def test_lookup_unresolved_torrent_has_no_magnet(tmp_path)` |
| `test_lookup_without_index` | function | `cli/tests/test_aa_torrents.py:110` | `def test_lookup_without_index(tmp_path)` |
| `test_parse_record_wrapped_and_raw` | function | `cli/tests/test_aa_torrents.py:59` | `def test_parse_record_wrapped_and_raw()` |
| `test_sync_torrents` | function | `cli/tests/test_aa_torrents.py:124` | `def test_sync_torrents(tmp_path)` |
| `write_jsonl` | function | `cli/tests/test_aa_torrents.py:51` | `def write_jsonl(path)` |
| `write_torrents` | function | `cli/tests/test_aa_torrents.py:55` | `def write_torrents(path)` |
| `test_address_masks_to_160_bits` | function | `cli/tests/test_abi.py:56` | `def test_address_masks_to_160_bits()` |
| `test_create_collection_selector_matches_foundry` | function | `cli/tests/test_abi.py:22` | `def test_create_collection_selector_matches_foundry()` |
| `test_decode_address_from_topic` | function | `cli/tests/test_abi.py:51` | `def test_decode_address_from_topic()` |
| `test_encode_abi_mixed_head_and_tail` | function | `cli/tests/test_abi.py:37` | `def test_encode_abi_mixed_head_and_tail()` |
| `test_encode_abi_two_strings` | function | `cli/tests/test_abi.py:44` | `def test_encode_abi_two_strings()` |
| `test_publish_selector_matches_foundry` | function | `cli/tests/test_abi.py:11` | `def test_publish_selector_matches_foundry()` |
| `test_set_role_selector_matches_foundry` | function | `cli/tests/test_abi.py:26` | `def test_set_role_selector_matches_foundry()` |
| `test_string_roundtrip` | function | `cli/tests/test_abi.py:32` | `def test_string_roundtrip()` |
| `_aesgcm` | function | `cli/tests/test_ann1.py:22` | `def _aesgcm()` |
| `_build_share` | function | `cli/tests/test_ann1.py:57` | `def _build_share(root)` |
| `encrypt_bytes` | function | `cli/tests/test_ann1.py:28` | `def encrypt_bytes(data, master, label, base)` |
| `test_cli_decrypt_cap` | function | `cli/tests/test_ann1.py:92` | `def test_cli_decrypt_cap(tmp_path, capsys)` |
| `test_decrypt_share_keeps_blobs_when_asked` | function | `cli/tests/test_ann1.py:79` | `def test_decrypt_share_keeps_blobs_when_asked(tmp_path)` |
| `test_decrypt_share_rebuilds_the_tree` | function | `cli/tests/test_ann1.py:69` | `def test_decrypt_share_rebuilds_the_tree(tmp_path)` |
| `test_decrypt_share_rejects_a_wrong_key` | function | `cli/tests/test_ann1.py:86` | `def test_decrypt_share_rejects_a_wrong_key(tmp_path)` |
| `test_decrypt_share_rejects_an_ambiguous_blob` | function | `cli/tests/test_ann1.py:121` | `def test_decrypt_share_rejects_an_ambiguous_blob(tmp_path)` |
| `test_decrypts_the_node_vector` | function | `cli/tests/test_ann1.py:37` | `def test_decrypts_the_node_vector()` |
| `test_exact_chunk_boundary_and_empty_file` | function | `cli/tests/test_ann1.py:111` | `def test_exact_chunk_boundary_and_empty_file(tmp_path)` |
| `test_rejects_a_bad_header` | function | `cli/tests/test_ann1.py:52` | `def test_rejects_a_bad_header()` |
| `test_rejects_a_wrong_key` | function | `cli/tests/test_ann1.py:47` | `def test_rejects_a_wrong_key()` |
| `test_roundtrips_multi_chunk` | function | `cli/tests/test_ann1.py:41` | `def test_roundtrips_multi_chunk()` |
| `test_truncated_envelope_leaves_no_partial_file` | function | `cli/tests/test_ann1.py:100` | `def test_truncated_envelope_leaves_no_partial_file(tmp_path)` |
| `_random_value` | function | `cli/tests/test_bencode.py:41` | `def _random_value(rng, depth)` |
| `test_decode_only_raises_bencode_error_on_garbage` | function | `cli/tests/test_bencode.py:65` | `def test_decode_only_raises_bencode_error_on_garbage()` |
| `test_decode_rejects_malformed_input` | function | `cli/tests/test_bencode.py:32` | `def test_decode_rejects_malformed_input()` |
| `test_decode_reports_truncated_input` | function | `cli/tests/test_bencode.py:27` | `def test_decode_reports_truncated_input()` |
| `test_known_vectors` | function | `cli/tests/test_bencode.py:6` | `def test_known_vectors()` |
| `test_rejects_unsupported_types` | function | `cli/tests/test_bencode.py:21` | `def test_rejects_unsupported_types()` |
| `test_roundtrip` | function | `cli/tests/test_bencode.py:15` | `def test_roundtrip()` |
| `test_roundtrip_deterministic_fuzz` | function | `cli/tests/test_bencode.py:58` | `def test_roundtrip_deterministic_fuzz()` |
| `test_md5_from_metadata_cid` | function | `cli/tests/test_bridge.py:32` | `def test_md5_from_metadata_cid()` |
| `test_normalize_md5` | function | `cli/tests/test_bridge.py:8` | `def test_normalize_md5()` |
| `test_with_md5_appends_fragment` | function | `cli/tests/test_bridge.py:14` | `def test_with_md5_appends_fragment()` |
| `test_with_md5_keeps_other_fragment_params` | function | `cli/tests/test_bridge.py:18` | `def test_with_md5_keeps_other_fragment_params()` |
| `test_with_md5_rejects_empty_cid` | function | `cli/tests/test_bridge.py:27` | `def test_with_md5_rejects_empty_cid()` |
| `test_with_md5_replaces_existing_value` | function | `cli/tests/test_bridge.py:22` | `def test_with_md5_replaces_existing_value()` |
| `fake_opener` | function | `cli/tests/test_catalog.py:43` | `def fake_opener(payload, captured)` |
| `opener` | function | `cli/tests/test_catalog.py:46` | `def opener(request, timeout)` |
| `opener` | function | `cli/tests/test_catalog.py:96` | `def opener(request, timeout)` |
| `opener` | function | `cli/tests/test_catalog.py:169` | `def opener(request, timeout)` |
| `test_catalog_url_search_encodes_query` | function | `cli/tests/test_catalog.py:54` | `def test_catalog_url_search_encodes_query()` |
| `test_catalog_url_uses_rows_without_query` | function | `cli/tests/test_catalog.py:63` | `def test_catalog_url_uses_rows_without_query()` |
| `test_fetch_catalog_http_error` | function | `cli/tests/test_catalog.py:95` | `def test_fetch_catalog_http_error()` |
| `test_fetch_catalog_invalid_json` | function | `cli/tests/test_catalog.py:103` | `def test_fetch_catalog_invalid_json()` |
| `test_fetch_catalog_parses_rows` | function | `cli/tests/test_catalog.py:84` | `def test_fetch_catalog_parses_rows()` |
| `test_format_record` | function | `cli/tests/test_catalog.py:115` | `def test_format_record()` |
| `test_limits_are_clamped` | function | `cli/tests/test_catalog.py:67` | `def test_limits_are_clamped()` |
| `test_locate_archive_ranks_exact_and_flags_private` | function | `cli/tests/test_catalog.py:141` | `def test_locate_archive_ranks_exact_and_flags_private()` |
| `test_locate_archive_without_ocaid_skips_network` | function | `cli/tests/test_catalog.py:168` | `def test_locate_archive_without_ocaid_skips_network()` |
| `test_lookup_md5_uses_filter` | function | `cli/tests/test_catalog.py:108` | `def test_lookup_md5_uses_filter()` |
| `test_md5_filter_rejects_bad_value` | function | `cli/tests/test_catalog.py:79` | `def test_md5_filter_rejects_bad_value()` |
| `test_md5_filter_url` | function | `cli/tests/test_catalog.py:73` | `def test_md5_filter_url()` |
| `test_record_includes_bridge_fields` | function | `cli/tests/test_catalog.py:122` | `def test_record_includes_bridge_fields()` |
| `BroadcastRpc` | class | `cli/tests/test_chain.py:49` | `class BroadcastRpc` |
| `ReceiptRpc` | class | `cli/tests/test_chain.py:16` | `class ReceiptRpc` |
| `RevertedRpc` | class | `cli/tests/test_chain.py:28` | `class RevertedRpc` |
| `TxRpc` | class | `cli/tests/test_chain.py:33` | `class TxRpc` |
| `__init__` | method | `cli/tests/test_chain.py:17` | `def __init__(self, head)` |
| `__init__` | method | `cli/tests/test_chain.py:34` | `def __init__(self, base_fee)` |
| `__init__` | method | `cli/tests/test_chain.py:50` | `def __init__(self)` |
| `block_number` | method | `cli/tests/test_chain.py:24` | `def block_number(self)` |
| `call` | method | `cli/tests/test_chain.py:20` | `def call(self, method, params)` |
| `call` | method | `cli/tests/test_chain.py:29` | `def call(self, method, params)` |
| `call` | method | `cli/tests/test_chain.py:37` | `def call(self, method, params)` |
| `call` | method | `cli/tests/test_chain.py:53` | `def call(self, method, params)` |
| `chain_id` | method | `cli/tests/test_chain.py:45` | `def chain_id(self)` |
| `test_broadcast_raw_without_confirm` | function | `cli/tests/test_chain.py:101` | `def test_broadcast_raw_without_confirm()` |
| `test_build_transaction_eip1559` | function | `cli/tests/test_chain.py:69` | `def test_build_transaction_eip1559()` |
| `test_build_transaction_legacy` | function | `cli/tests/test_chain.py:78` | `def test_build_transaction_legacy()` |
| `test_sign_transaction_binds_chain_id` | function | `cli/tests/test_chain.py:84` | `def test_sign_transaction_binds_chain_id()` |
| `test_wait_receipt_reverted` | function | `cli/tests/test_chain.py:64` | `def test_wait_receipt_reverted()` |
| `test_wait_receipt_with_confirmations` | function | `cli/tests/test_chain.py:59` | `def test_wait_receipt_with_confirmations()` |
| `FakeRpc` | class | `cli/tests/test_cli.py:234` | `class FakeRpc` |
| `FakeRpc` | class | `cli/tests/test_cli.py:288` | `class FakeRpc` |
| `FakeRpc` | class | `cli/tests/test_cli.py:307` | `class FakeRpc` |
| `__init__` | method | `cli/tests/test_cli.py:235` | `def __init__(self, url)` |
| `__init__` | method | `cli/tests/test_cli.py:289` | `def __init__(self, url)` |
| `__init__` | method | `cli/tests/test_cli.py:308` | `def __init__(self, url)` |
| `block_number` | method | `cli/tests/test_cli.py:238` | `def block_number(self)` |
| `call` | method | `cli/tests/test_cli.py:292` | `def call(self, method, params)` |
| `call` | method | `cli/tests/test_cli.py:311` | `def call(self, method, params)` |
| `chain_id` | method | `cli/tests/test_cli.py:245` | `def chain_id(self)` |
| `chain_id` | method | `cli/tests/test_cli.py:321` | `def chain_id(self)` |
| `get_logs` | method | `cli/tests/test_cli.py:241` | `def get_logs(self, address, topics, start, end)` |
| `handler` | function | `cli/tests/test_cli.py:276` | `def handler(args, error)` |
| `test_broadcast_cli` | function | `cli/tests/test_cli.py:283` | `def test_broadcast_cli(monkeypatch, capsys)` |
| `test_catalog_search_prints_records` | function | `cli/tests/test_cli.py:135` | `def test_catalog_search_prints_records(capsys, monkeypatch)` |
| `test_catalog_torrents_sync` | function | `cli/tests/test_cli.py:196` | `def test_catalog_torrents_sync(capsys, monkeypatch, tmp_path)` |
| `test_exit_codes` | function | `cli/tests/test_cli.py:263` | `def test_exit_codes(monkeypatch)` |
| `test_index_checkpoint_resumes` | function | `cli/tests/test_cli.py:228` | `def test_index_checkpoint_resumes(monkeypatch, tmp_path, capsys)` |
| `test_index_without_addresses_fails` | function | `cli/tests/test_cli.py:45` | `def test_index_without_addresses_fails(capsys)` |
| `test_invalid_magnet_returns_error` | function | `cli/tests/test_cli.py:22` | `def test_invalid_magnet_returns_error(capsys)` |
| `test_keys_encrypt_decrypt_roundtrip` | function | `cli/tests/test_cli.py:50` | `def test_keys_encrypt_decrypt_roundtrip(tmp_path)` |
| `test_keys_generate_refuses_overwrite` | function | `cli/tests/test_cli.py:68` | `def test_keys_generate_refuses_overwrite(tmp_path)` |
| `test_magnet_command` | function | `cli/tests/test_cli.py:9` | `def test_magnet_command(capsys)` |
| `test_magnet_json` | function | `cli/tests/test_cli.py:15` | `def test_magnet_json(capsys)` |
| `test_publish_dry_run_embeds_md5` | function | `cli/tests/test_cli.py:165` | `def test_publish_dry_run_embeds_md5(capsys)` |
| `test_publish_dry_run_prints_calldata` | function | `cli/tests/test_cli.py:27` | `def test_publish_dry_run_prints_calldata(capsys)` |
| `test_publish_sign_only` | function | `cli/tests/test_cli.py:302` | `def test_publish_sign_only(monkeypatch, capsys)` |
| `test_publish_update_dry_run_uses_update_metadata` | function | `cli/tests/test_cli.py:121` | `def test_publish_update_dry_run_uses_update_metadata(capsys)` |
| `test_torrent_create_warns_on_local_tracker` | function | `cli/tests/test_cli.py:102` | `def test_torrent_create_warns_on_local_tracker(tmp_path, capsys)` |
| `test_torrent_create_writes_outputs` | function | `cli/tests/test_cli.py:74` | `def test_torrent_create_writes_outputs(tmp_path, capsys)` |
| `test_version_flag` | function | `cli/tests/test_cli.py:221` | `def test_version_flag(capsys)` |
| `_bad_alg` | function | `cli/tests/test_crypto.py:114` | `def _bad_alg(envelope)` |
| `_bad_version` | function | `cli/tests/test_crypto.py:110` | `def _bad_version(envelope)` |
| `_drop_recipients` | function | `cli/tests/test_crypto.py:90` | `def _drop_recipients(envelope)` |
| `_empty_recipients` | function | `cli/tests/test_crypto.py:94` | `def _empty_recipients(envelope)` |
| `_null_payload` | function | `cli/tests/test_crypto.py:98` | `def _null_payload(envelope)` |
| `_payload_without_data` | function | `cli/tests/test_crypto.py:102` | `def _payload_without_data(envelope)` |
| `_recipient_without_kem_ct` | function | `cli/tests/test_crypto.py:106` | `def _recipient_without_kem_ct(envelope)` |
| `identity` | function | `cli/tests/test_crypto.py:18` | `def identity()` |
| `test_container_rejects_bad_header` | function | `cli/tests/test_crypto.py:185` | `def test_container_rejects_bad_header(identity)` |
| `test_container_roundtrip_and_legacy_fallback` | function | `cli/tests/test_crypto.py:173` | `def test_container_roundtrip_and_legacy_fallback(identity)` |
| `test_envelope_is_self_describing` | function | `cli/tests/test_crypto.py:63` | `def test_envelope_is_self_describing(identity)` |
| `test_flipping_any_sealed_byte_is_rejected` | function | `cli/tests/test_crypto.py:145` | `def test_flipping_any_sealed_byte_is_rejected(identity, target)` |
| `test_malformed_envelopes_fail_cleanly` | function | `cli/tests/test_crypto.py:130` | `def test_malformed_envelopes_fail_cleanly(identity, mutate)` |
| `test_multi_recipient` | function | `cli/tests/test_crypto.py:28` | `def test_multi_recipient(identity)` |
| `test_non_object_envelope_rejected` | function | `cli/tests/test_crypto.py:139` | `def test_non_object_envelope_rejected(identity)` |
| `test_old_envelopes_without_kem_fields_still_decrypt` | function | `cli/tests/test_crypto.py:80` | `def test_old_envelopes_without_kem_fields_still_decrypt(identity)` |
| `test_rejects_unknown_kem_or_suite` | function | `cli/tests/test_crypto.py:69` | `def test_rejects_unknown_kem_or_suite(identity)` |
| `test_requires_recipient` | function | `cli/tests/test_crypto.py:58` | `def test_requires_recipient(identity)` |
| `test_roundtrip` | function | `cli/tests/test_crypto.py:22` | `def test_roundtrip(identity)` |
| `test_tampered_payload_rejected` | function | `cli/tests/test_crypto.py:42` | `def test_tampered_payload_rejected(identity)` |
| `test_tampered_recipient_list_rejected` | function | `cli/tests/test_crypto.py:51` | `def test_tampered_recipient_list_rejected(identity)` |
| `test_wrong_identity_rejected` | function | `cli/tests/test_crypto.py:36` | `def test_wrong_identity_rejected(identity)` |
| `Bad` | class | `cli/tests/test_doctor.py:44` | `class Bad` |
| `Good` | class | `cli/tests/test_doctor.py:40` | `class Good` |
| `block_number` | method | `cli/tests/test_doctor.py:41` | `def block_number(self)` |
| `block_number` | method | `cli/tests/test_doctor.py:45` | `def block_number(self)` |
| `test_cache_check` | function | `cli/tests/test_doctor.py:27` | `def test_cache_check(tmp_path, monkeypatch)` |
| `test_python_check` | function | `cli/tests/test_doctor.py:13` | `def test_python_check()` |
| `test_rpc_check` | function | `cli/tests/test_doctor.py:39` | `def test_rpc_check()` |
| `test_run_checks_with_rpc` | function | `cli/tests/test_doctor.py:52` | `def test_run_checks_with_rpc(tmp_path, monkeypatch)` |
| `test_secret_permissions` | function | `cli/tests/test_doctor.py:17` | `def test_secret_permissions(tmp_path)` |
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
| `test_dedupe_events_by_tx_and_log_index` | function | `cli/tests/test_index.py:124` | `def test_dedupe_events_by_tx_and_log_index()` |
| `test_member_roles_and_export` | function | `cli/tests/test_index.py:100` | `def test_member_roles_and_export()` |
| `test_merge_dedupes_and_folds_updates` | function | `cli/tests/test_index.py:82` | `def test_merge_dedupes_and_folds_updates()` |
| `test_reputation_counts` | function | `cli/tests/test_index.py:110` | `def test_reputation_counts()` |
| `test_restore_clears_withdrawn` | function | `cli/tests/test_index.py:95` | `def test_restore_clears_withdrawn()` |
| `_Handler` | class | `cli/tests/test_ipfs.py:10` | `class _Handler(BaseHTTPRequestHandler)` |
| `api` | function | `cli/tests/test_ipfs.py:53` | `def api(server)` |
| `do_POST` | method | `cli/tests/test_ipfs.py:11` | `def do_POST(self)` |
| `ipfs_server` | function | `cli/tests/test_ipfs.py:39` | `def ipfs_server()` |
| `log_message` | method | `cli/tests/test_ipfs.py:34` | `def log_message(self)` |
| `test_add_file_can_skip_verification` | function | `cli/tests/test_ipfs.py:85` | `def test_add_file_can_skip_verification(tmp_path, ipfs_server)` |
| `test_add_file_rejects_wrong_cid` | function | `cli/tests/test_ipfs.py:78` | `def test_add_file_rejects_wrong_cid(tmp_path, ipfs_server)` |
| `test_add_file_verifies_cid` | function | `cli/tests/test_ipfs.py:69` | `def test_add_file_verifies_cid(tmp_path, ipfs_server)` |
| `test_cat_from_apis_falls_back` | function | `cli/tests/test_ipfs.py:91` | `def test_cat_from_apis_falls_back(ipfs_server)` |
| `test_cat_from_apis_reports_failures` | function | `cli/tests/test_ipfs.py:97` | `def test_cat_from_apis_reports_failures(ipfs_server)` |
| `test_expected_raw_cid_v1_structure` | function | `cli/tests/test_ipfs.py:57` | `def test_expected_raw_cid_v1_structure()` |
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
| `test_cli_init_assign_status` | function | `cli/tests/test_node.py:153` | `def test_cli_init_assign_status(tmp_path, capsys)` |
| `test_fill_respects_quota_and_rarity` | function | `cli/tests/test_node.py:118` | `def test_fill_respects_quota_and_rarity()` |
| `test_fill_skips_items_that_do_not_fit` | function | `cli/tests/test_node.py:127` | `def test_fill_skips_items_that_do_not_fit()` |
| `test_format_size` | function | `cli/tests/test_node.py:55` | `def test_format_size()` |
| `test_init_and_load_identity` | function | `cli/tests/test_node.py:60` | `def test_init_and_load_identity(tmp_path)` |
| `test_load_identity_missing` | function | `cli/tests/test_node.py:71` | `def test_load_identity_missing(tmp_path)` |
| `test_load_nodes` | function | `cli/tests/test_node.py:76` | `def test_load_nodes(tmp_path)` |
| `test_manifest_roundtrip` | function | `cli/tests/test_node.py:134` | `def test_manifest_roundtrip(tmp_path)` |
| `test_parse_size` | function | `cli/tests/test_node.py:44` | `def test_parse_size()` |
| `test_plan_assigns_replicas` | function | `cli/tests/test_node.py:107` | `def test_plan_assigns_replicas()` |
| `test_plan_replication_clamped_to_nodes` | function | `cli/tests/test_node.py:113` | `def test_plan_replication_clamped_to_nodes()` |
| `test_rank_nodes_is_deterministic_and_distinct` | function | `cli/tests/test_node.py:92` | `def test_rank_nodes_is_deterministic_and_distinct()` |
| `test_weight_influences_top_choice` | function | `cli/tests/test_node.py:100` | `def test_weight_influences_top_choice()` |
| `universe` | function | `cli/tests/test_node.py:29` | `def universe(count)` |
| `context` | function | `cli/tests/test_publish_bdd.py:10` | `def context()` |
| `error_mentions_magnet` | function | `cli/tests/test_publish_bdd.py:71` | `def error_mentions_magnet(context)` |
| `exits_successfully` | function | `cli/tests/test_publish_bdd.py:56` | `def exits_successfully(context)` |
| `exits_with_error` | function | `cli/tests/test_publish_bdd.py:66` | `def exits_with_error(context)` |
| `output_has_selector` | function | `cli/tests/test_publish_bdd.py:61` | `def output_has_selector(context)` |
| `run_publish_dry_run` | function | `cli/tests/test_publish_bdd.py:28` | `def run_publish_dry_run(context, capsys)` |
| `run_publish_invalid` | function | `cli/tests/test_publish_bdd.py:46` | `def run_publish_invalid(context, capsys)` |
| `test_publish_dry_run` | function | `cli/tests/test_publish_bdd.py:18` | `def test_publish_dry_run()` |
| `test_publish_invalid_magnet` | function | `cli/tests/test_publish_bdd.py:23` | `def test_publish_invalid_magnet()` |
| `encode_info` | function | `cli/tests/test_torrent.py:38` | `def encode_info(info)` |
| `test_build_magnet_validates_hash` | function | `cli/tests/test_torrent.py:131` | `def test_build_magnet_validates_hash()` |
| `test_choose_piece_length_scales` | function | `cli/tests/test_torrent.py:123` | `def test_choose_piece_length_scales()` |
| `test_deterministic_for_same_content` | function | `cli/tests/test_torrent.py:78` | `def test_deterministic_for_same_content(tmp_path)` |
| `test_folder_torrent_sorts_and_spans_files` | function | `cli/tests/test_torrent.py:44` | `def test_folder_torrent_sorts_and_spans_files(tmp_path)` |
| `test_is_local_url` | function | `cli/tests/test_torrent.py:138` | `def test_is_local_url()` |
| `test_magnet_roundtrips_through_registry_parser` | function | `cli/tests/test_torrent.py:59` | `def test_magnet_roundtrips_through_registry_parser(tmp_path)` |
| `test_private_flag` | function | `cli/tests/test_torrent.py:87` | `def test_private_flag(tmp_path)` |
| `test_rejects_invalid_inputs` | function | `cli/tests/test_torrent.py:94` | `def test_rejects_invalid_inputs(tmp_path)` |
| `test_single_file_torrent` | function | `cli/tests/test_torrent.py:18` | `def test_single_file_torrent(tmp_path)` |
| `test_symlinks_are_not_shared` | function | `cli/tests/test_torrent.py:108` | `def test_symlinks_are_not_shared(tmp_path)` |
| `test_v1_infohash_matches_create_torrent_oracle` | function | `cli/tests/test_torrent.py:157` | `def test_v1_infohash_matches_create_torrent_oracle(tmp_path)` |
| `test_webseeds_land_in_metainfo_and_magnet` | function | `cli/tests/test_torrent.py:68` | `def test_webseeds_land_in_metainfo_and_magnet(tmp_path)` |
| `load` | function | `cli/tests/test_vectors.py:13` | `def load(name)` |
| `test_aes_256_gcm_nist` | function | `cli/tests/test_vectors.py:28` | `def test_aes_256_gcm_nist()` |
| `test_hkdf_sha256_rfc5869` | function | `cli/tests/test_vectors.py:17` | `def test_hkdf_sha256_rfc5869()` |
| `test_mlkem768_cctv` | function | `cli/tests/test_vectors.py:39` | `def test_mlkem768_cctv()` |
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

Next: [SYMBOLS_p2.md](SYMBOLS_p2.md)
