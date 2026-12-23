# Project Memory

> Cross-session context for agents. Sections 1-6 are regenerated from the source tree with zero LLM tokens: declared rules are quoted verbatim with `file:line`, measured baselines come from the scan. Section 7 is written by agents and humans and is preserved across rebuilds.

Generated from 128 files at commit `624080096efe`. Read this first, then `readmenator-wiki/index.md`, then `readmenator . ask "<question>"` for anything specific.

## 1. Purpose and domain

- What it is: P2P file collaboration: BitTorrent v2 / WebTorrent content, an on-chain registry (`README.md:5`)
- Domain vocabulary (term, files): `cli` (50), `web` (36), `anna` (26), `gateway` (22), `scripts` (18), `error` (17), `file` (16), `fetch` (13), `parse` (13), `private` (12), `torrent` (12), `magnet` (11), `index` (11), `e2e` (11), `load` (11)
- Subsystem `cli/src/anna_cli: main`: 19 files, core `cli/src/anna_cli/main.py`
- Subsystem `gateway/src`: 17 files, core `gateway/src/catalog.ts`
- Subsystem `web/src/lib: gateway`: 14 files, core `web/src/lib/gateway.ts`
- Subsystem `web/src/lib: crypto`: 11 files, core `web/src/lib/crypto.ts`
- Subsystem `cli/src/anna_cli: node`: 9 files, core `cli/src/anna_cli/node.py`
- Subsystem `indexer/src`: 5 files, core `indexer/src/events.ts`
- Subsystem `cli/src/anna_cli: torrent`: 4 files, core `cli/src/anna_cli/torrent.py`
- Subsystem `web/src/lib: private-fetch`: 3 files, core `web/src/lib/private-fetch.js`: anna private-mode fetch core: platform-agnostic (browser + Node), zero deps.
- Business rules that the code cannot show live in section 7: record them there.

## 2. Workflow

Detected commands:
- `python -m pytest -q` (tests/ layout)
- `npm run build` (package.json scripts)
- `npm run test` (package.json scripts)
- `npm run typecheck` (package.json scripts)
- `make install` (Makefile)
- `make no-rce` (Makefile)
- `make package` (Makefile)
- `make contracts-test` (Makefile)
- `make cli-test` (Makefile)
- `make node-test` (Makefile)
- `make typecheck` (Makefile)
- `make test` (Makefile)

Session protocol:
1. Start: read this file, then `readmenator . fresh` (exit 1 means run `readmenator . --rebuild`).
2. Orient: `readmenator-wiki/index.md`; for a question use `readmenator . ask "<question>"` (local = entities + sources, `--global` = community reports).
3. Before editing a file: `grep -n '<file>' readmenator-agent/GOTCHAS.md readmenator-agent/SECURITY.md`.
4. After the change: run the tests above, then `readmenator . --rebuild` so the maps, wiki, and this file stay true.
5. End: record decisions, business rules, and gotchas with `readmenator . remember "<note>" --kind decision`.

## 3. Rules and constraints

Declared:
- Shared content is hashed, encrypted, stored and served. It is never imported, (`SECURITY.md:7`)
- `scripts/check_no_rce.py` scans `cli/src`, `gateway/src`, `indexer/src` and (`SECURITY.md:9`)
- The gateway and indexer are read-only: they expose chain data and the tracker, (`SECURITY.md:13`)
- The web UI renders untrusted strings with `textContent` only and ships a strict (`SECURITY.md:15`)
- Downloaded file names are sanitized to a basename before saving, so a torrent (`SECURITY.md:17`)
- The Python CLI has no subprocess calls; transaction signing uses (`SECURITY.md:19`)

Measured baseline:
- Security findings at medium or above: 0 (see `readmenator-agent/SECURITY.md`); do not add new ones.
- Dependency cycles: 0; layer violations: 2 (see `readmenator-agent/GOTCHAS.md`).

## 4. Style norms

Declared:
- none declared in instruction files (add them to AGENTS.md or record them in section 7)

Measured baseline:
- py: 52 files, 606 symbols; docstrings on 1% of symbols; functions snake_case (100%); types PascalCase (100%); median file 88 lines, max 1053.
- ts: 45 files, 140 symbols; docstrings on 0% of symbols; functions camelCase (63%); types PascalCase (100%); median file 64 lines, max 350.
- sh: 18 files, 27 symbols; docstrings on 0% of symbols; functions snake_case (100%); median file 78 lines, max 415.
- tsx: 10 files, 29 symbols; docstrings on 0% of symbols; functions snake_case (45%); median file 102 lines, max 194.
- Tests: 43 files under cli/tests, gateway/test, indexer/test; follow the existing naming (e.g. `test_aa_torrents.py`).

## 5. Minimum deliverables

Declared:
- none declared in instruction files (add them to AGENTS.md or record them in section 7)

Measured baseline:
- Tests pass: `python -m pytest -q`.
- Docstring coverage stays at or above 1%.
- No new security findings at medium or above (current: 0).
- No new dependency cycles (current: 0).
- Files stay under 300 lines where possible (`readmenator . lint`).
- Docs refreshed: `readmenator . --rebuild`, and decisions recorded in section 7.

## 6. Risks to respect

- God nodes (changes ripple widely): `cli/src/anna_cli/main.py`, `web/src/App.tsx`, `cli/src/anna_cli/aa_torrents.py`, `web/src/lib/config.ts`, `gateway/src/index.ts`
- Hotspots (complex and central): `web/src/lib/private-fetch.js`, `contracts/lib/forge-std/scripts/vm.py`, `cli/src/anna_cli/main.py`, `web/e2e/private.spec.ts`, `gateway/src/index.ts`
- Full blast radius: `readmenator-agent/GOTCHAS.md`; findings: `readmenator-agent/SECURITY.md`.

## 7. Session log (preserved across rebuilds)

Append with `readmenator . remember "<note>" --kind <kind>` (kinds: business, decision, rule, workflow, style, deliverable, gotcha, todo, note) or the MCP tool `readmenator.remember`. Record business rules, decisions and their reasons, workflow changes, and anything the next session must not rediscover.

<!-- readmenator:memory:notes:begin -->
<!-- readmenator:memory:notes:end -->
