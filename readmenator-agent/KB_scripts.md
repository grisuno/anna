# Subsystem: scripts

## scripts/check_no_rce.py
- Layer: utility
- Language: py
- Symbols:
  - `main` (function, line 27) `def main()`

## scripts/demo_f0.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 13)
  - `deploy` (function, line 27)

## scripts/e2e_bootstrap_index.sh
- Doc: Bootstraps a download from the real on-chain index: publishes an entry with anna publish against...
- Layer: infrastructure
- Language: sh
- Symbols:
  - `cleanup` (function, line 27)

## scripts/e2e_browser.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 16)
  - `wait_rpc` (function, line 21)
  - `deploy` (function, line 30)

## scripts/e2e_ipfs_mirror_local.sh
- Doc: Prueba: 1) el gateway IPFS sirve como webseed (Range incluido), 2) failover daemon->mirror a...
- Layer: utility
- Language: sh
- Symbols:
  - `free_port` (function, line 9)
  - `rewrite` (function, line 61)

## scripts/e2e_local.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 15)
  - `wait_for_rpc` (function, line 20)
  - `deploy` (function, line 29)

## scripts/e2e_webseed_retry_local.sh
- Doc: Proves webseed failover in fetch_private: the torrent's url-list points at daemon A, --webseed...
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 21)

## scripts/e2e_webseed_rotation.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 17)
  - `rpc` (function, line 47)
  - `decode_ws` (function, line 63)
  - `wait_ws` (function, line 64)

## scripts/e2e_webseed_swap_local.sh
- Doc: Proves the client-side webseed hot-swap without cloudflared: aria2 starts downloading from...
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 20)
  - `rpc` (function, line 73)

## scripts/interop_crypto.sh
- Layer: utility
- Language: sh

## scripts/interop_torrent.sh
- Layer: utility
- Language: sh

## scripts/mutants.py
- Layer: utility
- Language: py
- Symbols:
  - `mutate` (function, line 36) `def mutate(source)`
  - `run_python` (function, line 48) `def run_python(project, test_file)`
  - `run_forge` (function, line 66) `def run_forge(project)`
  - `python_mutants` (function, line 80) `def python_mutants()`
  - `solidity_mutants` (function, line 111) `def solidity_mutants()`
  - `main` (function, line 144) `def main()`

## scripts/onion_up.sh
- Doc: Dedicated tor instance exposing local ports as onion services. usage: onion_up.sh <workdir>...
- Layer: utility
- Language: sh

## scripts/resilient_tracker.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 18)
  - `publish` (function, line 24)

## scripts/sandbox.sh
- Layer: utility
- Language: sh

## scripts/share_local.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 51)
  - `deploy` (function, line 77)
  - `write_metadata` (function, line 220)
  - `publish_entry` (function, line 243)
  - `write_share_json` (function, line 254)
  - `write_private_artifacts` (function, line 268)
