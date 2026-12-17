# Project Memory

> Cross-session context for agents. Sections 1-6 are regenerated from the source tree with zero LLM tokens: declared rules are quoted verbatim with `file:line`, measured baselines come from the scan. Section 7 is written by agents and humans and is preserved across rebuilds.

Generated from 76 files at commit `bd1a3c3b5584`. Read this first, then `readmenator-wiki/index.md`, then `readmenator . ask "<question>"` for anything specific.

## 1. Purpose and domain

- What it is: P2P file collaboration: BitTorrent v2 / WebTorrent content, an on-chain registry (`README.md:5`)
- Domain vocabulary (term, files): `web` (26), `cli` (24), `gateway` (16), `anna` (13), `magnet` (8), `tsx` (8), `index` (7), `collections` (7), `events` (7), `error` (7), `identity` (6), `log` (6), `address` (6), `decrypt` (6), `components` (6)
- Subsystem `cli/src/anna_cli`: 13 files, core `cli/src/anna_cli/main.py`
- Subsystem `web/src/lib: wallet`: 13 files, core `web/src/lib/wallet.ts`
- Subsystem `web/src/lib: crypto`: 10 files, core `web/src/lib/crypto.ts`
- Subsystem `gateway/src`: 9 files, core `gateway/src/entries.ts`
- Subsystem `indexer/src`: 5 files, core `indexer/src/events.ts`
- Subsystem `gateway/test`: 4 files, core `gateway/src/tracker.ts`
- Business rules that the code cannot show live in section 7: record them there.

## 2. Workflow

Detected commands:
- `python -m pytest -q` (tests/ layout)
- `npm run build` (package.json scripts)
- `npm run test` (package.json scripts)
- `npm run typecheck` (package.json scripts)
- `make install` (Makefile)
- `make contracts-test` (Makefile)
- `make cli-test` (Makefile)
- `make node-test` (Makefile)
- `make typecheck` (Makefile)
- `make test` (Makefile)
- `make build` (Makefile)
- `make demo` (Makefile)

Session protocol:
1. Start: read this file, then `readmenator . fresh` (exit 1 means run `readmenator . --rebuild`).
2. Orient: `readmenator-wiki/index.md`; for a question use `readmenator . ask "<question>"` (local = entities + sources, `--global` = community reports).
3. Before editing a file: `grep -n '<file>' readmenator-agent/GOTCHAS.md readmenator-agent/SECURITY.md`.
4. After the change: run the tests above, then `readmenator . --rebuild` so the maps, wiki, and this file stay true.
5. End: record decisions, business rules, and gotchas with `readmenator . remember "<note>" --kind decision`.

## 3. Rules and constraints

Declared:
- none declared in instruction files (add them to AGENTS.md or record them in section 7)

Measured baseline:
- Security findings at medium or above: 0 (see `readmenator-agent/SECURITY.md`); do not add new ones.
- Dependency cycles: 0; layer violations: 2 (see `readmenator-agent/GOTCHAS.md`).

## 4. Style norms

Declared:
- none declared in instruction files (add them to AGENTS.md or record them in section 7)

Measured baseline:
- ts: 36 files, 108 symbols; docstrings on 0% of symbols; functions camelCase (58%); types PascalCase (100%); median file 47 lines, max 350.
- py: 26 files, 238 symbols; docstrings on 0% of symbols; functions snake_case (100%); types PascalCase (100%); median file 71 lines, max 655.
- tsx: 8 files, 21 symbols; docstrings on 0% of symbols; functions snake_case (48%); median file 98 lines, max 194.
- sh: 6 files, 8 symbols; docstrings on 0% of symbols; functions snake_case (100%); median file 78 lines, max 98.
- Tests: 24 files under cli/tests, gateway/test, indexer/test; follow the existing naming (e.g. `test_abi.py`).

## 5. Minimum deliverables

Declared:
- none declared in instruction files (add them to AGENTS.md or record them in section 7)

Measured baseline:
- Tests pass: `python -m pytest -q`.
- Docstring coverage stays at or above 0%.
- No new security findings at medium or above (current: 0).
- No new dependency cycles (current: 0).
- Files stay under 300 lines where possible (`readmenator . lint`).
- Docs refreshed: `readmenator . --rebuild`, and decisions recorded in section 7.

## 6. Risks to respect

- God nodes (changes ripple widely): `cli/src/anna_cli/main.py`, `web/src/components/SeedPanel.tsx`, `web/src/App.tsx`, `web/src/lib/config.ts`, `web/src/lib/crypto.ts`
- Hotspots (complex and central): `gateway/src/index.ts`, `indexer/test/scan.test.ts`, `indexer/test/events.test.ts`, `web/src/lib/crypto.ts`, `contracts/lib/forge-std/scripts/vm.py`
- Full blast radius: `readmenator-agent/GOTCHAS.md`; findings: `readmenator-agent/SECURITY.md`.

## 7. Session log (preserved across rebuilds)

Append with `readmenator . remember "<note>" --kind <kind> --sem "synonym, synonym"` (kinds: business, decision, rule, workflow, style, deliverable, gotcha, todo, note) or the MCP tool `readmenator.remember`. Record business rules, decisions and their reasons, workflow changes, and anything the next session must not rediscover. `--sem` seeds 3-5 synonyms at write time so `readmenator . recall` finds the note without embeddings.

<!-- readmenator:memory:notes:begin -->
<!-- readmenator:memory:notes:end -->
