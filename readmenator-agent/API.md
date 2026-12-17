# API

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

## cli/src/anna_cli/bencode.py
Imported by: `cli/src/anna_cli/torrent.py`, `cli/tests/test_bencode.py`, `cli/tests/test_torrent.py`
- `encode` (function) `cli/src/anna_cli/bencode.py:8` `def encode(value)`
- `decode` (function) `cli/src/anna_cli/bencode.py:30` `def decode(data)`

## cli/src/anna_cli/chain.py
Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/rpc.py`
Imported by: `cli/src/anna_cli/main.py`
- `load_key` (function) `cli/src/anna_cli/chain.py:16` `def load_key(env)`
- `address_of` (function) `cli/src/anna_cli/chain.py:23` `def address_of(private_key)`
- `wait_receipt` (function) `cli/src/anna_cli/chain.py:29` `def wait_receipt(rpc, tx_hash, timeout)`
- `send_call` (function) `cli/src/anna_cli/chain.py:74` `def send_call(rpc, private_key, to, signature)`
- `send_value` (function) `cli/src/anna_cli/chain.py:86` `def send_value(rpc, private_key, to, amount_wei, confirm)`
- `call_uint` (function) `cli/src/anna_cli/chain.py:90` `def call_uint(rpc, to, signature)`

## cli/src/anna_cli/crypto.py
Imported by: `cli/src/anna_cli/main.py`
- `b64e` (function) `cli/src/anna_cli/crypto.py:27` `def b64e(raw)`
- `b64d` (function) `cli/src/anna_cli/crypto.py:31` `def b64d(text)`
- `generate_identity` (function) `cli/src/anna_cli/crypto.py:35` `def generate_identity()`
- `public_key_of` (function) `cli/src/anna_cli/crypto.py:46` `def public_key_of(identity)`
- `secret_key_of` (function) `cli/src/anna_cli/crypto.py:50` `def secret_key_of(identity)`
- `encrypt` (function) `cli/src/anna_cli/crypto.py:67` `def encrypt(plaintext, public_keys)`
- `decrypt` (function) `cli/src/anna_cli/crypto.py:89` `def decrypt(envelope, secret_key)`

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
- `merge_events` (function) `cli/src/anna_cli/index.py:101` `def merge_events(events)`
- `reputation` (function) `cli/src/anna_cli/index.py:109` `def reputation(index)`
- `bucket` (function) `cli/src/anna_cli/index.py:112` `def bucket(address)`
- `to_json` (function) `cli/src/anna_cli/index.py:125` `def to_json(index)`

## cli/src/anna_cli/ipfs.py
Imported by: `cli/src/anna_cli/main.py`, `cli/tests/test_ipfs.py`
- `add_file` (function) `cli/src/anna_cli/ipfs.py:13` `def add_file(api, path, timeout, pin)`

## cli/src/anna_cli/keccak.py
Imported by: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/main.py`, `cli/tests/test_keccak.py`
- `keccak256` (function) `cli/src/anna_cli/keccak.py:67` `def keccak256(data)`

## cli/src/anna_cli/magnet.py
Imported by: `cli/src/anna_cli/main.py`
- `Magnet.infohash_hex` (method) `cli/src/anna_cli/magnet.py:22` `def infohash_hex(self)`
- `parse_magnet` (function) `cli/src/anna_cli/magnet.py:53` `def parse_magnet(uri)`

## cli/src/anna_cli/main.py
Depends on: `cli/src/anna_cli/abi.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/events.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/keccak.py`, `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/pure.py`, `cli/src/anna_cli/rpc.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`
- `cmd_magnet` (function) `cli/src/anna_cli/main.py:59` `def cmd_magnet(args)`
- `cmd_publish` (function) `cli/src/anna_cli/main.py:80` `def cmd_publish(args)`
- `cmd_index` (function) `cli/src/anna_cli/main.py:155` `def cmd_index(args)`
- `cmd_keys_generate` (function) `cli/src/anna_cli/main.py:188` `def cmd_keys_generate(args)`
- `cmd_encrypt` (function) `cli/src/anna_cli/main.py:198` `def cmd_encrypt(args)`
- `cmd_decrypt` (function) `cli/src/anna_cli/main.py:209` `def cmd_decrypt(args)`
- `cmd_ipfs_add` (function) `cli/src/anna_cli/main.py:217` `def cmd_ipfs_add(args)`
- `cmd_torrent_create` (function) `cli/src/anna_cli/main.py:222` `def cmd_torrent_create(args)`
- `cmd_seed` (function) `cli/src/anna_cli/main.py:255` `def cmd_seed(args)`
- `cmd_collections_create` (function) `cli/src/anna_cli/main.py:267` `def cmd_collections_create(args)`
- `cmd_collections_grant` (function) `cli/src/anna_cli/main.py:281` `def cmd_collections_grant(args)`
- `cmd_collections_archive` (function) `cli/src/anna_cli/main.py:292` `def cmd_collections_archive(args)`
- `cmd_moderate_withdraw` (function) `cli/src/anna_cli/main.py:300` `def cmd_moderate_withdraw(args)`
- `cmd_moderate_restore` (function) `cli/src/anna_cli/main.py:308` `def cmd_moderate_restore(args)`
- `build_parser` (function) `cli/src/anna_cli/main.py:316` `def build_parser()`
- `main` (function) `cli/src/anna_cli/main.py:441` `def main(argv)`

## cli/src/anna_cli/pure.py
Imported by: `cli/src/anna_cli/index.py`, `cli/src/anna_cli/main.py`
- `role_name` (function) `cli/src/anna_cli/pure.py:1` `def role_name(role)`
- `clamp` (function) `cli/src/anna_cli/pure.py:11` `def clamp(value, low, high)`

## cli/src/anna_cli/rpc.py
Imported by: `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/main.py`
- `Rpc.__init__` (method) `cli/src/anna_cli/rpc.py:14` `def __init__(self, url, timeout)`
- `Rpc.call` (method) `cli/src/anna_cli/rpc.py:19` `def call(self, method, params)`
- `Rpc.block_number` (method) `cli/src/anna_cli/rpc.py:36` `def block_number(self)`
- `Rpc.chain_id` (method) `cli/src/anna_cli/rpc.py:39` `def chain_id(self)`
- `Rpc.get_logs` (method) `cli/src/anna_cli/rpc.py:42` `def get_logs(self, address, topics, from_block, to_block)`
- `Rpc.get_code` (method) `cli/src/anna_cli/rpc.py:55` `def get_code(self, address)`

## cli/src/anna_cli/seed.py
Imported by: `cli/src/anna_cli/main.py`, `web/src/lib/torrent.ts`
- `create_torrent` (function) `cli/src/anna_cli/seed.py:19` `def create_torrent(path, trackers, webseeds)`
- `seed_forever` (function) `cli/src/anna_cli/seed.py:41` `def seed_forever(torrent_bytes, save_path)`

## cli/src/anna_cli/torrent.py
Depends on: `cli/src/anna_cli/bencode.py`
Imported by: `cli/src/anna_cli/main.py`
- `build_magnet` (function) `cli/src/anna_cli/torrent.py:36` `def build_magnet(info_hash, name, trackers)`
- `choose_piece_length` (function) `cli/src/anna_cli/torrent.py:47` `def choose_piece_length(total)`
- `collect_files` (function) `cli/src/anna_cli/torrent.py:56` `def collect_files(root)`
- `create_torrent` (function) `cli/src/anna_cli/torrent.py:102` `def create_torrent(path)`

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

## gateway/src/chain.ts
Imported by: `gateway/src/index.ts`
- `publicClient` (function) `gateway/src/chain.ts:15`
- `cacheTtl` (function) `gateway/src/chain.ts:19`

## gateway/src/ens.ts
Imported by: `gateway/src/index.ts`, `gateway/test/ens.test.ts`
- `normalizeEnsName` (function) `gateway/src/ens.ts:8`
- `resolveGatewayUrl` (function) `gateway/src/ens.ts:17`

## gateway/src/entries.ts
Depends on: `gateway/src/abi.ts`
Imported by: `gateway/src/index.ts`, `gateway/test/entries.test.ts`
- `normalizeLimit` (function) `gateway/src/entries.ts:17`
- `filterEntries` (function) `gateway/src/entries.ts:23`
- `fetchEntries` (function) `gateway/src/entries.ts:33`

## gateway/src/tracker-protocol.ts
Imported by: `gateway/src/tracker.ts`, `gateway/test/tracker-protocol.test.ts`
- `text` (function) `gateway/src/tracker-protocol.ts:30`
- `signal` (function) `gateway/src/tracker-protocol.ts:34`
- `parseTrackerMessage` (function) `gateway/src/tracker-protocol.ts:49`
- `chooseTargets` (function) `gateway/src/tracker-protocol.ts:88`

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
- `short` (function) `gateway/src/ui.ts:111`
- `load` (function) `gateway/src/ui.ts:117`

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

## scripts/e2e_browser.sh
- `cleanup` (function) `scripts/e2e_browser.sh:16`
- `wait_rpc` (function) `scripts/e2e_browser.sh:21`
- `deploy` (function) `scripts/e2e_browser.sh:30`

## scripts/e2e_local.sh
- `cleanup` (function) `scripts/e2e_local.sh:15`
- `wait_for_rpc` (function) `scripts/e2e_local.sh:20`
- `deploy` (function) `scripts/e2e_local.sh:29`

## scripts/mutants.py
- `mutate` (function) `scripts/mutants.py:36` `def mutate(source)`
- `run_python` (function) `scripts/mutants.py:48` `def run_python(project, test_file)`
- `run_forge` (function) `scripts/mutants.py:66` `def run_forge(project)`
- `python_mutants` (function) `scripts/mutants.py:80` `def python_mutants()`
- `solidity_mutants` (function) `scripts/mutants.py:111` `def solidity_mutants()`
- `main` (function) `scripts/mutants.py:144` `def main()`

## web/src/App.tsx
Depends on: `web/src/components/CollectionsPanel.tsx`, `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/useWallet.ts`
- `App` (function) `web/src/App.tsx:13`
- `openDownload` (function) `web/src/App.tsx:18`

## web/src/components/CollectionsPanel.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/contracts.ts`, `web/src/lib/gateway.ts`, `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `CollectionsPanel` (function) `web/src/components/CollectionsPanel.tsx:9`
- `run` (function) `web/src/components/CollectionsPanel.tsx:48`
- `create` (function) `web/src/components/CollectionsPanel.tsx:62`
- `grant` (function) `web/src/components/CollectionsPanel.tsx:72`
- `archive` (function) `web/src/components/CollectionsPanel.tsx:82`

## web/src/components/DownloadPanel.tsx
Depends on: `web/src/lib/crypto.ts`, `web/src/lib/files.ts`, `web/src/lib/storage.ts`, `web/src/lib/torrent.ts`
Imported by: `web/src/App.tsx`
- `DownloadPanel` (function) `web/src/components/DownloadPanel.tsx:8`
- `start` (function) `web/src/components/DownloadPanel.tsx:25`
- `save` (function) `web/src/components/DownloadPanel.tsx:34`
- `decryptFile` (function) `web/src/components/DownloadPanel.tsx:43`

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

## web/src/components/SeedPanel.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/contracts.ts`, `web/src/lib/crypto.ts`, `web/src/lib/magnet.ts`, `web/src/lib/torrent.ts`, `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `SeedPanel` (function) `web/src/components/SeedPanel.tsx:11`
- `start` (function) `web/src/components/SeedPanel.tsx:21`
- `publish` (function) `web/src/components/SeedPanel.tsx:49`

## web/src/components/WalletBar.tsx
Depends on: `web/src/lib/config.ts`, `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `WalletBar` (function) `web/src/components/WalletBar.tsx:5`

## web/src/lib/config.ts
Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/gateway.ts`, `web/vite.config.ts`
- `defaultGateway` (function) `web/src/lib/config.ts:13`
- `GATEWAY_URL` (function) `web/src/lib/config.ts:19`
- `REGISTRY_ADDRESS` (function) `web/src/lib/config.ts:23`
- `COLLECTIONS_ADDRESS` (function) `web/src/lib/config.ts:26`
- `ZERO_COLLECTION` (function) `web/src/lib/config.ts:32`

## web/src/lib/crypto.ts
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/test/crypto.test.ts`, `web/test/interop.test.ts`
- `toBase64` (function) `web/src/lib/crypto.ts:28`
- `fromBase64` (function) `web/src/lib/crypto.ts:34`
- `generateIdentity` (function) `web/src/lib/crypto.ts:41`
- `toBytes` (function) `web/src/lib/crypto.ts:51`
- `publicKeyOf` (function) `web/src/lib/crypto.ts:57`
- `secretKeyOf` (function) `web/src/lib/crypto.ts:61`
- `parsePublicKeys` (function) `web/src/lib/crypto.ts:65`
- `deriveKey` (function) `web/src/lib/crypto.ts:77`
- `aesEncrypt` (function) `web/src/lib/crypto.ts:95`
- `aesDecrypt` (function) `web/src/lib/crypto.ts:110`
- `aad` (function) `web/src/lib/crypto.ts:125`
- `encrypt` (function) `web/src/lib/crypto.ts:133`
- `decrypt` (function) `web/src/lib/crypto.ts:170`

## web/src/lib/files.ts
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`, `web/src/lib/torrent.ts`, `web/test/files.test.ts`
- `safeFileName` (function) `web/src/lib/files.ts:1`
- `downloadBlob` (function) `web/src/lib/files.ts:8`

## web/src/lib/gateway.ts
Depends on: `web/src/lib/config.ts`
Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/IndexBrowser.tsx`, `web/test/gateway.test.ts`
- `getJson` (function) `web/src/lib/gateway.ts:27`
- `getEntries` (function) `web/src/lib/gateway.ts:33`
- `getCollections` (function) `web/src/lib/gateway.ts:39`
- `getMembers` (function) `web/src/lib/gateway.ts:44`

## web/src/lib/magnet.ts
Imported by: `web/src/components/IndexBrowser.tsx`, `web/src/components/SeedPanel.tsx`, `web/test/magnet.test.ts`
- `registryInfohash` (function) `web/src/lib/magnet.ts:1`
- `magnetFromInfohash` (function) `web/src/lib/magnet.ts:8`
- `infohashFromMagnet` (function) `web/src/lib/magnet.ts:25`
- `trackerUrlFor` (function) `web/src/lib/magnet.ts:43`

## web/src/lib/storage.ts
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/IdentityPanel.tsx`
- `loadIdentity` (function) `web/src/lib/storage.ts:5`
- `saveIdentity` (function) `web/src/lib/storage.ts:15`
- `clearIdentity` (function) `web/src/lib/storage.ts:19`

## web/src/lib/torrent.ts
Depends on: `cli/src/anna_cli/seed.py`, `web/src/lib/files.ts`
Imported by: `web/src/components/DownloadPanel.tsx`, `web/src/components/SeedPanel.tsx`
- `torrentClient` (function) `web/src/lib/torrent.ts:7`
- `seedFile` (function) `web/src/lib/torrent.ts:20`
- `snapshot` (function) `web/src/lib/torrent.ts:38`
- `addMagnet` (function) `web/src/lib/torrent.ts:49`
- `saveTorrentFile` (function) `web/src/lib/torrent.ts:53`

## web/src/lib/useWallet.ts
Depends on: `web/src/lib/wallet.ts`
Imported by: `web/src/App.tsx`
- `useWallet` (function) `web/src/lib/useWallet.ts:12`

## web/src/lib/wallet.ts
Imported by: `web/src/components/CollectionsPanel.tsx`, `web/src/components/SeedPanel.tsx`, `web/src/components/WalletBar.tsx`, `web/src/lib/useWallet.ts`
- `injectedProvider` (function) `web/src/lib/wallet.ts:12`
- `provider` (function) `web/src/lib/wallet.ts:13`
- `connectWallet` (function) `web/src/lib/wallet.ts:18`
- `accounts` (function) `web/src/lib/wallet.ts:20`
- `sendTransaction` (function) `web/src/lib/wallet.ts:25`
- `switchChain` (function) `web/src/lib/wallet.ts:30`
