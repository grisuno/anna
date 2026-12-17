# Subsystem: anna_cli

## cli/src/anna_cli/__init__.py
- Layer: utility
- Language: py

## cli/src/anna_cli/abi.py
- Layer: utility
- Language: py
- Symbols:
  - `word` (function, line 8) `def word(value)`
  - `as_word` (function, line 12) `def as_word(value)`
  - `encode_string` (function, line 27) `def encode_string(value)`
  - `encode_abi` (function, line 33) `def encode_abi(types, values)`
  - `encode_call` (function, line 53) `def encode_call(signature)`
  - `read_word` (function, line 61) `def read_word(data, index)`
  - `decode_string` (function, line 65) `def decode_string(data, offset)`
  - `decode_address` (function, line 70) `def decode_address(topic)`
- Depends on: `cli/src/anna_cli/keccak.py`
- Imported by: `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`

## cli/src/anna_cli/bencode.py
- Layer: utility
- Language: py
- Symbols:
  - `BencodeError` (class, line 4) `class BencodeError(ValueError)`
  - `encode` (function, line 8) `def encode(value)`
  - `decode` (function, line 30) `def decode(data)`
  - `_decode` (function, line 37) `def _decode(data, offset)`
- Imported by: `cli/src/anna_cli/torrent.py`, `cli/tests/test_bencode.py`, `cli/tests/test_torrent.py`

## cli/src/anna_cli/chain.py
- Layer: utility
- Language: py
- Symbols:
  - `ChainError` (class, line 12) `class ChainError(RuntimeError)`
  - `load_key` (function, line 16) `def load_key(env)`
  - `address_of` (function, line 23) `def address_of(private_key)`
  - `wait_receipt` (function, line 29) `def wait_receipt(rpc, tx_hash, timeout)`
  - `_send` (function, line 41) `def _send(rpc, private_key, to, data, value, confirm)`
  - `send_call` (function, line 74) `def send_call(rpc, private_key, to, signature)`
  - `send_value` (function, line 86) `def send_value(rpc, private_key, to, amount_wei, confirm)`
  - `call_uint` (function, line 90) `def call_uint(rpc, to, signature)`
- Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/rpc.py`
- Imported by: `cli/src/anna_cli/main.py`

## cli/src/anna_cli/crypto.py
- Layer: utility
- Language: py
- Symbols:
  - `CryptoUnavailable` (class, line 12) `class CryptoUnavailable(RuntimeError)`
  - `_require` (function, line 16) `def _require()`
  - `b64e` (function, line 27) `def b64e(raw)`
  - `b64d` (function, line 31) `def b64d(text)`
  - `generate_identity` (function, line 35) `def generate_identity()`
  - `public_key_of` (function, line 46) `def public_key_of(identity)`
  - `secret_key_of` (function, line 50) `def secret_key_of(identity)`
  - `_derive` (function, line 54) `def _derive(shared_secret, kem_ciphertext)`
  - `_aad` (function, line 61) `def _aad(alg, recipients)`
  - `encrypt` (function, line 67) `def encrypt(plaintext, public_keys)`
  - `decrypt` (function, line 89) `def decrypt(envelope, secret_key)`
- Imported by: `cli/src/anna_cli/main.py`

## cli/src/anna_cli/events.py
- Layer: infrastructure
- Language: py
- Symbols:
  - `_topics` (function, line 27) `def _topics(log)`
  - `_data` (function, line 31) `def _data(log)`
  - `_hex` (function, line 36) `def _hex(raw)`
  - `_int` (function, line 40) `def _int(value)`
  - `_base` (function, line 48) `def _base(log, kind, name)`
  - `decode_registry_log` (function, line 58) `def decode_registry_log(log)`
  - `decode_collections_log` (function, line 92) `def decode_collections_log(log)`
  - `decode_log` (function, line 128) `def decode_log(log)`
- Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/keccak.py`
- Imported by: `cli/src/anna_cli/main.py`

## cli/src/anna_cli/index.py
- Layer: utility
- Language: py
- Symbols:
  - `Index` (class, line 10) `class Index`
  - `apply_event` (function, line 22) `def apply_event(index, event)`
  - `merge_events` (function, line 101) `def merge_events(events)`
  - `reputation` (function, line 109) `def reputation(index)`
  - `to_json` (function, line 125) `def to_json(index)`
  - `bucket` (function, line 112) `def bucket(address)`
- Depends on: `cli/src/anna_cli/pure.py`
- Imported by: `cli/src/anna_cli/main.py`

## cli/src/anna_cli/ipfs.py
- Layer: utility
- Language: py
- Symbols:
  - `IpfsError` (class, line 9) `class IpfsError(RuntimeError)`
  - `add_file` (function, line 13) `def add_file(api, path, timeout, pin)`
- Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_ipfs.py`

## cli/src/anna_cli/keccak.py
- Layer: utility
- Language: py
- Symbols:
  - `_rotl` (function, line 41) `def _rotl(value, shift)`
  - `_permute` (function, line 47) `def _permute(state)`
  - `keccak256` (function, line 67) `def keccak256(data)`
- Imported by: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_keccak.py`

## cli/src/anna_cli/magnet.py
- Layer: utility
- Language: py
- Symbols:
  - `MagnetError` (class, line 8) `class MagnetError(ValueError)`
  - `Magnet` (class, line 13) `class Magnet`
  - `_parse_xt` (function, line 26) `def _parse_xt(value)`
  - `parse_magnet` (function, line 53) `def parse_magnet(uri)`
  - `infohash_hex` (method, line 22) `def infohash_hex(self)`
- Imported by: `cli/src/anna_cli/main.py`

## cli/src/anna_cli/main.py
- Layer: utility
- Language: py
- Symbols:
  - `_write_secret` (function, line 47) `def _write_secret(path, text)`
  - `_require_address` (function, line 52) `def _require_address(value, env_name, label)`
  - `cmd_magnet` (function, line 59) `def cmd_magnet(args)`
  - `cmd_publish` (function, line 80) `def cmd_publish(args)`
  - `cmd_index` (function, line 155) `def cmd_index(args)`
  - `cmd_keys_generate` (function, line 188) `def cmd_keys_generate(args)`
  - `cmd_encrypt` (function, line 198) `def cmd_encrypt(args)`
  - `cmd_decrypt` (function, line 209) `def cmd_decrypt(args)`
  - `cmd_ipfs_add` (function, line 217) `def cmd_ipfs_add(args)`
  - `cmd_torrent_create` (function, line 222) `def cmd_torrent_create(args)`
  - `cmd_seed` (function, line 255) `def cmd_seed(args)`
  - `cmd_collections_create` (function, line 267) `def cmd_collections_create(args)`
  - `cmd_collections_grant` (function, line 281) `def cmd_collections_grant(args)`
  - `cmd_collections_archive` (function, line 292) `def cmd_collections_archive(args)`
  - `cmd_moderate_withdraw` (function, line 300) `def cmd_moderate_withdraw(args)`
  - `cmd_moderate_restore` (function, line 308) `def cmd_moderate_restore(args)`
  - `build_parser` (function, line 316) `def build_parser()`
  - `main` (function, line 441) `def main(argv)`
- Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/keccak.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/pure.py`, `cli/src/anna_cli/rpc.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`

## cli/src/anna_cli/pure.py
- Layer: utility
- Language: py
- Symbols:
  - `role_name` (function, line 1) `def role_name(role)`
  - `clamp` (function, line 11) `def clamp(value, low, high)`
- Imported by: `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`

## cli/src/anna_cli/rpc.py
- Layer: utility
- Language: py
- Symbols:
  - `RpcError` (class, line 9) `class RpcError(RuntimeError)`
  - `Rpc` (class, line 13) `class Rpc`
  - `__init__` (method, line 14) `def __init__(self, url, timeout)`
  - `call` (method, line 19) `def call(self, method, params)`
  - `block_number` (method, line 36) `def block_number(self)`
  - `chain_id` (method, line 39) `def chain_id(self)`
  - `get_logs` (method, line 42) `def get_logs(self, address, topics, from_block, to_block)`
  - `get_code` (method, line 55) `def get_code(self, address)`
- Imported by: `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`

## cli/src/anna_cli/seed.py
- Layer: data_access
- Language: py
- Symbols:
  - `SeedUnavailable` (class, line 7) `class SeedUnavailable(RuntimeError)`
  - `_libtorrent` (function, line 11) `def _libtorrent()`
  - `create_torrent` (function, line 19) `def create_torrent(path, trackers, webseeds)`
  - `seed_forever` (function, line 41) `def seed_forever(torrent_bytes, save_path)`
- Imported by: `cli/src/anna_cli/main.py`, `web/src/lib/torrent.ts`

## cli/src/anna_cli/torrent.py
- Layer: utility
- Language: py
- Symbols:
  - `TorrentError` (class, line 15) `class TorrentError(ValueError)`
  - `TorrentFile` (class, line 20) `class TorrentFile`
  - `CreatedTorrent` (class, line 26) `class CreatedTorrent`
  - `build_magnet` (function, line 36) `def build_magnet(info_hash, name, trackers)`
  - `choose_piece_length` (function, line 47) `def choose_piece_length(total)`
  - `collect_files` (function, line 56) `def collect_files(root)`
  - `_hash_pieces` (function, line 80) `def _hash_pieces(root, files, piece_length)`
  - `create_torrent` (function, line 102) `def create_torrent(path)`
- Depends on: `cli/src/anna_cli/bencode.py`
- Imported by: `cli/src/anna_cli/main.py`
