# cli/src/anna_cli

*Community 0 | 13 files | cohesion 0.95*

## Definition

This community groups 13 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 0.95). Central symbols: `ChainError`, `CryptoUnavailable`, `Index`, `IpfsError`, `Magnet`, `MagnetError`, `Rpc`, `RpcError`. Core file: `cli/src/anna_cli/main.py` (17 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/abi.py` | py | utility | 8 | no |
| `cli/src/anna_cli/chain.py` | py | utility | 8 | no |
| `cli/src/anna_cli/crypto.py` | py | utility | 11 | no |
| `cli/src/anna_cli/events.py` | py | infrastructure | 8 | no |
| `cli/src/anna_cli/index.py` | py | utility | 6 | no |
| `cli/src/anna_cli/ipfs.py` | py | utility | 2 | no |
| `cli/src/anna_cli/keccak.py` | py | utility | 3 | no |
| `cli/src/anna_cli/magnet.py` | py | utility | 5 | no |
| `cli/src/anna_cli/main.py` | py | utility | 17 | no |
| `cli/src/anna_cli/pure.py` | py | utility | 2 | no |
| `cli/src/anna_cli/rpc.py` | py | utility | 8 | no |
| `cli/tests/test_ipfs.py` | py | testing | 5 | no |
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
- `ChainError` (class, `cli/src/anna_cli/chain.py:12`) `class ChainError(RuntimeError)`
- `load_key` (function, `cli/src/anna_cli/chain.py:16`) `def load_key(env)`
- `address_of` (function, `cli/src/anna_cli/chain.py:23`) `def address_of(private_key)`
- `wait_receipt` (function, `cli/src/anna_cli/chain.py:29`) `def wait_receipt(rpc, tx_hash, timeout)`
- `_send` (function, `cli/src/anna_cli/chain.py:41`) `def _send(rpc, private_key, to, data, value, confirm)`
- `send_call` (function, `cli/src/anna_cli/chain.py:74`) `def send_call(rpc, private_key, to, signature)`
- `send_value` (function, `cli/src/anna_cli/chain.py:86`) `def send_value(rpc, private_key, to, amount_wei, confirm)`
- `call_uint` (function, `cli/src/anna_cli/chain.py:90`) `def call_uint(rpc, to, signature)`
- `CryptoUnavailable` (class, `cli/src/anna_cli/crypto.py:12`) `class CryptoUnavailable(RuntimeError)`
- `_require` (function, `cli/src/anna_cli/crypto.py:16`) `def _require()`
- `b64e` (function, `cli/src/anna_cli/crypto.py:27`) `def b64e(raw)`
- `b64d` (function, `cli/src/anna_cli/crypto.py:31`) `def b64d(text)`
- `generate_identity` (function, `cli/src/anna_cli/crypto.py:35`) `def generate_identity()`
- `public_key_of` (function, `cli/src/anna_cli/crypto.py:46`) `def public_key_of(identity)`
- `secret_key_of` (function, `cli/src/anna_cli/crypto.py:50`) `def secret_key_of(identity)`
- `_derive` (function, `cli/src/anna_cli/crypto.py:54`) `def _derive(shared_secret, kem_ciphertext)`
- `_aad` (function, `cli/src/anna_cli/crypto.py:61`) `def _aad(alg, recipients)`
- `encrypt` (function, `cli/src/anna_cli/crypto.py:67`) `def encrypt(plaintext, public_keys)`
- `decrypt` (function, `cli/src/anna_cli/crypto.py:89`) `def decrypt(envelope, secret_key)`
- `_topics` (function, `cli/src/anna_cli/events.py:27`) `def _topics(log)`
- `_data` (function, `cli/src/anna_cli/events.py:31`) `def _data(log)`
- `_hex` (function, `cli/src/anna_cli/events.py:36`) `def _hex(raw)`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 18
- Cross-boundary resolved imports (EXTRACTED): 1

## Connections

- [EXTRACTED] depends_on community 0 <-> 2 (strength 0.9): Extracted import edge crosses communities: cli/src/anna_cli/main.py imports cli/src/anna_cli/seed.py.
- [INFERRED] shares_context community 0 <-> 3 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli) and community 3 (gateway/src).
- [INFERRED] shares_context community 0 <-> 5 (strength 0.5): Inferred shared context (layer utility) with no import path between community 0 (cli/src/anna_cli) and community 5 (gateway/test).
- [INFERRED] shares_context community 0 <-> 6 (strength 0.5): Inferred shared context (language py) with no import path between community 0 (cli/src/anna_cli) and community 6 (orphans).
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/tests/test_ipfs.py reaches web/test/gateway.test.ts in 8 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/tests/test_keccak.py reaches web/test/gateway.test.ts in 8 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/src/anna_cli/abi.py reaches web/test/gateway.test.ts in 7 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/src/anna_cli/chain.py reaches web/test/gateway.test.ts in 7 hops.
- [INFERRED] bridges community 0 <-> 1 (strength 0.4): Inferred cross-community bridge: cli/src/anna_cli/crypto.py reaches web/test/gateway.test.ts in 7 hops.

## Risks

- [taint medium] `cli/src/anna_cli/ipfs.py` -> `cli/src/anna_cli/ipfs.py` via `urllib.request` (0 hops)
- [taint medium] `cli/src/anna_cli/rpc.py` -> `cli/src/anna_cli/rpc.py` via `urllib.request` (0 hops)

## Open Questions

- Why do 13 file(s) lack file-level docs (e.g. `cli/src/anna_cli/abi.py`)? What purpose do they serve?
- Is the dangerous import `urllib.request` in `cli/src/anna_cli/ipfs.py` still required, or can it be isolated?
- What would break if the most connected file in cli/src/anna_cli changed?
- Should cli/src/anna_cli be split, given cohesion 0.95?

## Sources

- `cli/src/anna_cli/abi.py`
- `cli/src/anna_cli/chain.py`
- `cli/src/anna_cli/crypto.py`
- `cli/src/anna_cli/events.py`
- `cli/src/anna_cli/index.py`
- `cli/src/anna_cli/ipfs.py`
- `cli/src/anna_cli/keccak.py`
- `cli/src/anna_cli/magnet.py`
- `cli/src/anna_cli/main.py`
- `cli/src/anna_cli/pure.py`
- `cli/src/anna_cli/rpc.py`
- `cli/tests/test_ipfs.py`
- `cli/tests/test_keccak.py`
