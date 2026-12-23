# API (page 1 of 2)
Pages: [API.md](API.md), [API_p2.md](API_p2.md)

## cli/src/anna_cli/aa_torrents.py
Depends on: `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/config.py`
Imported by: `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/main.py`, `cli/src/anna_cli/node.py`, `cli/tests/test_aa_torrents.py`, `cli/tests/test_config.py`, `cli/tests/test_node.py`
- `cache_dir` (function) `cli/src/anna_cli/aa_torrents.py:73` `def cache_dir()`
- `torrents_json_path` (function) `cli/src/anna_cli/aa_torrents.py:86` `def torrents_json_path()`
- `offsets_index_path` (function) `cli/src/anna_cli/aa_torrents.py:90` `def offsets_index_path()`
- `sync_torrents` (function) `cli/src/anna_cli/aa_torrents.py:94` `def sync_torrents()`
- `load_torrents` (function) `cli/src/anna_cli/aa_torrents.py:124` `def load_torrents(path)`
- `parse_record` (function) `cli/src/anna_cli/aa_torrents.py:179` `def parse_record(payload)`
- `build_index` (function) `cli/src/anna_cli/aa_torrents.py:202` `def build_index(source, db_path)`
- `lookup` (function) `cli/src/anna_cli/aa_torrents.py:277` `def lookup(md5)`
- `print_matches` (function) `cli/src/anna_cli/aa_torrents.py:317` `def print_matches(matches, out)`
- `extract_verified` (function) `cli/src/anna_cli/aa_torrents.py:337` `def extract_verified(container, matches, md5, filesize, out)` -- Pull the file at a byte offset out of a container and verify its md5.

## cli/src/anna_cli/abi.py
Depends on: `cli/src/anna_cli/keccak.py`
Imported by: `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`
- `word` (function) `cli/src/anna_cli/abi.py:8` `def word(value)`
- `as_word` (function) `cli/src/anna_cli/abi.py:12` `def as_word(value)`
- `encode_string` (function) `cli/src/anna_cli/abi.py:27` `def encode_string(value)`
- `encode_abi` (function) `cli/src/anna_cli/abi.py:33` `def encode_abi(types, values)`
- `encode_call` (function) `cli/src/anna_cli/abi.py:53` `def encode_call(signature)`
- `read_word` (function) `cli/src/anna_cli/abi.py:61` `def read_word(data, index)`
- `decode_string` (function) `cli/src/anna_cli/abi.py:65` `def decode_string(data, offset)`
- `decode_address` (function) `cli/src/anna_cli/abi.py:70` `def decode_address(topic)`

## cli/src/anna_cli/ann1.py
Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_ann1.py`
- `key_from_b64url` (function) `cli/src/anna_cli/ann1.py:41` `def key_from_b64url(value)`
- `derive_key` (function) `cli/src/anna_cli/ann1.py:52` `def derive_key(master, label)`
- `decrypt_bytes` (function) `cli/src/anna_cli/ann1.py:61` `def decrypt_bytes(data, key)`
- `decrypt_file` (function) `cli/src/anna_cli/ann1.py:83` `def decrypt_file(src, dst, master, label)`
- `decrypt_share` (function) `cli/src/anna_cli/ann1.py:125` `def decrypt_share(in_dir, out_dir, master, keep_blobs)`

## cli/src/anna_cli/bencode.py
Imported by: `cli/src/anna_cli/torrent.py`, `cli/tests/test_bencode.py`, `cli/tests/test_torrent.py`
- `encode` (function) `cli/src/anna_cli/bencode.py:8` `def encode(value)`
- `decode` (function) `cli/src/anna_cli/bencode.py:30` `def decode(data)`

## cli/src/anna_cli/bridge.py
Imported by: `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/main.py`
- `normalize_md5` (function) `cli/src/anna_cli/bridge.py:13` `def normalize_md5(value)`
- `with_md5` (function) `cli/src/anna_cli/bridge.py:20` `def with_md5(metadata_cid, md5)` -- Attach the catalog md5 to a metadata URI as a query-style fragment.
- `md5_from_metadata_cid` (function) `cli/src/anna_cli/bridge.py:36` `def md5_from_metadata_cid(metadata_cid)`

## cli/src/anna_cli/catalog.py
Imported by: `cli/src/anna_cli/main.py`
- `CatalogRecord.to_dict` (method) `cli/src/anna_cli/catalog.py:46` `def to_dict(self)`
- `normalize_query` (function) `cli/src/anna_cli/catalog.py:61` `def normalize_query(query)`
- `normalize_limit` (function) `cli/src/anna_cli/catalog.py:65` `def normalize_limit(limit)`
- `normalize_offset` (function) `cli/src/anna_cli/catalog.py:69` `def normalize_offset(offset)`
- `catalog_url` (function) `cli/src/anna_cli/catalog.py:77` `def catalog_url(query)`
- `md5_filter_url` (function) `cli/src/anna_cli/catalog.py:97` `def md5_filter_url(md5)`
- `record_from_row` (function) `cli/src/anna_cli/catalog.py:166` `def record_from_row(row)`
- `parse_payload` (function) `cli/src/anna_cli/catalog.py:185` `def parse_payload(payload)`
- `fetch_catalog` (function) `cli/src/anna_cli/catalog.py:200` `def fetch_catalog(query)`
- `lookup_md5` (function) `cli/src/anna_cli/catalog.py:224` `def lookup_md5(md5)`
- `archive_metadata_url` (function) `cli/src/anna_cli/catalog.py:239` `def archive_metadata_url(ocaid)`
- `archive_item_url` (function) `cli/src/anna_cli/catalog.py:243` `def archive_item_url(ocaid)`
- `locate_archive` (function) `cli/src/anna_cli/catalog.py:247` `def locate_archive(record)`
- `format_record` (function) `cli/src/anna_cli/catalog.py:289` `def format_record(record)`
- `format_detail` (function) `cli/src/anna_cli/catalog.py:298` `def format_detail(record)`

## cli/src/anna_cli/chain.py
Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/rpc.py`
Imported by: `cli/src/anna_cli/main.py`
- `load_key` (function) `cli/src/anna_cli/chain.py:16` `def load_key(env)`
- `address_of` (function) `cli/src/anna_cli/chain.py:23` `def address_of(private_key)`
- `wait_receipt` (function) `cli/src/anna_cli/chain.py:29` `def wait_receipt(rpc, tx_hash, timeout, confirmations, finalized)`
- `build_transaction` (function) `cli/src/anna_cli/chain.py:56` `def build_transaction(rpc, private_key, to, data, value)`
- `sign_transaction` (function) `cli/src/anna_cli/chain.py:81` `def sign_transaction(private_key, transaction)`
- `broadcast_raw` (function) `cli/src/anna_cli/chain.py:91` `def broadcast_raw(rpc, raw, confirm, confirmations, finalized)`
- `send_call` (function) `cli/src/anna_cli/chain.py:122` `def send_call(rpc, private_key, to, signature)`
- `sign_call` (function) `cli/src/anna_cli/chain.py:134` `def sign_call(rpc, private_key, to, signature)`
- `send_value` (function) `cli/src/anna_cli/chain.py:146` `def send_value(rpc, private_key, to, amount_wei, confirm)`
- `call_uint` (function) `cli/src/anna_cli/chain.py:150` `def call_uint(rpc, to, signature)`

## cli/src/anna_cli/completions.py
Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_completions.py`
- `command_tree` (function) `cli/src/anna_cli/completions.py:8` `def command_tree(parser)`
- `bash_completion` (function) `cli/src/anna_cli/completions.py:25` `def bash_completion(parser)`
- `zsh_completion` (function) `cli/src/anna_cli/completions.py:43` `def zsh_completion(parser)`

## cli/src/anna_cli/config.py
Imported by: `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/main.py`
- `config_path` (function) `cli/src/anna_cli/config.py:9` `def config_path()`
- `load_config` (function) `cli/src/anna_cli/config.py:25` `def load_config(path)`
- `text` (function) `cli/src/anna_cli/config.py:38` `def text(name)`

## cli/src/anna_cli/crypto.py
Imported by: `cli/src/anna_cli/main.py`
- `b64e` (function) `cli/src/anna_cli/crypto.py:34` `def b64e(raw)`
- `b64d` (function) `cli/src/anna_cli/crypto.py:38` `def b64d(text)`
- `generate_identity` (function) `cli/src/anna_cli/crypto.py:42` `def generate_identity()`
- `public_key_of` (function) `cli/src/anna_cli/crypto.py:53` `def public_key_of(identity)`
- `secret_key_of` (function) `cli/src/anna_cli/crypto.py:57` `def secret_key_of(identity)`
- `hkdf_sha256` (function) `cli/src/anna_cli/crypto.py:61` `def hkdf_sha256(ikm, salt, info, length)`
- `aes_gcm_encrypt` (function) `cli/src/anna_cli/crypto.py:66` `def aes_gcm_encrypt(key, nonce, data, aad)`
- `aes_gcm_decrypt` (function) `cli/src/anna_cli/crypto.py:71` `def aes_gcm_decrypt(key, nonce, data, aad)`
- `encrypt` (function) `cli/src/anna_cli/crypto.py:86` `def encrypt(plaintext, public_keys)`
- `decrypt` (function) `cli/src/anna_cli/crypto.py:110` `def decrypt(envelope, secret_key)`
- `pack_envelope` (function) `cli/src/anna_cli/crypto.py:151` `def pack_envelope(envelope)`
- `unpack_envelope` (function) `cli/src/anna_cli/crypto.py:161` `def unpack_envelope(data)` -- Read the versioned binary container, or a legacy bare-JSON envelope.

## cli/src/anna_cli/doctor.py
Depends on: `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/node.py`
Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_doctor.py`
- `check_python` (function) `cli/src/anna_cli/doctor.py:26` `def check_python(minimum)`
- `check_optional` (function) `cli/src/anna_cli/doctor.py:32` `def check_optional(module, extra)`
- `check_secret` (function) `cli/src/anna_cli/doctor.py:38` `def check_secret(path)`
- `check_cache` (function) `cli/src/anna_cli/doctor.py:46` `def check_cache(path)`
- `check_rpc` (function) `cli/src/anna_cli/doctor.py:55` `def check_rpc(url, rpc_factory)`
- `run_checks` (function) `cli/src/anna_cli/doctor.py:63` `def run_checks(rpc_url, rpc_factory)`

## cli/src/anna_cli/events.py
Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/keccak.py`
Imported by: `cli/src/anna_cli/main.py`
- `decode_registry_log` (function) `cli/src/anna_cli/events.py:58` `def decode_registry_log(log)`
- `decode_collections_log` (function) `cli/src/anna_cli/events.py:92` `def decode_collections_log(log)`
- `decode_log` (function) `cli/src/anna_cli/events.py:128` `def decode_log(log)`

## cli/src/anna_cli/index.py
Depends on: `cli/src/anna_cli/pure.py`
Imported by: `cli/src/anna_cli/main.py`
- `apply_event` (function) `cli/src/anna_cli/index.py:22` `def apply_event(index, event)`
- `dedupe_events` (function) `cli/src/anna_cli/index.py:101` `def dedupe_events(events)` -- Drop repeated logs by (tx, logIndex), keeping the first occurrence.
- `merge_events` (function) `cli/src/anna_cli/index.py:120` `def merge_events(events)`
- `reputation` (function) `cli/src/anna_cli/index.py:128` `def reputation(index)`
- `bucket` (function) `cli/src/anna_cli/index.py:131` `def bucket(address)`
- `to_json` (function) `cli/src/anna_cli/index.py:144` `def to_json(index)`

## cli/src/anna_cli/ipfs.py
Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_ipfs.py`
- `expected_raw_cid_v1` (function) `cli/src/anna_cli/ipfs.py:20` `def expected_raw_cid_v1(data)` -- CIDv1 for a single raw block (files up to the default chunk size).
- `cat_file` (function) `cli/src/anna_cli/ipfs.py:38` `def cat_file(api, cid, timeout)`
- `cat_from_apis` (function) `cli/src/anna_cli/ipfs.py:43` `def cat_from_apis(apis, cid, timeout)`
- `add_file` (function) `cli/src/anna_cli/ipfs.py:53` `def add_file(api, path, timeout, pin, verify)`
- `add_to_apis` (function) `cli/src/anna_cli/ipfs.py:97` `def add_to_apis(apis, path, timeout, pin, verify)` -- Pin the same file on every API and require them to agree on the CID.

## cli/src/anna_cli/keccak.py
Imported by: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_keccak.py`
- `keccak256` (function) `cli/src/anna_cli/keccak.py:67` `def keccak256(data)`

## cli/src/anna_cli/magnet.py
Imported by: `cli/src/anna_cli/main.py`
- `Magnet.infohash_hex` (method) `cli/src/anna_cli/magnet.py:22` `def infohash_hex(self)`
- `parse_magnet` (function) `cli/src/anna_cli/magnet.py:53` `def parse_magnet(uri)`

## cli/src/anna_cli/main.py
Depends on: `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/completions.py`, `cli/src/anna_cli/config.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/keccak.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/node.py`, `cli/src/anna_cli/pure.py`, `cli/src/anna_cli/rpc.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`
- `cmd_magnet` (function) `cli/src/anna_cli/main.py:120` `def cmd_magnet(args)`
- `cmd_publish` (function) `cli/src/anna_cli/main.py:141` `def cmd_publish(args)`
- `cmd_index` (function) `cli/src/anna_cli/main.py:273` `def cmd_index(args)`
- `cmd_catalog_search` (function) `cli/src/anna_cli/main.py:329` `def cmd_catalog_search(args)`
- `cmd_catalog_show` (function) `cli/src/anna_cli/main.py:354` `def cmd_catalog_show(args)`
- `cmd_catalog_locate` (function) `cli/src/anna_cli/main.py:371` `def cmd_catalog_locate(args)`
- `cmd_broadcast` (function) `cli/src/anna_cli/main.py:434` `def cmd_broadcast(args)`
- `cmd_doctor` (function) `cli/src/anna_cli/main.py:447` `def cmd_doctor(args)`
- `cmd_node_init` (function) `cli/src/anna_cli/main.py:464` `def cmd_node_init(args)`
- `cmd_node_assign` (function) `cli/src/anna_cli/main.py:483` `def cmd_node_assign(args)`
- `cmd_completions` (function) `cli/src/anna_cli/main.py:517` `def cmd_completions(args)`
- `cmd_node_run` (function) `cli/src/anna_cli/main.py:525` `def cmd_node_run(args)`
- `cmd_node_status` (function) `cli/src/anna_cli/main.py:532` `def cmd_node_status(args)`
- `cmd_catalog_extract` (function) `cli/src/anna_cli/main.py:556` `def cmd_catalog_extract(args)`
- `cmd_catalog_torrents_sync` (function) `cli/src/anna_cli/main.py:585` `def cmd_catalog_torrents_sync(args)`
- `cmd_catalog_torrents_index` (function) `cli/src/anna_cli/main.py:592` `def cmd_catalog_torrents_index(args)`
- `progress` (function) `cli/src/anna_cli/main.py:593` `def progress(count)`
- `cmd_keys_generate` (function) `cli/src/anna_cli/main.py:607` `def cmd_keys_generate(args)`
- `cmd_encrypt` (function) `cli/src/anna_cli/main.py:617` `def cmd_encrypt(args)`
- `cmd_decrypt` (function) `cli/src/anna_cli/main.py:628` `def cmd_decrypt(args)`
- `cmd_decrypt_cap` (function) `cli/src/anna_cli/main.py:636` `def cmd_decrypt_cap(args)`
- `cmd_ipfs_add` (function) `cli/src/anna_cli/main.py:648` `def cmd_ipfs_add(args)`
- `cmd_ipfs_cat` (function) `cli/src/anna_cli/main.py:654` `def cmd_ipfs_cat(args)`
- `cmd_torrent_create` (function) `cli/src/anna_cli/main.py:665` `def cmd_torrent_create(args)`
- `cmd_seed` (function) `cli/src/anna_cli/main.py:710` `def cmd_seed(args)`
- `cmd_collections_create` (function) `cli/src/anna_cli/main.py:731` `def cmd_collections_create(args)`
- `cmd_collections_grant` (function) `cli/src/anna_cli/main.py:749` `def cmd_collections_grant(args)`
- `cmd_collections_archive` (function) `cli/src/anna_cli/main.py:759` `def cmd_collections_archive(args)`
- `cmd_moderate_withdraw` (function) `cli/src/anna_cli/main.py:766` `def cmd_moderate_withdraw(args)`
- `cmd_moderate_restore` (function) `cli/src/anna_cli/main.py:773` `def cmd_moderate_restore(args)`
- `build_parser` (function) `cli/src/anna_cli/main.py:780` `def build_parser()`
- `main` (function) `cli/src/anna_cli/main.py:1026` `def main(argv)`

## cli/src/anna_cli/node.py
Depends on: `cli/src/anna_cli/aa_torrents.py`
Imported by: `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_node.py`
- `parse_size` (function) `cli/src/anna_cli/node.py:43` `def parse_size(value)`
- `format_size` (function) `cli/src/anna_cli/node.py:62` `def format_size(value)`
- `default_dir` (function) `cli/src/anna_cli/node.py:70` `def default_dir()`
- `identity_path` (function) `cli/src/anna_cli/node.py:104` `def identity_path(directory)`
- `manifest_path` (function) `cli/src/anna_cli/node.py:108` `def manifest_path(directory)`
- `init_node` (function) `cli/src/anna_cli/node.py:112` `def init_node(directory, quota)`
- `load_identity` (function) `cli/src/anna_cli/node.py:131` `def load_identity(directory)`
- `load_nodes` (function) `cli/src/anna_cli/node.py:152` `def load_nodes(path)`
- `rendezvous_score` (function) `cli/src/anna_cli/node.py:181` `def rendezvous_score(node_id, key, weight)`
- `rank_nodes` (function) `cli/src/anna_cli/node.py:187` `def rank_nodes(key, nodes, replication)`
- `plan` (function) `cli/src/anna_cli/node.py:195` `def plan(torrents, nodes, replication)`
- `fill` (function) `cli/src/anna_cli/node.py:221` `def fill(assignments, node_id, quota)`
- `write_manifest` (function) `cli/src/anna_cli/node.py:238` `def write_manifest(directory, identity, selected, used)`
- `load_manifest` (function) `cli/src/anna_cli/node.py:273` `def load_manifest(directory)`
- `load_universe` (function) `cli/src/anna_cli/node.py:286` `def load_universe(path, limit)`
- `NodeRequestHandler.log_message` (method) `cli/src/anna_cli/node.py:301` `def log_message(self, fmt)`
- `NodeRequestHandler.do_GET` (method) `cli/src/anna_cli/node.py:319` `def do_GET(self)`
- `make_node_server` (function) `cli/src/anna_cli/node.py:369` `def make_node_server(directory, host, port, storage)`
- `run_node` (function) `cli/src/anna_cli/node.py:384` `def run_node(directory, host, port, storage)`

## cli/src/anna_cli/pure.py
Imported by: `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`
- `role_name` (function) `cli/src/anna_cli/pure.py:1` `def role_name(role)`
- `clamp` (function) `cli/src/anna_cli/pure.py:11` `def clamp(value, low, high)`

## cli/src/anna_cli/rpc.py
Imported by: `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_cli.py`
- `Rpc.__init__` (method) `cli/src/anna_cli/rpc.py:14` `def __init__(self, url, timeout)`
- `Rpc.call` (method) `cli/src/anna_cli/rpc.py:19` `def call(self, method, params)`
- `Rpc.block_number` (method) `cli/src/anna_cli/rpc.py:36` `def block_number(self)`
- `Rpc.chain_id` (method) `cli/src/anna_cli/rpc.py:39` `def chain_id(self)`
- `Rpc.get_logs` (method) `cli/src/anna_cli/rpc.py:42` `def get_logs(self, address, topics, from_block, to_block)`
- `Rpc.get_code` (method) `cli/src/anna_cli/rpc.py:55` `def get_code(self, address)`

## cli/src/anna_cli/seed.py
Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_seed.py`, `web/src/lib/torrent.ts`
- `create_torrent` (function) `cli/src/anna_cli/seed.py:19` `def create_torrent(path, trackers, webseeds)`
- `seed_forever` (function) `cli/src/anna_cli/seed.py:41` `def seed_forever(torrent_bytes, save_path)`
- `make_seed_session` (function) `cli/src/anna_cli/seed.py:53` `def make_seed_session(settings)` -- Session with DHT, LSD and port mapping on, so a seeder is discoverable.
- `resume_file` (function) `cli/src/anna_cli/seed.py:65` `def resume_file(resume_dir, info_hash)`
- `seed_persistent` (function) `cli/src/anna_cli/seed.py:69` `def seed_persistent(torrent_bytes, save_path, resume_dir, settings, poll, iterations)` -- Seed and keep fastresume data, reloading it on the next start.

## cli/src/anna_cli/torrent.py
Depends on: `cli/src/anna_cli/bencode.py`
Imported by: `cli/src/anna_cli/main.py`
- `is_local_url` (function) `cli/src/anna_cli/torrent.py:36` `def is_local_url(url)`
- `build_magnet` (function) `cli/src/anna_cli/torrent.py:55` `def build_magnet(info_hash, name, trackers, webseeds)`
- `choose_piece_length` (function) `cli/src/anna_cli/torrent.py:73` `def choose_piece_length(total)`
- `collect_files` (function) `cli/src/anna_cli/torrent.py:82` `def collect_files(root)`
- `create_torrent` (function) `cli/src/anna_cli/torrent.py:128` `def create_torrent(path)`

## cli/src/anna_cli/transport.py
Imported by: `cli/tests/test_transport.py`
- `Transport.dial` (method) `cli/src/anna_cli/transport.py:11` `def dial(self, host, port)`
- `ClearnetTransport.__init__` (method) `cli/src/anna_cli/transport.py:16` `def __init__(self, timeout)`
- `ClearnetTransport.dial` (method) `cli/src/anna_cli/transport.py:19` `def dial(self, host, port)`
- `SamTransport.__init__` (method) `cli/src/anna_cli/transport.py:28` `def __init__(self, sam_host, sam_port, session_id, destination, timeout)`
- `SamTransport.dial` (method) `cli/src/anna_cli/transport.py:76` `def dial(self, host, port)`

## contracts/lib/forge-std/scripts/vm.py
- `main` (function) `contracts/lib/forge-std/scripts/vm.py:31` `def main()`
- `memory_to_calldata` (function) `contracts/lib/forge-std/scripts/vm.py:97` `def memory_to_calldata(m)`
- `update_interface_ids` (function) `contracts/lib/forge-std/scripts/vm.py:112` `def update_interface_ids(safe, unsafe)`
- `CmpCheatcode.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:131` `def __init__(self, cheatcode)`
- `cmp_cheatcode` (function) `contracts/lib/forge-std/scripts/vm.py:144` `def cmp_cheatcode(a, b)`
- `prefix_with_group_headers` (function) `contracts/lib/forge-std/scripts/vm.py:157` `def prefix_with_group_headers(cheats)`
- `group` (function) `contracts/lib/forge-std/scripts/vm.py:172` `def group(s)`
- `Function.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:209` `def __init__(self, id, description, declaration, visibility, mutability, signature, selector, selector_bytes)`
- `Function.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:230` `def from_dict(d)`
- `Cheatcode.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:249` `def __init__(self, func, group, status, safety)`
- `Cheatcode.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:256` `def from_dict(d)`
- `Error.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:270` `def __init__(self, name, description, declaration)`
- `Error.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:276` `def from_dict(d)`
- `Event.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:285` `def __init__(self, name, description, declaration)`
- `Event.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:291` `def from_dict(d)`
- `EnumVariant.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:299` `def __init__(self, name, description)`
- `Enum.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:309` `def __init__(self, name, description, variants)`
- `Enum.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:315` `def from_dict(d)`
- `StructField.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:328` `def __init__(self, name, ty, description)`
- `Struct.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:339` `def __init__(self, name, description, fields)`
- `Struct.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:345` `def from_dict(d)`
- `Cheatcodes.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:360` `def __init__(self, errors, events, enums, structs, cheatcodes)`
- `Cheatcodes.from_dict` (method) `contracts/lib/forge-std/scripts/vm.py:375` `def from_dict(d)`
- `Cheatcodes.from_json` (method) `contracts/lib/forge-std/scripts/vm.py:385` `def from_json(s)`
- `Cheatcodes.from_json_file` (method) `contracts/lib/forge-std/scripts/vm.py:389` `def from_json_file(file_path)`
- `ItemOrder.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:405` `def __init__(self, list)`
- `ItemOrder.get_list` (method) `contracts/lib/forge-std/scripts/vm.py:411` `def get_list(self)`
- `ItemOrder.default` (method) `contracts/lib/forge-std/scripts/vm.py:415` `def default()`
- `CheatcodesPrinter.__init__` (method) `contracts/lib/forge-std/scripts/vm.py:443` `def __init__(self, buffer, prelude, spdx_identifier, solidity_requirement, block_doc_style, indent_level...`
- `CheatcodesPrinter.finish` (method) `contracts/lib/forge-std/scripts/vm.py:473` `def finish(self)`
- `CheatcodesPrinter.p_contract` (method) `contracts/lib/forge-std/scripts/vm.py:478` `def p_contract(self, contract, name, inherits)`
- `CheatcodesPrinter.p_prelude` (method) `contracts/lib/forge-std/scripts/vm.py:512` `def p_prelude(self, contract)`
- `CheatcodesPrinter.p_errors` (method) `contracts/lib/forge-std/scripts/vm.py:525` `def p_errors(self, errors)`
- `CheatcodesPrinter.p_error` (method) `contracts/lib/forge-std/scripts/vm.py:529` `def p_error(self, error)`
- `CheatcodesPrinter.p_events` (method) `contracts/lib/forge-std/scripts/vm.py:533` `def p_events(self, events)`
- `CheatcodesPrinter.p_event` (method) `contracts/lib/forge-std/scripts/vm.py:537` `def p_event(self, event)`
- `CheatcodesPrinter.p_enums` (method) `contracts/lib/forge-std/scripts/vm.py:541` `def p_enums(self, enums)`
- `CheatcodesPrinter.p_enum` (method) `contracts/lib/forge-std/scripts/vm.py:545` `def p_enum(self, enum)`
- `CheatcodesPrinter.p_enum_variants` (method) `contracts/lib/forge-std/scripts/vm.py:551` `def p_enum_variants(self, variants)`
- `CheatcodesPrinter.p_structs` (method) `contracts/lib/forge-std/scripts/vm.py:562` `def p_structs(self, structs)`
- `CheatcodesPrinter.p_struct` (method) `contracts/lib/forge-std/scripts/vm.py:566` `def p_struct(self, struct)`
- `CheatcodesPrinter.p_struct_fields` (method) `contracts/lib/forge-std/scripts/vm.py:572` `def p_struct_fields(self, fields)`
- `CheatcodesPrinter.p_struct_field` (method) `contracts/lib/forge-std/scripts/vm.py:576` `def p_struct_field(self, field)`
- `CheatcodesPrinter.p_functions` (method) `contracts/lib/forge-std/scripts/vm.py:580` `def p_functions(self, cheatcodes)`
- `CheatcodesPrinter.p_function` (method) `contracts/lib/forge-std/scripts/vm.py:584` `def p_function(self, func)`

## deploy/cloudflared_tunnel.sh
- `cleanup` (function) `deploy/cloudflared_tunnel.sh:21`

## gateway/src/bridge.ts
Depends on: `gateway/src/abi.ts`, `gateway/src/entries.ts`
Imported by: `gateway/src/index.ts`, `gateway/test/bridge.test.ts`
- `normalizeMd5` (function) `gateway/src/bridge.ts:15`
- `value` (function) `gateway/src/bridge.ts:16`
- `md5FromMetadataCid` (function) `gateway/src/bridge.ts:20`
- `parseMd5List` (function) `gateway/src/bridge.ts:29`
- `groupEntriesByMd5` (function) `gateway/src/bridge.ts:39`
- `availabilityFor` (function) `gateway/src/bridge.ts:49`
- `registrySnapshot` (function) `gateway/src/bridge.ts:60`

## gateway/src/catalog.ts
Imported by: `gateway/src/index.ts`, `gateway/test/catalog.test.ts`
- `normalizeCatalogQuery` (function) `gateway/src/catalog.ts:36`
- `normalizeCatalogLimit` (function) `gateway/src/catalog.ts:40`
- `normalizeCatalogOffset` (function) `gateway/src/catalog.ts:46`
- `catalogUrl` (function) `gateway/src/catalog.ts:52`
- `text` (function) `gateway/src/catalog.ts:70`
- `integer` (function) `gateway/src/catalog.ts:74`
- `parseCatalog` (function) `gateway/src/catalog.ts:78`
- `fetchCatalog` (function) `gateway/src/catalog.ts:114`
- `catalogTtl` (function) `gateway/src/catalog.ts:128`

## gateway/src/chain.ts
Imported by: `gateway/src/index.ts`
- `publicClient` (function) `gateway/src/chain.ts:18`
- `cacheTtl` (function) `gateway/src/chain.ts:22`

## gateway/src/ens.ts
Imported by: `gateway/src/index.ts`, `gateway/test/ens.test.ts`
- `normalizeEnsName` (function) `gateway/src/ens.ts:8`
- `resolveGatewayUrl` (function) `gateway/src/ens.ts:17`

## gateway/src/entries.ts
Depends on: `gateway/src/abi.ts`
Imported by: `gateway/src/bridge.ts`, `gateway/src/index.ts`, `gateway/test/entries.test.ts`
- `normalizeLimit` (function) `gateway/src/entries.ts:17`
- `filterEntries` (function) `gateway/src/entries.ts:23`
- `fetchEntries` (function) `gateway/src/entries.ts:33`

## gateway/src/tracker-protocol.ts
Imported by: `gateway/src/index.ts`, `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`
- `text` (function) `gateway/src/tracker-protocol.ts:30`
- `signal` (function) `gateway/src/tracker-protocol.ts:34`
- `parseTrackerMessage` (function) `gateway/src/tracker-protocol.ts:49`
- `chooseTargets` (function) `gateway/src/tracker-protocol.ts:88`
- `isOriginAllowed` (function) `gateway/src/tracker-protocol.ts:103`

## gateway/src/tracker.ts
Depends on: `gateway/src/tracker-protocol.ts`
Imported by: `gateway/test/tracker.test.ts`
- `TrackerRoom.constructor` (method) `gateway/src/tracker.ts:12`
- `TrackerRoom.fetch` (method) `gateway/src/tracker.ts:17`
- `TrackerRoom.webSocketMessage` (method) `gateway/src/tracker.ts:30`
- `TrackerRoom.webSocketClose` (method) `gateway/src/tracker.ts:85`
- `TrackerRoom.peerIdOf` (method) `gateway/src/tracker.ts:91`
- `TrackerRoom.infoHashOf` (method) `gateway/src/tracker.ts:95`
- `TrackerRoom.attachmentOf` (method) `gateway/src/tracker.ts:99`
- `TrackerRoom.send` (method) `gateway/src/tracker.ts:103`

## gateway/src/ui.ts
Imported by: `gateway/src/index.ts`, `gateway/test/ui.test.ts`
- `cell` (function) `gateway/src/ui.ts:104`
- `magnetFor` (function) `gateway/src/ui.ts:111`
- `short` (function) `gateway/src/ui.ts:120`
- `load` (function) `gateway/src/ui.ts:126`

## indexer/src/events.ts
Imported by: `indexer/src/scan.ts`, `indexer/test/events.test.ts`
- `base` (function) `indexer/src/events.ts:49`
- `decodeRegistryLog` (function) `indexer/src/events.ts:58`
- `decodeCollectionsLog` (function) `indexer/src/events.ts:110`
- `IndexBuilder.fromDocument` (method) `indexer/src/events.ts:220`
- `IndexBuilder.apply` (method) `indexer/src/events.ts:233`
- `IndexBuilder.toDocument` (method) `indexer/src/events.ts:325`
- `bucket` (function) `indexer/src/events.ts:329`

## indexer/src/scan.ts
Depends on: `indexer/src/events.ts`
Imported by: `indexer/src/worker.ts`, `indexer/test/scan.test.ts`
- `viemScanClient` (function) `indexer/src/scan.ts:26`
- `scanOnce` (function) `indexer/src/scan.ts:42`
- `previous` (function) `indexer/src/scan.ts:55`

## indexer/src/worker.ts
Depends on: `indexer/src/scan.ts`
- `scheduled` (method) `indexer/src/worker.ts:6`
- `fetch` (method) `indexer/src/worker.ts:20`

## indexer/test/events.test.ts
Depends on: `indexer/src/events.ts`
- `INFOHASH` (function) `indexer/test/events.test.ts:10`
- `COLLECTION` (function) `indexer/test/events.test.ts:11`
- `ALICE` (function) `indexer/test/events.test.ts:12`
- `BOB` (function) `indexer/test/events.test.ts:13`
- `log` (function) `indexer/test/events.test.ts:15`
- `event` (function) `indexer/test/events.test.ts:98`
- `populated` (function) `indexer/test/events.test.ts:105`

## scripts/check_no_rce.py
- `main` (function) `scripts/check_no_rce.py:27` `def main()`

## scripts/demo_f0.sh
- `cleanup` (function) `scripts/demo_f0.sh:13`
- `deploy` (function) `scripts/demo_f0.sh:27`

## scripts/e2e_bootstrap_index.sh
- `cleanup` (function) `scripts/e2e_bootstrap_index.sh:27`

## scripts/e2e_browser.sh
- `cleanup` (function) `scripts/e2e_browser.sh:16`
- `wait_rpc` (function) `scripts/e2e_browser.sh:21`
- `deploy` (function) `scripts/e2e_browser.sh:30`

## scripts/e2e_ipfs_mirror_local.sh
- `free_port` (function) `scripts/e2e_ipfs_mirror_local.sh:9`
- `rewrite` (function) `scripts/e2e_ipfs_mirror_local.sh:61`

## scripts/e2e_local.sh
- `cleanup` (function) `scripts/e2e_local.sh:15`
- `wait_for_rpc` (function) `scripts/e2e_local.sh:20`
- `deploy` (function) `scripts/e2e_local.sh:29`

## scripts/e2e_webseed_retry_local.sh
- `cleanup` (function) `scripts/e2e_webseed_retry_local.sh:21`

## scripts/e2e_webseed_rotation.sh
- `cleanup` (function) `scripts/e2e_webseed_rotation.sh:17`
- `rpc` (function) `scripts/e2e_webseed_rotation.sh:47`
- `decode_ws` (function) `scripts/e2e_webseed_rotation.sh:63`
- `wait_ws` (function) `scripts/e2e_webseed_rotation.sh:64`

## scripts/e2e_webseed_swap_local.sh
- `cleanup` (function) `scripts/e2e_webseed_swap_local.sh:20`
- `rpc` (function) `scripts/e2e_webseed_swap_local.sh:73`

## scripts/mutants.py
- `mutate` (function) `scripts/mutants.py:36` `def mutate(source)`
- `run_python` (function) `scripts/mutants.py:48` `def run_python(project, test_file)`
- `run_forge` (function) `scripts/mutants.py:66` `def run_forge(project)`
- `python_mutants` (function) `scripts/mutants.py:80` `def python_mutants()`
- `solidity_mutants` (function) `scripts/mutants.py:111` `def solidity_mutants()`
- `main` (function) `scripts/mutants.py:144` `def main()`

## scripts/resilient_tracker.sh
- `cleanup` (function) `scripts/resilient_tracker.sh:18`
- `publish` (function) `scripts/resilient_tracker.sh:24`

## scripts/share_local.sh
- `cleanup` (function) `scripts/share_local.sh:51`
- `deploy` (function) `scripts/share_local.sh:77`
- `write_metadata` (function) `scripts/share_local.sh:220`
- `publish_entry` (function) `scripts/share_local.sh:243`
- `write_share_json` (function) `scripts/share_local.sh:254`
- `write_private_artifacts` (function) `scripts/share_local.sh:268`

## web/src/App.tsx
Depends on: `web/src/components/CatalogPanel.tsx`, `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/PrivatePanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/useWallet.ts`
- `App` (function) `web/src/App.tsx:15`
- `openDownload` (function) `web/src/App.tsx:20`

## web/src/components/CatalogPanel.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/gateway.ts`, `web/src/lib/magnet.ts`
Imported by: `web/src/App.tsx`
- `sizeLabel` (function) `web/src/components/CatalogPanel.tsx:8`
- `CatalogPanel` (function) `web/src/components/CatalogPanel.tsx:15`
- `load` (function) `web/src/components/CatalogPanel.tsx:27`

## web/src/components/CollectionsPanel.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/contracts.ts`, `web/src/lib/gateway.ts`, `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `CollectionsPanel` (function) `web/src/components/CollectionsPanel.tsx:9`
- `run` (function) `web/src/components/CollectionsPanel.tsx:48`
- `create` (function) `web/src/components/CollectionsPanel.tsx:62`
- `grant` (function) `web/src/components/CollectionsPanel.tsx:72`
- `archive` (function) `web/src/components/CollectionsPanel.tsx:82`

## web/src/components/DownloadPanel.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/crypto.ts`, `web/src/lib/files.ts`, `web/src/lib/storage.ts`, `web/src/lib/torrent.ts`
Imported by: `web/src/App.tsx`
- `DownloadPanel` (function) `web/src/components/DownloadPanel.tsx:9`
- `start` (function) `web/src/components/DownloadPanel.tsx:26`
- `addTorrentFile` (function) `web/src/components/DownloadPanel.tsx:35`
- `save` (function) `web/src/components/DownloadPanel.tsx:46`
- `decryptFile` (function) `web/src/components/DownloadPanel.tsx:55`

## web/src/components/IdentityPanel.tsx
Depends on: `web/src/lib/crypto.ts`, `web/src/lib/files.ts`, `web/src/lib/storage.ts`
Imported by: `web/src/App.tsx`
- `IdentityPanel` (function) `web/src/components/IdentityPanel.tsx:6`
- `create` (function) `web/src/components/IdentityPanel.tsx:10`
- `remove` (function) `web/src/components/IdentityPanel.tsx:17`
- `exportIdentity` (function) `web/src/components/IdentityPanel.tsx:22`
- `importIdentity` (function) `web/src/components/IdentityPanel.tsx:30`

## web/src/components/IndexBrowser.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/gateway.ts`, `web/src/lib/magnet.ts`
Imported by: `web/src/App.tsx`
- `IndexBrowser` (function) `web/src/components/IndexBrowser.tsx:6`


Next: [API_p2.md](API_p2.md)
