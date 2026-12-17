# Testing

Nothing merges without green specs, unit tests, BDD, E2E and mutation tests.

## Layers

| Layer | Command | What it proves |
| --- | --- | --- |
| Specs (SDD) | `specs/*.feature` | Behavior is written before code, in Gherkin |
| Contract unit + fuzz | `cd contracts && forge test` | Registry/Collections invariants, EIP-712, access control |
| CLI unit | `.venv/bin/python -m pytest cli` | keccak, ABI, magnet, event decoding, index folding, crypto, IPFS, CLI |
| BDD | same pytest run | Gherkin scenarios for publishing and PQ encryption |
| Web/gateway/indexer unit | `npm run test` | decoders, merge/dedupe, cache, tracker protocol/relay, crypto envelope, magnet helpers |
| Typecheck | `npm run typecheck` | strict TypeScript across all workspaces |
| Build | `npm run build` | the frontend bundles for static mirroring |
| Mutation | `make mutants` | every mutant must be killed or the tests are wrong |
| Crypto interop | `make interop` | Python envelope → TypeScript decrypt → TypeScript envelope → Python decrypt |
| E2E | `make e2e` | anvil + real contracts + CLI publish/roles/moderation + workerd gateway + KV + tracker WebSocket relay |
| Demo | `make demo` | a full local publish/index cycle including anonymous publishing |
| Formal | `pytest cli --testme` | testme/Lean laws (needs Lean plus the Testme Lean library) |

## Notes

- Mutation testing supports Solidity (`forge`) and Python (`pytest`) mutants; an
  equivalent mutant is restructured away rather than allowlisted (for example
  the pagination boundary now reverts with `OutOfRange`).
- `testme` laws live in `cli/tests/test_laws.py`. They are skipped in normal runs.
  `pytest --testme` verifies them when a Lean toolchain and the `Testme` Lean
  library are available (the pip wheel ships neither); `lean-toolchain` and
  `lakefile.toml` pin the project.
- The browser-to-browser WebRTC transfer cannot run headless in this repo. Manual
  checklist: open two browser profiles, seed a file in one, copy the magnet,
  download in the other, compare SHA-256 of the saved file.
- CI runs contracts, CLI/BDD, node unit/typecheck/build, E2E, crypto interop and
  mutation jobs (`.github/workflows/ci.yml`).
