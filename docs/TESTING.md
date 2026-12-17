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
| Crypto interop | `make interop` | Python envelope → TypeScript decrypt → TypeScript envelope → Python decrypt; Python torrent → `create-torrent` info hash comparison |
| No-RCE gate | `make no-rce` | no `eval`/`exec`/`subprocess`/`innerHTML` in content-handling source |
| E2E | `make e2e` | anvil + real contracts + CLI publish/roles/moderation + workerd gateway + KV + tracker WebSocket relay |
| Browser E2E | `make e2e-browser` | two headless Chromium contexts exchange `README.md` through WebTorrent/WebRTC and verify the saved SHA-256 |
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
- `make e2e-browser` needs Playwright's Chromium
  (`npx playwright install chromium`). It starts anvil, the gateway and the
  preview server, seeds `README.md` in one browser context and downloads it in a
  second one, then compares SHA-256.
- CI runs contracts, CLI/BDD, node unit/typecheck/build, E2E, browser E2E, crypto
  interop and mutation jobs (`.github/workflows/ci.yml`).
