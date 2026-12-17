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

## scripts/e2e_browser.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 16)
  - `wait_rpc` (function, line 21)
  - `deploy` (function, line 30)

## scripts/e2e_local.sh
- Layer: utility
- Language: sh
- Symbols:
  - `cleanup` (function, line 15)
  - `wait_for_rpc` (function, line 20)
  - `deploy` (function, line 29)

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

## scripts/sandbox.sh
- Layer: utility
- Language: sh
