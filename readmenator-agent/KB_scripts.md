# Subsystem: scripts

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

## scripts/mutants.py
- Layer: utility
- Language: py
- Symbols:
  - `mutate` (function, line 34) `def mutate(source)`
  - `run_python` (function, line 46) `def run_python(project, test_file)`
  - `run_forge` (function, line 64) `def run_forge(project)`
  - `python_mutants` (function, line 78) `def python_mutants()`
  - `solidity_mutants` (function, line 109) `def solidity_mutants()`
  - `main` (function, line 142) `def main()`
