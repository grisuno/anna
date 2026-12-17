# Polyglot Codebase Knowledge Graph

> Generated offline by **readmenator**. 84 files, 406 symbols, 229 imports. Supports C, C++, Python, Go, Rust, JS/TS, Java, C#, Shell, PHP, Dart, GDScript, Nim, ASM, Ruby, Swift, Kotlin, Scala, Lua, Elixir.
> No LLMs. No tokens. Pure static analysis. See more [here](https://github.com/grisuno/ReadMenator)

**Start here:** Statistics Dashboard for scope, God Nodes for blast radius, Architecture Reference for per-file API. Agents: prefer `readmenator-agent/INDEX.md` + `SYMBOLS.md`.

**Wiki:** prefer `readmenator-wiki/index.md` for progressive disclosure: one synthesis page per community, `connections.json` with EXTRACTED vs INFERRED confidence, `queries.md` log, `REPORT.md` audit.

**Confidence:** EXTRACTED = parsed from source, INFERRED = heuristic bridge, AMBIGUOUS = reported, never hidden. See `readmenator-wiki/REPORT.md`.

**Total Files Parsed:** 84 | **Total Symbols Extracted:** 406 | **Total Imports:** 229
 | **Resolved Imports:** 80

<!-- ranking_model: v1.0 | weights: {ppr:0.45,auth:0.2,test:0.15,doc:0.1,fresh:0.1} | alpha:0.85 | commit:91cff3f | date:2026-07-18 -->


## Table of Contents

1. [Statistics Dashboard](#statistics-dashboard)
2. [Architectural Layers](#architectural-layers)
3. [Architecture Overview](#architecture-overview)
4. [Execution Flows](#execution-flows)
5. [Ranked Context](#ranked-context)
6. [God Nodes](#god-nodes)
7. [Community Analysis](#community-analysis)
8. [Surprising Connections](#surprising-connections)
9. [Suggested Questions](#suggested-questions)
10. [Force-Graph Explorer](#force-graph-explorer)
11. [Corpus Analytics](#corpus-analytics)
12. [Taint Propagation Map](#taint-propagation-map)
13. [Hotspot Analysis](#hotspot-analysis)
14. [Change Impact Analysis](#change-impact-analysis)
15. [Architecture Violations](#architecture-violations)
16. [Suggested Linting Rules](#suggested-linting-rules)
17. [Dataflow Analysis](#dataflow-analysis)
18. [Concept Graph](#concept-graph)
19. [Orphans](#orphans)
20. [Query Recipes](#query-recipes)
21. [Structural Knowledge Map](#structural-knowledge-map)
22. [UML Class Diagram](#uml-class-diagram)
23. [Code Property Graph](#code-property-graph)
24. [Architecture Reference](#architecture-reference)
    - [PY (31 files)](#py-31-files)
    - [SH (8 files)](#sh-8-files)
    - [TS (37 files)](#ts-37-files)
    - [TSX (8 files)](#tsx-8-files)

---

## Statistics Dashboard

| Metric | Value |
|--------|-------|
| Total Files | 84 |
| Total Symbols | 406 |
| Total Imports | 229 |
| Call Edges | 2394 |
| Inheritance Edges | 12 |
| Languages | 4 |
| Avg Symbols/File | 4.8 |
| Avg Imports/File | 2.7 |
| Resolved Imports | 80 |

### Top Files by Import Count (Fan-Out)

| File | Imports | Symbols | Language |
|------|---------|---------|----------|
| `main.py` | 21 | 18 | py |
| `vm.py` | 9 | 75 | py |
| `test_torrent.py` | 8 | 10 | py |
| `index.ts` | 8 | 0 | ts |
| `mutants.py` | 8 | 6 | py |
| `App.tsx` | 8 | 2 | tsx |
| `SeedPanel.tsx` | 8 | 3 | tsx |
| `chain.py` | 7 | 8 | py |
| `crypto.py` | 7 | 11 | py |
| `torrent.py` | 7 | 8 | py |

---

## Architectural Layers

Auto-detected from path patterns, naming conventions, and imported frameworks.

| Layer | Files |
|-------|-------|
| utility | 40 |
| testing | 25 |
| presentation | 11 |
| infrastructure | 6 |
| data_access | 2 |

### utility

- `__init__.py` (py, 0 symbols)
- `abi.py` (py, 8 symbols)
- `bencode.py` (py, 4 symbols)
- `chain.py` (py, 8 symbols)
- `crypto.py` (py, 11 symbols)
- `index.py` (py, 6 symbols)
- `ipfs.py` (py, 2 symbols)
- `keccak.py` (py, 3 symbols)
- `magnet.py` (py, 5 symbols)
- `main.py` (py, 18 symbols)
- `pure.py` (py, 2 symbols)
- `rpc.py` (py, 8 symbols)
- `torrent.py` (py, 8 symbols)
- `vm.py` (py, 75 symbols)
- `cloudflared_tunnel.sh` (sh, 0 symbols)
- *... and 25 more*

### infrastructure

- `events.py` (py, 8 symbols)
- `events.ts` (ts, 8 symbols)
- `events.test.ts` (ts, 7 symbols)
- `playwright.config.ts` (ts, 0 symbols)
- `config.ts` (ts, 5 symbols)
- `vite.config.ts` (ts, 0 symbols)

### data_access

- `seed.py` (py, 4 symbols)
- `storage.ts` (ts, 3 symbols)

### testing

- `test_abi.py` (py, 8 symbols)
- `test_bencode.py` (py, 5 symbols)
- `test_cli.py` (py, 8 symbols)
- `test_crypto.py` (py, 7 symbols)
- `test_encryption_bdd.py` (py, 8 symbols)
- `test_events.py` (py, 9 symbols)
- `test_index.py` (py, 7 symbols)
- `test_ipfs.py` (py, 5 symbols)
- `test_keccak.py` (py, 3 symbols)
- `test_laws.py` (py, 6 symbols)
- `test_magnet.py` (py, 6 symbols)
- `test_publish_bdd.py` (py, 9 symbols)
- `test_torrent.py` (py, 10 symbols)
- `ens.test.ts` (ts, 0 symbols)
- `entries.test.ts` (ts, 0 symbols)
- *... and 10 more*

### presentation

- `ui.ts` (ts, 3 symbols)
- `ui.test.ts` (ts, 0 symbols)
- `App.tsx` (tsx, 2 symbols)
- `CollectionsPanel.tsx` (tsx, 5 symbols)
- `DownloadPanel.tsx` (tsx, 4 symbols)
- `IdentityPanel.tsx` (tsx, 5 symbols)
- `IndexBrowser.tsx` (tsx, 1 symbols)
- `SeedPanel.tsx` (tsx, 3 symbols)
- `WalletBar.tsx` (tsx, 1 symbols)
- `useWallet.ts` (ts, 1 symbols)
- `main.tsx` (tsx, 0 symbols)

---

## Architecture Overview

12 components stacked in 3 dependency tiers (weighted Eades-Lin-Smyth ordering: arrows point from dependent to dependency, top to bottom). Labels are import counts, thick arrows the top quartile; 0 transitively implied edges are omitted. Dashed red arrows are upward dependencies: the smallest set of imports that closes every cycle and breaks the layering. Cyan components hold entry points. Interactive version: `readmenator-apidocs/index.html#/flows`.

Upward dependencies to fix first: `web/src/lib: wallet` -> `web/src/lib: crypto` (3 imports)

```mermaid
flowchart TB
    classDef cycle fill:#1f1530,stroke:#f472b6,color:#fce7f3,stroke-width:2px;
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    subgraph lane_0["Tier 1 - entry / orchestration"]
        direction LR
        n_c0["cli/src/anna_cli: main<br/>11 files, 79 symbols<br/>Core / utility"]:::entry
        n_d_web["web<br/>2 files, 0 symbols<br/>Presentation / entry"]:::entry
        n_d_scripts["scripts<br/>8 files, 15 symbols<br/>Core / utility"]:::default
        n_d_deploy["deploy<br/>2 files, 0 symbols<br/>Core / utility"]:::default
        n_d_contracts["contracts<br/>1 files, 75 symbols<br/>Core / utility"]:::default
        n_d_cli["cli<br/>1 files, 0 symbols<br/>Core / utility"]:::default
        n_c6["gateway/test<br/>2 files, 13 symbols<br/>Core / utility"]:::default
        n_c4["indexer/src<br/>4 files, 20 symbols<br/>Infrastructure"]:::default
        n_c3["gateway/src<br/>7 files, 10 symbols<br/>Core / utility"]:::entry
    end
    subgraph lane_1["Tier 2"]
        direction LR
        n_c2["web/src/lib: crypto<br/>8 files, 39 symbols<br/>Presentation / entry"]:::cycle
        n_c5["cli/src/anna_cli: torrent<br/>2 files, 12 symbols<br/>Core / utility"]:::default
    end
    subgraph lane_2["Tier 3 - foundation"]
        direction LR
        n_c1["web/src/lib: wallet<br/>11 files, 29 symbols<br/>Presentation / entry"]:::cycle
    end
    n_c0 -->|"1"| n_c2
    n_c0 -->|"1"| n_c5
    n_c2 ==>|"4"| n_c1
    n_c2 <-.-|"3 upward"| n_c1
    linkStyle 3 stroke:#f87171,stroke-width:2px;
    n_c0 ~~~ n_c2
    n_c2 ~~~ n_c1
```

---

## Execution Flows

Entry points are scored from `__main__` guards, `main` functions, entry-style names and files, and call-graph sources. Each flow walks resolved calls in call-site order (depth <= 4, <= 40 steps); numbers give the call order, dashed arrows revisit an already expanded callee, red arrows are recursion. Interactive version with zoom and per-node docs: `readmenator-apidocs/index.html#/flows`.

### `main.main`

`cli/src/anna_cli/main.py:441`, score 9: entry-style name `main`; defined in entry file `main.py`; called from the `__main__` guard.

Control flow:

```mermaid
flowchart TB
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    n_s1(["start main.main"]):::entry
    n_s2["build_parser()"]:::default
    n_s3[/"try"/]:::default
    n_s4(["return"]):::entry
    n_s5(["return"]):::entry
    n_s1 --> n_s2
    n_s2 --> n_s3
    n_s3 --> n_s4
    n_s3 -->|"except (MagnetError, RpcError, ChainE..."| n_s5
```

Call tree:

```mermaid
flowchart LR
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    n_cli_src_anna_cli_main_py__main["main.main<br/>main.py:441"]:::entry
    n_cli_src_anna_cli_main_py__build_parser["main.build_parser<br/>main.py:316"]:::default
    n_cli_src_anna_cli_main_py__main -->|"1"| n_cli_src_anna_cli_main_py__build_parser
```

### `vm (__main__)`

`contracts/lib/forge-std/scripts/vm.py:654`, score 8: `if __name__ == "__main__"` guard.

Call tree:

```mermaid
flowchart LR
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    n_contracts_lib_forge_std_scripts_vm_py___main_["vm (__main__)<br/>vm.py"]:::entry
    n_contracts_lib_forge_std_scripts_vm_py__main["vm.main<br/>vm.py:31"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_json["vm.Cheatcodes.from_json<br/>vm.py:385"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375["vm.Cheatcodes.from_dict<br/>vm.py:375"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__Cheatcodes["vm.Cheatcodes<br/>vm.py:353"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_276["vm.Error.from_dict<br/>vm.py:276"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_291["vm.Event.from_dict<br/>vm.py:291"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_315["vm.Enum.from_dict<br/>vm.py:315"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_345["vm.Struct.from_dict<br/>vm.py:345"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_256["vm.Cheatcode.from_dict<br/>vm.py:256"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__update_interface_ids["vm.update_interface_ids<br/>vm.py:112"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__prefix_with_group_headers["vm.prefix_with_group_headers<br/>vm.py:157"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__group["vm.group<br/>vm.py:172"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__CheatcodesPrinter["vm.CheatcodesPrinter<br/>vm.py:427"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_prelude["vm.CheatcodesPrinter.p_prelude<br/>vm.py:512"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___p_str["vm.CheatcodesPrinter._p_str<br/>vm.py:644"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___p_nl["vm.CheatcodesPrinter._p_nl<br/>vm.py:641"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__finish["vm.CheatcodesPrinter.finish<br/>vm.py:473"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_contract["vm.CheatcodesPrinter.p_contract<br/>vm.py:478"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___p_items["vm.CheatcodesPrinter._p_items<br/>vm.py:497"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__get_list["vm.ItemOrder.get_list<br/>vm.py:411"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_errors["vm.CheatcodesPrinter.p_errors<br/>vm.py:525"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_events["vm.CheatcodesPrinter.p_events<br/>vm.py:533"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_enums["vm.CheatcodesPrinter.p_enums<br/>vm.py:541"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_structs["vm.CheatcodesPrinter.p_structs<br/>vm.py:562"]:::default
    n_contracts_lib_forge_std_scripts_vm_py__p_functions["vm.CheatcodesPrinter.p_functions<br/>vm.py:580"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___with_indent["vm.CheatcodesPrinter._with_indent<br/>vm.py:623"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___inc_indent["vm.CheatcodesPrinter._inc_indent<br/>vm.py:647"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___dec_indent["vm.CheatcodesPrinter._dec_indent<br/>vm.py:650"]:::default
    n_contracts_lib_forge_std_scripts_vm_py___main_ -->|"1"| n_contracts_lib_forge_std_scripts_vm_py__main
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"1"| n_contracts_lib_forge_std_scripts_vm_py__from_json
    n_contracts_lib_forge_std_scripts_vm_py__from_json -->|"1"| n_contracts_lib_forge_std_scripts_vm_py__from_dict_375
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375 -->|"1"| n_contracts_lib_forge_std_scripts_vm_py__Cheatcodes
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375 -->|"2"| n_contracts_lib_forge_std_scripts_vm_py__from_dict_276
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375 -->|"3"| n_contracts_lib_forge_std_scripts_vm_py__from_dict_291
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375 -->|"4"| n_contracts_lib_forge_std_scripts_vm_py__from_dict_315
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375 -->|"5"| n_contracts_lib_forge_std_scripts_vm_py__from_dict_345
    n_contracts_lib_forge_std_scripts_vm_py__from_dict_375 -->|"6"| n_contracts_lib_forge_std_scripts_vm_py__from_dict_256
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"2"| n_contracts_lib_forge_std_scripts_vm_py__update_interface_ids
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"3"| n_contracts_lib_forge_std_scripts_vm_py__prefix_with_group_headers
    n_contracts_lib_forge_std_scripts_vm_py__prefix_with_group_headers -->|"1"| n_contracts_lib_forge_std_scripts_vm_py__group
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"4"| n_contracts_lib_forge_std_scripts_vm_py__CheatcodesPrinter
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"5"| n_contracts_lib_forge_std_scripts_vm_py__p_prelude
    n_contracts_lib_forge_std_scripts_vm_py__p_prelude -->|"1"| n_contracts_lib_forge_std_scripts_vm_py___p_str
    n_contracts_lib_forge_std_scripts_vm_py__p_prelude -->|"2"| n_contracts_lib_forge_std_scripts_vm_py___p_nl
    n_contracts_lib_forge_std_scripts_vm_py___p_nl -.-> n_contracts_lib_forge_std_scripts_vm_py___p_str
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"6"| n_contracts_lib_forge_std_scripts_vm_py__finish
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"7"| n_contracts_lib_forge_std_scripts_vm_py__Cheatcodes
    n_contracts_lib_forge_std_scripts_vm_py__main -->|"8"| n_contracts_lib_forge_std_scripts_vm_py__p_contract
    n_contracts_lib_forge_std_scripts_vm_py__p_contract -.-> n_contracts_lib_forge_std_scripts_vm_py__p_prelude
    n_contracts_lib_forge_std_scripts_vm_py__p_contract -.-> n_contracts_lib_forge_std_scripts_vm_py___p_str
    n_contracts_lib_forge_std_scripts_vm_py__p_contract -.-> n_contracts_lib_forge_std_scripts_vm_py___p_nl
    n_contracts_lib_forge_std_scripts_vm_py__p_contract -->|"1"| n_contracts_lib_forge_std_scripts_vm_py___p_items
    n_contracts_lib_forge_std_scripts_vm_py___p_items -->|"1"| n_contracts_lib_forge_std_scripts_vm_py__get_list
    n_contracts_lib_forge_std_scripts_vm_py___p_items -->|"2"| n_contracts_lib_forge_std_scripts_vm_py__p_errors
    n_contracts_lib_forge_std_scripts_vm_py___p_items -->|"3"| n_contracts_lib_forge_std_scripts_vm_py__p_events
    n_contracts_lib_forge_std_scripts_vm_py___p_items -->|"4"| n_contracts_lib_forge_std_scripts_vm_py__p_enums
    n_contracts_lib_forge_std_scripts_vm_py___p_items -->|"5"| n_contracts_lib_forge_std_scripts_vm_py__p_structs
    n_contracts_lib_forge_std_scripts_vm_py___p_items -->|"6"| n_contracts_lib_forge_std_scripts_vm_py__p_functions
    n_contracts_lib_forge_std_scripts_vm_py__p_contract -->|"2"| n_contracts_lib_forge_std_scripts_vm_py___with_indent
    n_contracts_lib_forge_std_scripts_vm_py___with_indent -->|"1"| n_contracts_lib_forge_std_scripts_vm_py___inc_indent
    n_contracts_lib_forge_std_scripts_vm_py___with_indent -->|"2"| n_contracts_lib_forge_std_scripts_vm_py___dec_indent
```

### `check_no_rce (__main__)`

`scripts/check_no_rce.py:49`, score 8: `if __name__ == "__main__"` guard.

Call tree:

```mermaid
flowchart LR
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    n_scripts_check_no_rce_py___main_["check_no_rce (__main__)<br/>check_no_rce.py"]:::entry
    n_scripts_check_no_rce_py__main["check_no_rce.main<br/>check_no_rce.py:27"]:::default
    n_scripts_check_no_rce_py___main_ -->|"1"| n_scripts_check_no_rce_py__main
```

---

## Ranked Context

Files ranked by composite score for the current query context. The ranking combines Personalized PageRank (query relevance), global authority, test coverage, documentation coverage, and code freshness. Model: v1.0.

| Rank | File | Composite | PPR | Authority | Test | Doc |
|------|------|-----------|-----|-----------|------|-----|
| 1 | `config.ts` | 0.0337 | 0.0519 | 0.0519 | 0.00 | 0.00 |
| 2 | `events.ts` | 0.0276 | 0.0424 | 0.0424 | 0.00 | 0.00 |
| 3 | `keccak.py` | 0.0270 | 0.0416 | 0.0416 | 0.00 | 0.00 |
| 4 | `bencode.py` | 0.0240 | 0.0370 | 0.0370 | 0.00 | 0.00 |
| 5 | `tracker-protocol.ts` | 0.0228 | 0.0350 | 0.0350 | 0.00 | 0.00 |
| 6 | `crypto.ts` | 0.0227 | 0.0349 | 0.0349 | 0.00 | 0.00 |
| 7 | `files.ts` | 0.0199 | 0.0306 | 0.0306 | 0.00 | 0.00 |
| 8 | `wallet.ts` | 0.0193 | 0.0296 | 0.0296 | 0.00 | 0.00 |
| 9 | `abi.ts` | 0.0192 | 0.0296 | 0.0296 | 0.00 | 0.00 |
| 10 | `scan.ts` | 0.0180 | 0.0276 | 0.0276 | 0.00 | 0.00 |

---

## God Nodes

Most architecturally central files ranked by combined import/export degree and symbol richness.

| File | Score | Connections | PageRank |
|------|-------|-------------|----------|
| `main.py` | 25.8 | | 0.0000 |
| `SeedPanel.tsx` | 14.3 | | 0.0000 |
| `App.tsx` | 14.2 | | 0.0000 |
| `config.ts` | 12.5 | | 0.0519 |
| `crypto.ts` | 11.3 | | 0.0349 |
| `CollectionsPanel.tsx` | 10.5 | | 0.0000 |
| `DownloadPanel.tsx` | 10.4 | | 0.0000 |
| `index.ts` | 10.0 | | 0.0000 |
| `abi.py` | 8.8 | | 0.0000 |
| `wallet.ts` | 8.6 | | 0.0296 |

---

## Community Analysis

Files grouped by import-based community detection. Cohesion measures how tightly connected each community is internally.

### cli/src/anna_cli: main (Cohesion: 0.90)

**13 files** in this community:

- `abi.py` (py, 8 symbols)
- `chain.py` (py, 8 symbols)
- `crypto.py` (py, 11 symbols)
- `events.py` (py, 8 symbols)
- `index.py` (py, 6 symbols)
- `ipfs.py` (py, 2 symbols)
- `keccak.py` (py, 3 symbols)
- `magnet.py` (py, 5 symbols)
- `main.py` (py, 18 symbols)
- `pure.py` (py, 2 symbols)
- `rpc.py` (py, 8 symbols)
- `test_ipfs.py` (py, 5 symbols)
- `test_keccak.py` (py, 3 symbols)

### web/src/lib: wallet (Cohesion: 0.72)

**13 files** in this community:

- `App.tsx` (tsx, 2 symbols)
- `CollectionsPanel.tsx` (tsx, 5 symbols)
- `IndexBrowser.tsx` (tsx, 1 symbols)
- `WalletBar.tsx` (tsx, 1 symbols)
- `config.ts` (ts, 5 symbols)
- `contracts.ts` (ts, 0 symbols)
- `gateway.ts` (ts, 4 symbols)
- `magnet.ts` (ts, 4 symbols)
- `useWallet.ts` (ts, 1 symbols)
- `wallet.ts` (ts, 6 symbols)
- `gateway.test.ts` (ts, 0 symbols)
- `magnet.test.ts` (ts, 1 symbols)
- `vite.config.ts` (ts, 0 symbols)

### web/src/lib: crypto (Cohesion: 0.64)

**11 files** in this community:

- `seed.py` (py, 4 symbols)
- `DownloadPanel.tsx` (tsx, 4 symbols)
- `IdentityPanel.tsx` (tsx, 5 symbols)
- `SeedPanel.tsx` (tsx, 3 symbols)
- `crypto.ts` (ts, 13 symbols)
- `files.ts` (ts, 2 symbols)
- `storage.ts` (ts, 3 symbols)
- `torrent.ts` (ts, 5 symbols)
- `crypto.test.ts` (ts, 0 symbols)
- `files.test.ts` (ts, 0 symbols)
- `interop.test.ts` (ts, 0 symbols)

### gateway/src (Cohesion: 1.00)

**9 files** in this community:

- `abi.ts` (ts, 0 symbols)
- `chain.ts` (ts, 2 symbols)
- `ens.ts` (ts, 2 symbols)
- `entries.ts` (ts, 3 symbols)
- `index.ts` (ts, 0 symbols)
- `ui.ts` (ts, 3 symbols)
- `ens.test.ts` (ts, 0 symbols)
- `entries.test.ts` (ts, 0 symbols)
- `ui.test.ts` (ts, 0 symbols)

### indexer/src (Cohesion: 1.00)

**5 files** in this community:

- `events.ts` (ts, 8 symbols)
- `scan.ts` (ts, 3 symbols)
- `worker.ts` (ts, 2 symbols)
- `events.test.ts` (ts, 7 symbols)
- `scan.test.ts` (ts, 10 symbols)

### cli/src/anna_cli: torrent (Cohesion: 0.75)

**4 files** in this community:

- `bencode.py` (py, 4 symbols)
- `torrent.py` (py, 8 symbols)
- `test_bencode.py` (py, 5 symbols)
- `test_torrent.py` (py, 10 symbols)

### gateway/test (Cohesion: 1.00)

**4 files** in this community:

- `tracker-protocol.ts` (ts, 4 symbols)
- `tracker.ts` (ts, 9 symbols)
- `tracker-protocol.test.ts` (ts, 0 symbols)
- `tracker.test.ts` (ts, 7 symbols)

---

## Surprising Connections

Files in different communities connected through 3+ indirect hops.

- `test_bencode.py` <-> `gateway.test.ts` (9 hops, across 4 communities)
- `test_torrent.py` <-> `gateway.test.ts` (9 hops, across 4 communities)
- `bencode.py` <-> `gateway.test.ts` (8 hops, across 4 communities)
- `test_bencode.py` <-> `CollectionsPanel.tsx` (8 hops, across 4 communities)
- `test_bencode.py` <-> `IndexBrowser.tsx` (8 hops, across 4 communities)

---

## Suggested Questions

Auto-generated exploration prompts based on graph structure:

- What does main.py depend on, and what depends on it? (12 connections)
- What does SeedPanel.tsx depend on, and what depends on it? (7 connections)
- What does App.tsx depend on, and what depends on it? (7 connections)
- How are the 13 files in 'cli/src/anna_cli: main' related to each other?
- Why are test_bencode.py and gateway.test.ts connected through 9 hops across 4 communities?

---

## Force-Graph Explorer

Heterogeneous explorer payload (files, communities, layers, externals) rendered with force-graph physics, stable family colors, log2 node sizing, and convex-hull community overlays. Open `readmenator-maps/graph-force.html` (linked from the maps gallery) or run `explorer`.

- Nodes: 154 (community: 7, external: 58, file: 84, layer: 5)
- Edges: 373

---

## Corpus Analytics

Attribution funnel and distributions for the explorer dashboard.

- Files: 84 | With symbols: 64 | Attributed: 59 | God nodes: 10 | Symbols: 406

- Layer `utility`: 40 files
- Layer `testing`: 25 files
- Layer `presentation`: 11 files
- Layer `infrastructure`: 6 files
- Layer `data_access`: 2 files

- Language `ts`: 37 files
- Language `py`: 31 files
- Language `sh`: 8 files
- Language `tsx`: 8 files

---

## Taint Propagation Map

Taint analysis traces how dangerous imports propagate through the codebase via transitive dependencies. Source files import dangerous modules directly; sink files receive the danger indirectly.

**Taint Sources:** 4 | **Taint Sinks:** 4 | **Propagation Paths:** 4

- `ipfs.py` imports `urllib.request` (0 hop to `ipfs.py`) [medium]
  Path: ipfs.py
- `rpc.py` imports `urllib.request` (0 hop to `rpc.py`) [medium]
  Path: rpc.py
- `vm.py` imports `subprocess` (0 hop to `vm.py`) [high]
  Path: vm.py
- `mutants.py` imports `subprocess` (0 hop to `mutants.py`) [high]
  Path: mutants.py

---

## Hotspot Analysis

Files ranked by combined complexity (symbol count) and centrality (connection count). High-scoring files are architecturally critical and may need refactoring attention.

| File | Complexity | Centrality | Combined | Symbols | Connections |
|------|-----------|------------|----------|---------|-------------|
| `config.ts` | 0.067 | 0.122 | 0.100 | 5 | 10 |
| `events.ts` | 0.107 | 0.549 | 0.372 | 8 | 45 |
| `keccak.py` | 0.040 | 0.061 | 0.053 | 3 | 5 |
| `bencode.py` | 0.053 | 0.061 | 0.058 | 4 | 5 |
| `tracker-protocol.ts` | 0.053 | 0.256 | 0.175 | 4 | 21 |
| `crypto.ts` | 0.173 | 0.805 | 0.552 | 13 | 66 |
| `files.ts` | 0.027 | 0.220 | 0.142 | 2 | 18 |
| `wallet.ts` | 0.080 | 0.195 | 0.149 | 6 | 16 |
| `abi.ts` | 0.000 | 0.256 | 0.154 | 0 | 21 |
| `scan.ts` | 0.040 | 0.415 | 0.265 | 3 | 34 |
| `index.ts` | 0.000 | 1.000 | 0.600 | 0 | 82 |
| `scan.test.ts` | 0.133 | 0.902 | 0.595 | 10 | 74 |
| `events.test.ts` | 0.093 | 0.866 | 0.557 | 7 | 71 |
| `vm.py` | 1.000 | 0.110 | 0.466 | 75 | 9 |
| `CollectionsPanel.tsx` | 0.067 | 0.707 | 0.451 | 5 | 58 |

---

## Dataflow Analysis

Procedural intra-function dataflow findings (zero tokens, regex-based heuristics, all INFERRED). Each lead is grounded at file:line for manual review.

**1 findings** (UNCHECKED_ALLOC: 1).

| File | Function | Line | Kind | Variable | Description |
|------|----------|------|------|----------|-------------|
| `scripts/demo_f0.sh` | `deploy` | 72 | `UNCHECKED_ALLOC` | `data` | Result of allocator stored in `data` is never checked against NULL. |

---

## Concept Graph

Semantic second-brain layer: nouns are concept nodes, verbs are edges. Each noun maps atomically to a file set (EXTRACTED); each verb aggregates structural imports, calls, and inherits into consumes, invokes, extends, depends_on, or bridges (INFERRED).

**50 concepts, 100 relations.**

| Concept | Files | Mentions |
|---------|-------|----------|
| `cli` | 28 | 45 |
| `web` | 27 | 28 |
| `gateway` | 16 | 20 |
| `anna` | 15 | 15 |
| `magnet` | 10 | 26 |
| `error` | 9 | 11 |
| `scripts` | 9 | 9 |
| `tsx` | 8 | 16 |
| `file` | 8 | 9 |
| `torrent` | 7 | 19 |
| `decode` | 7 | 17 |
| `index` | 7 | 13 |
| `collections` | 7 | 11 |
| `events` | 7 | 11 |
| `create` | 7 | 8 |
| `identity` | 6 | 16 |
| `log` | 6 | 9 |
| `address` | 6 | 8 |
| `decrypt` | 6 | 8 |
| `components` | 6 | 6 |
| `indexer` | 6 | 6 |
| `registry` | 6 | 6 |
| `crypto` | 5 | 11 |
| `tracker` | 5 | 11 |
| `publish` | 5 | 10 |
| `get` | 5 | 9 |
| `encrypt` | 5 | 7 |
| `deploy` | 5 | 5 |
| `panel` | 4 | 12 |
| `ipfs` | 4 | 9 |

### Verb Edges

| Source | Verb | Target | Strength | Evidence |
|--------|------|--------|----------|----------|
| `tsx` | `depends_on` | `web` | 1.00 | 10 |
| `cli` | `depends_on` | `anna` | 0.79 | 10 |
| `components` | `depends_on` | `web` | 0.76 | 10 |
| `anna` | `depends_on` | `cli` | 0.66 | 10 |
| `panel` | `depends_on` | `web` | 0.59 | 10 |
| `address` | `depends_on` | `anna` | 0.52 | 10 |
| `address` | `depends_on` | `cli` | 0.52 | 10 |
| `magnet` | `depends_on` | `anna` | 0.52 | 10 |
| `magnet` | `depends_on` | `cli` | 0.52 | 10 |
| `torrent` | `depends_on` | `anna` | 0.52 | 10 |
| `torrent` | `depends_on` | `cli` | 0.52 | 10 |
| `add` | `depends_on` | `anna` | 0.48 | 10 |
| `add` | `depends_on` | `cli` | 0.48 | 10 |
| `collections` | `depends_on` | `anna` | 0.48 | 10 |
| `collections` | `depends_on` | `cli` | 0.48 | 10 |
| `create` | `depends_on` | `anna` | 0.45 | 10 |
| `create` | `depends_on` | `cli` | 0.45 | 10 |
| `index` | `depends_on` | `anna` | 0.45 | 10 |
| `index` | `depends_on` | `cli` | 0.45 | 10 |
| `ipfs` | `depends_on` | `anna` | 0.45 | 10 |
| `ipfs` | `depends_on` | `cli` | 0.45 | 10 |
| `seed` | `depends_on` | `anna` | 0.45 | 10 |
| `seed` | `depends_on` | `cli` | 0.45 | 10 |
| `decrypt` | `depends_on` | `anna` | 0.41 | 10 |
| `decrypt` | `depends_on` | `cli` | 0.41 | 10 |
| `encrypt` | `depends_on` | `anna` | 0.41 | 10 |
| `encrypt` | `depends_on` | `cli` | 0.41 | 10 |
| `generate` | `depends_on` | `anna` | 0.41 | 10 |
| `generate` | `depends_on` | `cli` | 0.41 | 10 |
| `publish` | `depends_on` | `anna` | 0.41 | 10 |

### Dialectic Prompts

- Thesis: `abi` centralizes 3 files; Antithesis: `encode` pulls 4 files with 2 shared (Jaccard 0.40); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `add` centralizes 4 files; Antithesis: `file` pulls 8 files with 3 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `add` centralizes 4 files; Antithesis: `ipfs` pulls 4 files with 3 shared (Jaccard 0.60); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `add` centralizes 4 files; Antithesis: `seed` pulls 4 files with 2 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `address` centralizes 6 files; Antithesis: `collection` pulls 4 files with 3 shared (Jaccard 0.43); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `address` centralizes 6 files; Antithesis: `decode` pulls 7 files with 3 shared (Jaccard 0.30); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `anna` centralizes 15 files; Antithesis: `cli` pulls 28 files with 15 shared (Jaccard 0.54); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `anna` centralizes 15 files; Antithesis: `error` pulls 9 files with 6 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `chain` centralizes 4 files; Antithesis: `send` pulls 4 files with 2 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `collections` centralizes 7 files; Antithesis: `log` pulls 6 files with 3 shared (Jaccard 0.30); Synthesis: should they merge, split by layer, or keep `bridges` explicit?

---

## Change Impact Analysis

Files sorted by how many other files would be affected if they changed. High-impact files should be changed with caution.

| File | Direct Dependents | Transitive Dependents | Total Impact |
|------|------------------|----------------------|--------------|
| `config.ts` | 6 | 2 | 8 |
| `crypto.ts` | 5 | 1 | 6 |
| `files.ts` | 4 | 2 | 6 |
| `keccak.py` | 4 | 1 | 5 |
| `seed.py` | 2 | 3 | 5 |
| `wallet.ts` | 4 | 1 | 5 |
| `bencode.py` | 3 | 1 | 4 |
| `events.ts` | 2 | 2 | 4 |
| `gateway.ts` | 3 | 1 | 4 |
| `magnet.ts` | 3 | 1 | 4 |
| `abi.py` | 3 | 0 | 3 |
| `abi.ts` | 2 | 1 | 3 |
| `tracker-protocol.ts` | 2 | 1 | 3 |
| `contracts.ts` | 2 | 1 | 3 |
| `storage.ts` | 2 | 1 | 3 |

---

## Architecture Violations

Violations of architectural layer rules detected in the import graph. **2 strict violations, 0 warnings.**

| Source | Source Layer | Target | Target Layer | Description | Severity |
|--------|-------------|--------|-------------|-------------|----------|
| `DownloadPanel.tsx` | presentation | `storage.ts` | data_access | presentation must not import data_access | strict |
| `IdentityPanel.tsx` | presentation | `storage.ts` | data_access | presentation must not import data_access | strict |

---

## Suggested Linting Rules

Automatically suggested linting and security rules based on patterns detected in the codebase. These can be exported as Semgrep rules using the `--export-rules` flag.

| Rule ID | Severity | Description | Language | Matches |
|---------|----------|-------------|----------|---------|
| `RM001` | info | Large number of functions in py: 239 total | py | 239 |
| `RM002` | info | Large number of functions in sh: 8 total | sh | 8 |
| `RM003` | info | Large number of functions in ts: 104 total | ts | 104 |
| `RM004` | info | Large number of functions in tsx: 21 total | tsx | 21 |
| `RM005` | info | Print statement found (consider logging instead) | python | 37 |

---

## Orphans

Files with no documentation or low connectivity. These are candidates for documentation investment or cleanup.

- `config.ts` (5 symbols, no doc)
- `events.ts` (8 symbols, no doc)
- `keccak.py` (3 symbols, no doc)
- `bencode.py` (4 symbols, no doc)
- `tracker-protocol.ts` (4 symbols, no doc)
- `crypto.ts` (13 symbols, no doc)
- `files.ts` (2 symbols, no doc)
- `wallet.ts` (6 symbols, no doc)
- `abi.ts` (0 symbols, no doc)
- `scan.ts` (3 symbols, no doc)
- `__init__.py` (0 symbols, no doc)
- `abi.py` (8 symbols, no doc)
- `chain.py` (8 symbols, no doc)
- `crypto.py` (11 symbols, no doc)
- `events.py` (8 symbols, no doc)
- `index.py` (6 symbols, no doc)
- `ipfs.py` (2 symbols, no doc)
- `magnet.py` (5 symbols, no doc)
- `main.py` (18 symbols, no doc)
- `pure.py` (2 symbols, no doc)
- *... and 64 more*

---

## Query Recipes

Example queries you can run against this knowledge base using the ranking engine:

```
# Find files most relevant to a concept
readmenator query "Where is the import resolver implemented?"

# Rank files by relevance to a topic
readmenator query "How does documentation generation work?"

# Explain why a file ranks highly
readmenator query "explain readmenator/_documentation.py"

# Trace dependency paths with ranked context
readmenator query "path from CLI to exporter"
```

The ranking model uses the following signals:

- **Personalized PageRank** (45% weight): query-specific relevance via seed propagation
- **Global Authority** (20% weight): structural importance via standard PageRank
- **Test Coverage** (15% weight): fraction of symbols referenced in test files
- **Doc Coverage** (10% weight): presence of docstrings and file-level docs
- **Freshness** (10% weight): recent modification activity

Results include score decomposition and justification paths for each ranked item.

---

## Structural Knowledge Map

> **Note:** The visual graph below has been intelligently pruned to the top 300 most relevant nodes to prevent rendering crashes. Full details of all files are documented in the Architecture Reference.

```mermaid
graph LR
    classDef mod fill:#1e1e1e,stroke:#ff6666,stroke-width:2px,color:#fff;
    classDef cls fill:#2d2d2d,stroke:#4ec9b0,stroke-width:2px,color:#fff;
    classDef fn fill:#333,stroke:#dcdcaa,stroke-width:1px,color:#dcdcaa;
    classDef ext fill:#111,stroke:#666,stroke-dasharray:5 5,color:#aaa;
    subgraph community_3 ["gateway/src"]
    gateway_src_index_ts["index.ts (ts)"]
    class gateway_src_index_ts mod;
    end
    subgraph community_4 ["indexer/src"]
    indexer_test_scan_test_ts["scan.test.ts (ts)"]
    class indexer_test_scan_test_ts mod;
    indexer_test_scan_test_ts_publishedLog["publishedLog"]
    class indexer_test_scan_test_ts_publishedLog fn;
    indexer_test_scan_test_ts --> indexer_test_scan_test_ts_publishedLog
    indexer_test_scan_test_ts_fakeClient["fakeClient"]
    class indexer_test_scan_test_ts_fakeClient fn;
    indexer_test_scan_test_ts --> indexer_test_scan_test_ts_fakeClient
    indexer_test_scan_test_ts_env["env"]
    class indexer_test_scan_test_ts_env fn;
    indexer_test_scan_test_ts --> indexer_test_scan_test_ts_env
    indexer_test_scan_test_ts_REGISTRY["REGISTRY"]
    class indexer_test_scan_test_ts_REGISTRY fn;
    indexer_test_scan_test_ts --> indexer_test_scan_test_ts_REGISTRY
    indexer_test_scan_test_ts_COLLECTIONS["COLLECTIONS"]
    class indexer_test_scan_test_ts_COLLECTIONS fn;
    indexer_test_scan_test_ts --> indexer_test_scan_test_ts_COLLECTIONS
    indexer_test_events_test_ts["events.test.ts (ts)"]
    class indexer_test_events_test_ts mod;
    end
    subgraph community_2 ["web/src/lib: crypto"]
    web_src_lib_crypto_ts["crypto.ts (ts)"]
    class web_src_lib_crypto_ts mod;
    web_e2e_transfer_spec_ts["transfer.spec.ts (ts)"]
    class web_e2e_transfer_spec_ts mod;
    end
    subgraph community_1 ["web/src/lib: wallet"]
    web_src_components_CollectionsPanel_tsx["CollectionsPanel.tsx (tsx)"]
    class web_src_components_CollectionsPanel_tsx mod;
    end
    subgraph community_6 ["gateway/test"]
    gateway_test_tracker_test_ts["tracker.test.ts (ts)"]
    class gateway_test_tracker_test_ts mod;
    web_src_components_SeedPanel_tsx["SeedPanel.tsx (tsx)"]
    class web_src_components_SeedPanel_tsx mod;
    indexer_src_events_ts["events.ts (ts)"]
    class indexer_src_events_ts mod;
    gateway_test_entries_test_ts["entries.test.ts (ts)"]
    class gateway_test_entries_test_ts mod;
    web_test_crypto_test_ts["crypto.test.ts (ts)"]
    class web_test_crypto_test_ts mod;
    web_test_magnet_test_ts["magnet.test.ts (ts)"]
    class web_test_magnet_test_ts mod;
    gateway_test_tracker_protocol_test_ts["tracker-protocol.test.ts (ts)"]
    class gateway_test_tracker_protocol_test_ts mod;
    web_src_components_DownloadPanel_tsx["DownloadPanel.tsx (tsx)"]
    class web_src_components_DownloadPanel_tsx mod;
    end
    subgraph community_0 ["cli/src/anna_cli: main"]
    cli_src_anna_cli_main_py["main.py (py)"]
    class cli_src_anna_cli_main_py mod;
    gateway_src_tracker_ts["tracker.ts (ts)"]
    class gateway_src_tracker_ts mod;
    indexer_src_scan_ts["scan.ts (ts)"]
    class indexer_src_scan_ts mod;
    indexer_test_worker_test_ts["worker.test.ts (ts)"]
    class indexer_test_worker_test_ts mod;
    web_src_components_IndexBrowser_tsx["IndexBrowser.tsx (tsx)"]
    class web_src_components_IndexBrowser_tsx mod;
    gateway_src_ui_ts["ui.ts (ts)"]
    class gateway_src_ui_ts mod;
    web_src_components_IdentityPanel_tsx["IdentityPanel.tsx (tsx)"]
    class web_src_components_IdentityPanel_tsx mod;
    web_src_lib_magnet_ts["magnet.ts (ts)"]
    class web_src_lib_magnet_ts mod;
    web_src_App_tsx["App.tsx (tsx)"]
    class web_src_App_tsx mod;
    web_test_files_test_ts["files.test.ts (ts)"]
    class web_test_files_test_ts mod;
    gateway_src_tracker_protocol_ts["tracker-protocol.ts (ts)"]
    class gateway_src_tracker_protocol_ts mod;
    gateway_src_abi_ts["abi.ts (ts)"]
    class gateway_src_abi_ts mod;
    gateway_test_ui_test_ts["ui.test.ts (ts)"]
    class gateway_test_ui_test_ts mod;
    web_src_lib_torrent_ts["torrent.ts (ts)"]
    class web_src_lib_torrent_ts mod;
    web_test_interop_test_ts["interop.test.ts (ts)"]
    class web_test_interop_test_ts mod;
    gateway_src_entries_ts["entries.ts (ts)"]
    class gateway_src_entries_ts mod;
    web_src_lib_files_ts["files.ts (ts)"]
    class web_src_lib_files_ts mod;
    gateway_test_ens_test_ts["ens.test.ts (ts)"]
    class gateway_test_ens_test_ts mod;
    web_test_gateway_test_ts["gateway.test.ts (ts)"]
    class web_test_gateway_test_ts mod;
    web_src_lib_wallet_ts["wallet.ts (ts)"]
    class web_src_lib_wallet_ts mod;
    end
    subgraph community_5 ["cli/src/anna_cli: torrent"]
    cli_tests_test_torrent_py["test_torrent.py (py)"]
    class cli_tests_test_torrent_py mod;
    indexer_src_worker_ts["worker.ts (ts)"]
    class indexer_src_worker_ts mod;
    web_src_lib_useWallet_ts["useWallet.ts (ts)"]
    class web_src_lib_useWallet_ts mod;
    contracts_lib_forge_std_scripts_vm_py["vm.py (py)"]
    class contracts_lib_forge_std_scripts_vm_py mod;
    cli_src_anna_cli_chain_py["chain.py (py)"]
    class cli_src_anna_cli_chain_py mod;
    cli_src_anna_cli_torrent_py["torrent.py (py)"]
    class cli_src_anna_cli_torrent_py mod;
    scripts_mutants_py["mutants.py (py)"]
    class scripts_mutants_py mod;
    gateway_src_ens_ts["ens.ts (ts)"]
    class gateway_src_ens_ts mod;
    cli_src_anna_cli_crypto_py["crypto.py (py)"]
    class cli_src_anna_cli_crypto_py mod;
    web_src_lib_gateway_ts["gateway.ts (ts)"]
    class web_src_lib_gateway_ts mod;
    web_src_lib_storage_ts["storage.ts (ts)"]
    class web_src_lib_storage_ts mod;
    web_src_components_WalletBar_tsx["WalletBar.tsx (tsx)"]
    class web_src_components_WalletBar_tsx mod;
    web_src_lib_contracts_ts["contracts.ts (ts)"]
    class web_src_lib_contracts_ts mod;
    cli_tests_test_ipfs_py["test_ipfs.py (py)"]
    class cli_tests_test_ipfs_py mod;
    web_vite_config_ts["vite.config.ts (ts)"]
    class web_vite_config_ts mod;
    cli_src_anna_cli_events_py["events.py (py)"]
    class cli_src_anna_cli_events_py mod;
    cli_src_anna_cli_rpc_py["rpc.py (py)"]
    class cli_src_anna_cli_rpc_py mod;
    cli_src_anna_cli_index_py["index.py (py)"]
    class cli_src_anna_cli_index_py mod;
    cli_src_anna_cli_ipfs_py["ipfs.py (py)"]
    class cli_src_anna_cli_ipfs_py mod;
    gateway_src_chain_ts["chain.ts (ts)"]
    class gateway_src_chain_ts mod;
    web_src_main_tsx["main.tsx (tsx)"]
    class web_src_main_tsx mod;
    cli_src_anna_cli_magnet_py["magnet.py (py)"]
    class cli_src_anna_cli_magnet_py mod;
    web_src_lib_config_ts["config.ts (ts)"]
    class web_src_lib_config_ts mod;
    cli_src_anna_cli_seed_py["seed.py (py)"]
    class cli_src_anna_cli_seed_py mod;
    cli_tests_test_publish_bdd_py["test_publish_bdd.py (py)"]
    class cli_tests_test_publish_bdd_py mod;
    cli_src_anna_cli_abi_py["abi.py (py)"]
    class cli_src_anna_cli_abi_py mod;
    cli_tests_test_cli_py["test_cli.py (py)"]
    class cli_tests_test_cli_py mod;
    cli_tests_test_encryption_bdd_py["test_encryption_bdd.py (py)"]
    class cli_tests_test_encryption_bdd_py mod;
    cli_tests_test_magnet_py["test_magnet.py (py)"]
    class cli_tests_test_magnet_py mod;
    cli_tests_test_bencode_py["test_bencode.py (py)"]
    class cli_tests_test_bencode_py mod;
    scripts_check_no_rce_py["check_no_rce.py (py)"]
    class scripts_check_no_rce_py mod;
    cli_tests_test_events_py["test_events.py (py)"]
    class cli_tests_test_events_py mod;
    cli_tests_test_crypto_py["test_crypto.py (py)"]
    class cli_tests_test_crypto_py mod;
    cli_tests_test_keccak_py["test_keccak.py (py)"]
    class cli_tests_test_keccak_py mod;
    web_playwright_config_ts["playwright.config.ts (ts)"]
    class web_playwright_config_ts mod;
    cli_tests_test_abi_py["test_abi.py (py)"]
    class cli_tests_test_abi_py mod;
    cli_tests_test_index_py["test_index.py (py)"]
    class cli_tests_test_index_py mod;
    cli_tests_test_laws_py["test_laws.py (py)"]
    class cli_tests_test_laws_py mod;
    cli_src_anna_cli_bencode_py["bencode.py (py)"]
    class cli_src_anna_cli_bencode_py mod;
    cli_src_anna_cli_keccak_py["keccak.py (py)"]
    class cli_src_anna_cli_keccak_py mod;
    scripts_e2e_browser_sh["e2e_browser.sh (sh)"]
    class scripts_e2e_browser_sh mod;
    scripts_e2e_local_sh["e2e_local.sh (sh)"]
    class scripts_e2e_local_sh mod;
    cli_src_anna_cli_pure_py["pure.py (py)"]
    class cli_src_anna_cli_pure_py mod;
    scripts_demo_f0_sh["demo_f0.sh (sh)"]
    class scripts_demo_f0_sh mod;
    cli_src_anna_cli___init___py["__init__.py (py)"]
    class cli_src_anna_cli___init___py mod;
    deploy_cloudflared_tunnel_sh["cloudflared_tunnel.sh (sh)"]
    class deploy_cloudflared_tunnel_sh mod;
    deploy_ipfs_mirror_sh["ipfs_mirror.sh (sh)"]
    class deploy_ipfs_mirror_sh mod;
    scripts_interop_crypto_sh["interop_crypto.sh (sh)"]
    class scripts_interop_crypto_sh mod;
    scripts_interop_torrent_sh["interop_torrent.sh (sh)"]
    class scripts_interop_torrent_sh mod;
    scripts_sandbox_sh["sandbox.sh (sh)"]
    class scripts_sandbox_sh mod;
    end
    gateway_src_index_ts ~~~ gateway_test_ens_test_ts
    gateway_test_entries_test_ts ~~~ gateway_src_ens_ts
    gateway_src_ui_ts ~~~ gateway_src_chain_ts
    web_src_lib_crypto_ts ~~~ web_src_lib_torrent_ts
    web_src_components_SeedPanel_tsx ~~~ web_test_interop_test_ts
    web_test_crypto_test_ts ~~~ web_src_lib_files_ts
    web_src_components_DownloadPanel_tsx ~~~ web_src_lib_storage_ts
    web_src_components_IdentityPanel_tsx ~~~ cli_src_anna_cli_seed_py
    web_e2e_transfer_spec_ts ~~~ cli_tests_test_cli_py
    indexer_test_worker_test_ts ~~~ cli_tests_test_encryption_bdd_py
    contracts_lib_forge_std_scripts_vm_py ~~~ cli_tests_test_magnet_py
    scripts_mutants_py ~~~ scripts_check_no_rce_py
    web_src_main_tsx ~~~ cli_tests_test_events_py
    cli_tests_test_publish_bdd_py ~~~ cli_tests_test_crypto_py
    cli_tests_test_cli_py ~~~ web_playwright_config_ts
    cli_tests_test_encryption_bdd_py ~~~ cli_tests_test_abi_py
    cli_tests_test_magnet_py ~~~ cli_tests_test_index_py
    scripts_check_no_rce_py ~~~ cli_tests_test_laws_py
    cli_tests_test_events_py ~~~ scripts_e2e_browser_sh
    cli_tests_test_crypto_py ~~~ scripts_e2e_local_sh
    web_playwright_config_ts ~~~ scripts_demo_f0_sh
    cli_tests_test_abi_py ~~~ cli_src_anna_cli___init___py
    cli_tests_test_index_py ~~~ deploy_cloudflared_tunnel_sh
    cli_tests_test_laws_py ~~~ deploy_ipfs_mirror_sh
    scripts_e2e_browser_sh ~~~ scripts_interop_crypto_sh
    scripts_e2e_local_sh ~~~ scripts_interop_torrent_sh
    scripts_demo_f0_sh ~~~ scripts_sandbox_sh
    web_src_components_CollectionsPanel_tsx ~~~ web_src_lib_wallet_ts
    web_test_magnet_test_ts ~~~ web_src_lib_useWallet_ts
    web_src_components_IndexBrowser_tsx ~~~ web_src_lib_gateway_ts
    web_src_lib_magnet_ts ~~~ web_src_components_WalletBar_tsx
    web_src_App_tsx ~~~ web_src_lib_contracts_ts
    web_test_gateway_test_ts ~~~ web_vite_config_ts
    web_src_lib_wallet_ts ~~~ web_src_lib_config_ts
    cli_src_anna_cli_main_py ~~~ cli_src_anna_cli_index_py
    cli_src_anna_cli_chain_py ~~~ cli_src_anna_cli_ipfs_py
    cli_src_anna_cli_crypto_py ~~~ cli_src_anna_cli_magnet_py
    cli_tests_test_ipfs_py ~~~ cli_src_anna_cli_abi_py
    cli_src_anna_cli_events_py ~~~ cli_tests_test_keccak_py
    cli_src_anna_cli_rpc_py ~~~ cli_src_anna_cli_keccak_py
    cli_src_anna_cli_index_py ~~~ cli_src_anna_cli_pure_py
    cli_src_anna_cli_abi_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_src_anna_cli_chain_py -- resolved_imports --> cli_src_anna_cli_abi_py
    cli_src_anna_cli_chain_py -- resolved_imports --> cli_src_anna_cli_rpc_py
    cli_src_anna_cli_events_py -- resolved_imports --> cli_src_anna_cli_abi_py
    cli_src_anna_cli_events_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_src_anna_cli_index_py -- resolved_imports --> cli_src_anna_cli_pure_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_abi_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_chain_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_crypto_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_events_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_index_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_magnet_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_pure_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_rpc_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_seed_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_torrent_py
    cli_src_anna_cli_torrent_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_bencode_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_ipfs_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_tests_test_keccak_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_tests_test_torrent_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_torrent_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    gateway_src_entries_ts -- resolved_imports --> gateway_src_abi_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_abi_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_chain_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_ens_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_entries_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_ui_ts
    gateway_src_tracker_ts -- resolved_imports --> gateway_src_tracker_protocol_ts
    gateway_test_ens_test_ts -- resolved_imports --> gateway_src_ens_ts
    gateway_test_entries_test_ts -- resolved_imports --> gateway_src_entries_ts
    gateway_test_tracker_protocol_test_ts -- resolved_imports --> gateway_src_tracker_protocol_ts
    gateway_test_tracker_test_ts -- resolved_imports --> gateway_src_tracker_ts
    gateway_test_ui_test_ts -- resolved_imports --> gateway_src_ui_ts
    indexer_src_scan_ts -- resolved_imports --> indexer_src_events_ts
    indexer_src_worker_ts -- resolved_imports --> indexer_src_scan_ts
    indexer_test_events_test_ts -- resolved_imports --> indexer_src_events_ts
    indexer_test_scan_test_ts -- resolved_imports --> indexer_src_scan_ts
    web_src_App_tsx -- resolved_imports --> web_src_components_CollectionsPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_DownloadPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_IdentityPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_IndexBrowser_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_SeedPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_WalletBar_tsx
    web_src_App_tsx -- resolved_imports --> web_src_lib_useWallet_ts
    web_src_App_tsx -- resolved_imports --> web_src_lib_useWallet_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_config_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_contracts_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_gateway_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_wallet_ts
    web_src_components_DownloadPanel_tsx -- resolved_imports --> web_src_lib_crypto_ts
    web_src_components_DownloadPanel_tsx -- resolved_imports --> web_src_lib_files_ts
    web_src_components_DownloadPanel_tsx -- resolved_imports --> web_src_lib_storage_ts
    web_src_components_DownloadPanel_tsx -- resolved_imports --> web_src_lib_torrent_ts
    web_src_components_IdentityPanel_tsx -- resolved_imports --> web_src_lib_crypto_ts
    web_src_components_IdentityPanel_tsx -- resolved_imports --> web_src_lib_files_ts
    web_src_components_IdentityPanel_tsx -- resolved_imports --> web_src_lib_storage_ts
    web_src_components_IndexBrowser_tsx -- resolved_imports --> web_src_lib_config_ts
    web_src_components_IndexBrowser_tsx -- resolved_imports --> web_src_lib_gateway_ts
    web_src_components_IndexBrowser_tsx -- resolved_imports --> web_src_lib_magnet_ts
    web_src_components_SeedPanel_tsx -- resolved_imports --> web_src_lib_config_ts
    web_src_components_SeedPanel_tsx -- resolved_imports --> web_src_lib_contracts_ts
    web_src_components_SeedPanel_tsx -- resolved_imports --> web_src_lib_crypto_ts
    web_src_components_SeedPanel_tsx -- resolved_imports --> web_src_lib_magnet_ts
    web_src_components_SeedPanel_tsx -- resolved_imports --> web_src_lib_torrent_ts
    web_src_components_SeedPanel_tsx -- resolved_imports --> web_src_lib_wallet_ts
    web_src_components_WalletBar_tsx -- resolved_imports --> web_src_lib_config_ts
    web_src_components_WalletBar_tsx -- resolved_imports --> web_src_lib_wallet_ts
    web_src_lib_gateway_ts -- resolved_imports --> web_src_lib_config_ts
    web_src_lib_torrent_ts -- resolved_imports --> web_src_lib_files_ts
    web_src_lib_torrent_ts -- resolved_imports --> cli_src_anna_cli_seed_py
    web_src_lib_useWallet_ts -- resolved_imports --> web_src_lib_wallet_ts
    web_test_crypto_test_ts -- resolved_imports --> web_src_lib_crypto_ts
    web_test_files_test_ts -- resolved_imports --> web_src_lib_files_ts
    web_test_gateway_test_ts -- resolved_imports --> web_src_lib_gateway_ts
    web_test_interop_test_ts -- resolved_imports --> web_src_lib_crypto_ts
    web_test_magnet_test_ts -- resolved_imports --> web_src_lib_magnet_ts
    web_vite_config_ts -- resolved_imports --> web_src_lib_config_ts
    ext___future__["__future__"]
    class ext___future__ ext;
    cli_src_anna_cli_abi_py -.->|imports| ext___future__
    ext_keccak["keccak"]
    class ext_keccak ext;
    cli_src_anna_cli_abi_py -.->|imports| ext_keccak
    cli_src_anna_cli_bencode_py -.->|imports| ext___future__
    cli_src_anna_cli_chain_py -.->|imports| ext___future__
    ext_os["os"]
    class ext_os ext;
    cli_src_anna_cli_chain_py -.->|imports| ext_os
    ext_time["time"]
    class ext_time ext;
    cli_src_anna_cli_chain_py -.->|imports| ext_time
    ext_abi["abi"]
    class ext_abi ext;
    cli_src_anna_cli_chain_py -.->|imports| ext_abi
    ext_rpc["rpc"]
    class ext_rpc ext;
    cli_src_anna_cli_chain_py -.->|imports| ext_rpc
    ext_eth_account["eth_account"]
    class ext_eth_account ext;
    cli_src_anna_cli_chain_py -.->|imports| ext_eth_account
    cli_src_anna_cli_chain_py -.->|imports| ext_eth_account
    cli_src_anna_cli_crypto_py -.->|imports| ext___future__
    ext_base64["base64"]
    class ext_base64 ext;
    cli_src_anna_cli_crypto_py -.->|imports| ext_base64
    cli_src_anna_cli_crypto_py -.->|imports| ext_os
    ext_cryptography_hazmat_primitives["cryptography.hazmat.primitives"]
    class ext_cryptography_hazmat_primitives ext;
    cli_src_anna_cli_crypto_py -.->|imports| ext_cryptography_hazmat_primitives
    ext_cryptography_hazmat_primitives_ciphers_aead["cryptography.hazmat.primitives.ciphers.aead"]
    class ext_cryptography_hazmat_primitives_ciphers_aead ext;
    cli_src_anna_cli_crypto_py -.->|imports| ext_cryptography_hazmat_primitives_ciphers_aead
    ext_cryptography_hazmat_primitives_kdf_hkdf["cryptography.hazmat.primitives.kdf.hkdf"]
    class ext_cryptography_hazmat_primitives_kdf_hkdf ext;
    cli_src_anna_cli_crypto_py -.->|imports| ext_cryptography_hazmat_primitives_kdf_hkdf
    ext_kyber_py_ml_kem["kyber_py.ml_kem"]
    class ext_kyber_py_ml_kem ext;
    cli_src_anna_cli_crypto_py -.->|imports| ext_kyber_py_ml_kem
    cli_src_anna_cli_events_py -.->|imports| ext___future__
    cli_src_anna_cli_events_py -.->|imports| ext_abi
    cli_src_anna_cli_events_py -.->|imports| ext_keccak
    cli_src_anna_cli_index_py -.->|imports| ext___future__
    ext_dataclasses["dataclasses"]
    class ext_dataclasses ext;
    cli_src_anna_cli_index_py -.->|imports| ext_dataclasses
    ext_typing["typing"]
    class ext_typing ext;
    cli_src_anna_cli_index_py -.->|imports| ext_typing
    ext_pure["pure"]
    class ext_pure ext;
    cli_src_anna_cli_index_py -.->|imports| ext_pure
    cli_src_anna_cli_ipfs_py -.->|imports| ext___future__
    ext_json["json"]
    class ext_json ext;
    cli_src_anna_cli_ipfs_py -.->|imports| ext_json
    cli_src_anna_cli_ipfs_py -.->|imports| ext_os
    ext_urllib_request["urllib.request"]
    class ext_urllib_request ext;
    cli_src_anna_cli_ipfs_py -.->|imports| ext_urllib_request
    ext_pathlib["pathlib"]
    class ext_pathlib ext;
    cli_src_anna_cli_ipfs_py -.->|imports| ext_pathlib
    cli_src_anna_cli_keccak_py -.->|imports| ext___future__
    cli_src_anna_cli_magnet_py -.->|imports| ext___future__
    cli_src_anna_cli_magnet_py -.->|imports| ext_base64
    cli_src_anna_cli_magnet_py -.->|imports| ext_dataclasses
    ext_urllib_parse["urllib.parse"]
    class ext_urllib_parse ext;
    cli_src_anna_cli_magnet_py -.->|imports| ext_urllib_parse
    cli_src_anna_cli_main_py -.->|imports| ext___future__
    ext_argparse["argparse"]
    class ext_argparse ext;
    cli_src_anna_cli_main_py -.->|imports| ext_argparse
    cli_src_anna_cli_main_py -.->|imports| ext_json
    cli_src_anna_cli_main_py -.->|imports| ext_os
    ext_stat["stat"]
    class ext_stat ext;
    cli_src_anna_cli_main_py -.->|imports| ext_stat
    ext_sys["sys"]
    class ext_sys ext;
    cli_src_anna_cli_main_py -.->|imports| ext_sys
    cli_src_anna_cli_main_py -.->|imports| ext_time
    cli_src_anna_cli_main_py -.->|imports| ext_pathlib
    cli_src_anna_cli_main_py -.->|imports| ext_abi
    ext_chain["chain"]
    class ext_chain ext;
    cli_src_anna_cli_main_py -.->|imports| ext_chain
    ext_crypto["crypto"]
    class ext_crypto ext;
    cli_src_anna_cli_main_py -.->|imports| ext_crypto
```

---

## UML Class Diagram

Auto-generated Mermaid class diagrams from parsed class-level symbols, split into groups of at most 6 classes so each diagram stays readable. Per-module class diagrams with exact members live in `readmenator-apidocs/modules/`.

#### `cli/src/anna_cli/bencode.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/ipfs.py`

```mermaid
classDiagram
  direction LR
  class bencode_py_BencodeError {
    <<class>>
    +encode(value)
    +decode(data)
    +_decode(data, offset)
  }
  class chain_py_ChainError {
    <<class>>
    +load_key(env)
    +address_of(private_key)
    +wait_receipt(rpc, tx_hash, timeout)
    +_send(rpc, private_key, to, data, value, confirm)
    +send_call(rpc, private_key, to, signature)
    +send_value(rpc, private_key, to, amount_wei, confirm)
    +call_uint(rpc, to, signature)
  }
  class crypto_py_CryptoUnavailable {
    <<class>>
    +_require()
    +b64e(raw)
    +b64d(text)
    +generate_identity()
    +public_key_of(identity)
    +secret_key_of(identity)
    +_derive(shared_secret, kem_ciphertext)
    +_aad(alg, recipients)
    +encrypt(plaintext, public_keys)
    +decrypt(envelope, secret_key)
  }
  class index_py_Index {
    <<class>>
    +apply_event(index, event)
    +merge_events(events)
    +reputation(index)
    +to_json(index)
    +bucket(address)
  }
  class ipfs_py_IpfsError {
    <<class>>
    +add_file(api, path, timeout, pin)
  }
```

#### `cli/src/anna_cli/magnet.py`, `cli/src/anna_cli/rpc.py`, `cli/src/anna_cli/seed.py`

```mermaid
classDiagram
  direction LR
  class magnet_py_MagnetError {
    <<class>>
    +_parse_xt(value)
    +parse_magnet(uri)
    +infohash_hex(self)
  }
  class magnet_py_Magnet {
    <<class>>
    +_parse_xt(value)
    +parse_magnet(uri)
    +infohash_hex(self)
  }
  class rpc_py_RpcError {
    <<class>>
    +__init__(self, url, timeout)
    +call(self, method, params)
    +block_number(self)
    +chain_id(self)
    +get_logs(self, address, topics, from_block, to_block)
    +get_code(self, address)
  }
  class rpc_py_Rpc {
    <<class>>
    +__init__(self, url, timeout)
    +call(self, method, params)
    +block_number(self)
    +chain_id(self)
    +get_logs(self, address, topics, from_block, to_block)
    +get_code(self, address)
  }
  class seed_py_SeedUnavailable {
    <<class>>
    +_libtorrent()
    +create_torrent(path, trackers, webseeds)
    +seed_forever(torrent_bytes, save_path)
  }
```

#### `cli/src/anna_cli/torrent.py`, `cli/tests/test_ipfs.py`

```mermaid
classDiagram
  direction LR
  class torrent_py_TorrentError {
    <<class>>
    +build_magnet(info_hash, name, trackers)
    +choose_piece_length(total)
    +collect_files(root)
    +_hash_pieces(root, files, piece_length)
    +create_torrent(path)
  }
  class torrent_py_TorrentFile {
    <<class>>
    +build_magnet(info_hash, name, trackers)
    +choose_piece_length(total)
    +collect_files(root)
    +_hash_pieces(root, files, piece_length)
    +create_torrent(path)
  }
  class torrent_py_CreatedTorrent {
    <<class>>
    +build_magnet(info_hash, name, trackers)
    +choose_piece_length(total)
    +collect_files(root)
    +_hash_pieces(root, files, piece_length)
    +create_torrent(path)
  }
  class test_ipfs_py__Handler {
    <<class>>
    +ipfs_server()
    +test_add_file_returns_cid(tmp_path, ipfs_server)
    +do_POST(self)
    +log_message(self)
  }
```

#### `contracts/lib/forge-std/scripts/vm.py`

```mermaid
classDiagram
  direction LR
  class vm_py_CmpCheatcode {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Visibility {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Mutability {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Function {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Cheatcode {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Error {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Event {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_EnumVariant {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Enum {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_StructField {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Struct {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Cheatcodes {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_Item {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_ItemOrder {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
  class vm_py_CheatcodesPrinter {
    <<class>>
    +main()
    +update_interface_ids(safe, unsafe)
    +cmp_cheatcode(a, b)
    +prefix_with_group_headers(cheats)
    +group(s)
    +memory_to_calldata(m)
    +__init__(self, cheatcode)
    +__lt__(self, other)
    +__eq__(self, other)
    +__gt__(self, other)
  }
```

#### `gateway/src/tracker.ts`, `gateway/test/tracker.test.ts`, `indexer/src/events.ts`, `indexer/test/scan.test.ts`, `indexer/test/worker.test.ts`

```mermaid
classDiagram
  direction LR
  class tracker_ts_TrackerRoom {
    <<class>>
    +constructor
    +fetch
    +webSocketMessage
    +webSocketClose
    +peerIdOf
    +infoHashOf
    +attachmentOf
    +send
  }
  class tracker_test_ts_FakeSocket {
    <<class>>
    +makeRoom
    +announce
    +asSocket
    +send
    +serializeAttachment
    +deserializeAttachment
  }
  class events_ts_IndexBuilder {
    <<class>>
    +base
    +decodeRegistryLog
    +decodeCollectionsLog
    +bucket
    +fromDocument
    +apply
    +toDocument
  }
  class scan_test_ts_FakeKV {
    <<class>>
    +publishedLog
    +fakeClient
    +env
    +REGISTRY
    +COLLECTIONS
    +document
    +document
    +get
    +put
  }
  class worker_test_ts_FakeKV {
    <<class>>
    +makeEnv
    +get
    +put
  }
```

---

## Code Property Graph

Machine-readable Code Property Graph (CPG) in JSON-LD format. This block allows AI agents to parse the full structural graph without additional file reads. Compatible with GraphRAG pipelines.

```json
{"@context": "https://schema.org", "analysis": {"communities": [{"cohesion": 0.9, "id": 0, "label": "cli/src/anna_cli: main", "size": 13}, {"cohesion": 0.72, "id": 1, "label": "web/src/lib: wallet", "size": 13}, {"cohesion": 0.636, "id": 2, "label": "web/src/lib: crypto", "size": 11}, {"cohesion": 1.0, "id": 3, "label": "gateway/src", "size": 9}, {"cohesion": 1.0, "id": 4, "label": "indexer/src", "size": 5}, {"cohesion": 0.75, "id": 5, "label": "cli/src/anna_cli: torrent", "size": 4}, {"cohesion": 1.0, "id": 6, "label": "gateway/test", "size": 4}], "god_nodes": [{"node_id": "cli/src/anna_cli/main.py", "score": 25.8}, {"node_id": "web/src/components/SeedPanel.tsx", "score": 14.3}, {"node_id": "web/src/App.tsx", "score": 14.2}, {"node_id": "web/src/lib/config.ts", "score": 12.5}, {"node_id": "web/src/lib/crypto.ts", "score": 11.3}, {"node_id": "web/src/components/CollectionsPanel.tsx", "score": 10.5}, {"node_id": "web/src/components/DownloadPanel.tsx", "score": 10.4}, {"node_id": "gateway/src/index.ts", "score": 10.0}, {"node_id": "cli/src/anna_cli/abi.py", "score": 8.8}, {"node_id": "web/src/lib/wallet.ts", "score": 8.6}], "surprising_connections": [{"hops": 9, "source": "cli/tests/test_bencode.py", "target": "web/test/gateway.test.ts"}, {"hops": 9, "source": "cli/tests/test_torrent.py", "target": "web/test/gateway.test.ts"}, {"hops": 8, "source": "cli/src/anna_cli/bencode.py", "target": "web/test/gateway.test.ts"}, {"hops": 8, "source": "cli/tests/test_bencode.py", "target": "web/src/components/CollectionsPanel.tsx"}, {"hops": 8, "source": "cli/tests/test_bencode.py", "target": "web/src/components/IndexBrowser.tsx"}]}, "edges": [{"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/abi.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/abi.py", "target": "keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/bencode.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "rpc"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "cryptography.hazmat.primitives"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "cryptography.hazmat.primitives.ciphers.aead"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "cryptography.hazmat.primitives.kdf.hkdf"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "kyber_py.ml_kem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/events.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/events.py", "target": "abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/events.py", "target": "keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "pure"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/keccak.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "stat"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "chain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "events"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "index"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "pure"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "rpc"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "seed"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "torrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "itertools"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "urllib.error"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "libtorrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_abi.py", "target": "anna_cli.abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bencode.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bencode.py", "target": "anna_cli.bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_encryption_bdd.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_encryption_bdd.py", "target": "pytest_bdd"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_encryption_bdd.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_events.py", "target": "anna_cli.abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_events.py", "target": "anna_cli.events"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_index.py", "target": "anna_cli.index"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "http.server"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "threading"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "anna_cli.ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_keccak.py", "target": "anna_cli.keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_laws.py", "target": "testme"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_magnet.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_magnet.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_magnet.py", "target": "anna_cli.magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_publish_bdd.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_publish_bdd.py", "target": "pytest_bdd"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_publish_bdd.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "math"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.torrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "copy"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "re"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "subprocess"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "enum"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "urllib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/abi.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "infohashes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "getEntry"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "isPublished"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "collectionAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "getCollection"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "roleOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "membersOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/chain.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "createPublicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "cacheTtl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "isFinite"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/ens.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/ens.ts", "target": "viem/chains"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/ens.ts", "target": "viem/ens"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "normalizeEnsName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "normalize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "resolveGatewayUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "createPublicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "getEnsText"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/entries.ts", "target": "./abi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "normalizeLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "filterEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "some"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "includes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "all"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "hono"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "hono/cors"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./cache"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./chain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./ens"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./entries"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./ui"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "use"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "next"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "use"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "next"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "cors"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "html"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "body"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "body"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "query"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "makeCache"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "param"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "param"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "param"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "all"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeEnsName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "makeCache"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "resolveGatewayUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "notFound"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "onError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "signal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "signal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "signal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "isFinite"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "peerOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/tracker.ts", "target": "./tracker-protocol"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "constructor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "acceptWebSocket"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "getWebSockets"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "peerIdOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "infoHashOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "serializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "infoHashOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "chooseTargets"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "peerIdOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "forEach"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "webSocketClose"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "peerIdOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "attachmentOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "infoHashOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "attachmentOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "attachmentOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "deserializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "media"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "cell"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "short"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "replaceChildren"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "addEventListener"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "load"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ens.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ens.test.ts", "target": "../src/ens"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/entries.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/entries.test.ts", "target": "../src/entries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker-protocol.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker-protocol.test.ts", "target": "../src/tracker-protocol"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "each"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "chooseTargets"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker.test.ts", "target": "../src/tracker"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "serializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "deserializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "asSocket"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ui.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ui.test.ts", "target": "../src/ui"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/events.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "base"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeRegistryLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeEventLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "base"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeCollectionsLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeEventLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "base"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "fromDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "localeCompare"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "localeCompare"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "bucket"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "bucket"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/scan.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/scan.ts", "target": "./events"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getBlockNumber"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getChainId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getLogs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "viemScanClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "createPublicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getChainId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getLogs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getBlockNumber"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "fromDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "all"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getLogs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "decodeRegistryLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "decodeCollectionsLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/worker.ts", "target": "./scan"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "scheduled"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "waitUntil"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "then"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "log"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/events.test.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/events.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/events.test.ts", "target": "../src/events"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "log"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeAbiParameters"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "decodeRegistryLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeAbiParameters"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "populated"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "populated"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "populated"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "fromDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/scan.test.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/scan.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/scan.test.ts", "target": "../src/scan"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "publishedLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "encodeAbiParameters"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "env"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/worker.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/check_no_rce.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/check_no_rce.py", "target": "re"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/check_no_rce.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "shutil"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "subprocess"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "tempfile"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:url"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "@playwright/test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "dirname"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "sha256"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "createHash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "update"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "digest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "info"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "outputPath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newContext"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newContext"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newPage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newPage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "goto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "first"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "setInputFiles"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "first"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toHaveValue"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "inputValue"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "goto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByPlaceholder"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "poll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "evaluate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toBeVisible"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "waitForEvent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "info"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "outputPath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "saveAs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/playwright.config.ts", "target": "@playwright/test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/playwright.config.ts", "target": "defineConfig"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/CollectionsPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/DownloadPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/IdentityPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/IndexBrowser"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/SeedPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/WalletBar"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./lib/useWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "useWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "setMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "setTab"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "setTab"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/contracts"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/gateway"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setCollections"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "refresh"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "refreshMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "action"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMetadataCid"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "create"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setSelected"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "archive"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMember"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "grant"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "refresh"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/files"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/storage"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/torrent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setInterval"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "clearInterval"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setTorrent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "saveTorrentFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "loadIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "decrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "start"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "save"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "decryptFile"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "../lib/crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "../lib/files"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "../lib/storage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "loadIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "saveIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "clearIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "saveIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "writeText"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "importIdentity"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "../lib/gateway"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "../lib/magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setLoading"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setLoading"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setQuery"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "onDownload"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/contracts"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/torrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setSeeded"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "parsePublicKeys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "seedFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setSeeded"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "keys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setRecipients"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "start"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setMetadataCid"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setLicense"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setCollectionId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "publish"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/WalletBar.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/WalletBar.tsx", "target": "../lib/wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/WalletBar.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/WalletBar.tsx", "target": "switchChain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/WalletBar.tsx", "target": "connect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "defaultGateway"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "defaultGateway"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/contracts.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "setRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "archiveCollection"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/crypto.ts", "target": "@noble/post-quantum/ml-kem.js"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromCharCode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "btoa"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "atob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "charCodeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "keygen"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "secretKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "parsePublicKeys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesEncrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesDecrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aad"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "getRandomValues"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encapsulate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "getRandomValues"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesEncrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "getRandomValues"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesEncrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "decrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "decapsulate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesDecrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesDecrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aad"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "safeFileName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "pop"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "createObjectURL"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "safeFileName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "setTimeout"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "revokeObjectURL"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/gateway.ts", "target": "./config"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "getEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "getCollections"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "getMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "registryInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "infohashFromMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "trackerUrlFor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "loadIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "getItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "saveIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "setItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "clearIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "removeItem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/torrent.ts", "target": "./files"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "seedFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "seed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "snapshot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "addMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "add"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "saveTorrentFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/useWallet.ts", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/useWallet.ts", "target": "./wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "useWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "connectWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setAddress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setChainId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/wallet.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "request"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "injectedProvider"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "connectWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "injectedProvider"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "request"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "createWalletClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "switchChain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "injectedProvider"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/main.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/main.tsx", "target": "react-dom/client"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/main.tsx", "target": "./styles.css"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/main.tsx", "target": "createRoot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/main.tsx", "target": "render"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/crypto.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/crypto.test.ts", "target": "../src/lib/crypto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "parsePublicKeys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/files.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/files.test.ts", "target": "../src/lib/files"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/gateway.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/gateway.test.ts", "target": "../src/lib/gateway"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "afterEach"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "unstubAllGlobals"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toHaveBeenCalledOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "../src/lib/crypto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "existsSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "writeFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/magnet.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/magnet.test.ts", "target": "../src/lib/magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "xtOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "registryInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "infohashFromMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/vite.config.ts", "target": "vite-plugin-node-polyfills"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/vite.config.ts", "target": "vitest/config"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/vite.config.ts", "target": "defineConfig"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/vite.config.ts", "target": "react"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/vite.config.ts", "target": "nodePolyfills"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/abi.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/chain.py", "target": "cli/src/anna_cli/abi.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/chain.py", "target": "cli/src/anna_cli/rpc.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/events.py", "target": "cli/src/anna_cli/abi.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/events.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/index.py", "target": "cli/src/anna_cli/pure.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/abi.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/chain.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/crypto.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/events.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/index.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/magnet.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/pure.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/rpc.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/seed.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/torrent.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/torrent.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_bencode.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_ipfs.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_keccak.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_torrent.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_torrent.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/entries.ts", "target": "gateway/src/abi.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/abi.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/chain.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/ens.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/entries.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/ui.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/tracker.ts", "target": "gateway/src/tracker-protocol.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/ens.test.ts", "target": "gateway/src/ens.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/entries.test.ts", "target": "gateway/src/entries.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/tracker-protocol.test.ts", "target": "gateway/src/tracker-protocol.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/tracker.test.ts", "target": "gateway/src/tracker.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/ui.test.ts", "target": "gateway/src/ui.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/src/scan.ts", "target": "indexer/src/events.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/src/worker.ts", "target": "indexer/src/scan.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/test/events.test.ts", "target": "indexer/src/events.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/test/scan.test.ts", "target": "indexer/src/scan.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/CollectionsPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/DownloadPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/IdentityPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/IndexBrowser.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/SeedPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/WalletBar.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/lib/useWallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/lib/useWallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/contracts.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/storage.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/torrent.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IdentityPanel.tsx", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IdentityPanel.tsx", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IdentityPanel.tsx", "target": "web/src/lib/storage.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IndexBrowser.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IndexBrowser.tsx", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IndexBrowser.tsx", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/contracts.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/torrent.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/WalletBar.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/WalletBar.tsx", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/gateway.ts", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/torrent.ts", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/torrent.ts", "target": "cli/src/anna_cli/seed.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/useWallet.ts", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/crypto.test.ts", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/files.test.ts", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/gateway.test.ts", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/interop.test.ts", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/magnet.test.ts", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/vite.config.ts", "target": "web/src/lib/config.ts"}], "generator": "readmenator", "metadata": {"edge_count": 2715, "file_count": 84, "language_count": 4, "symbol_count": 406}, "nodes": [{"id": "cli/src/anna_cli/__init__.py", "kind": "module", "label": "__init__.py", "language": "py", "sha256": "69437bfa655777d7", "symbol_count": 0, "symbols": []}, {"id": "cli/src/anna_cli/abi.py", "kind": "module", "label": "abi.py", "language": "py", "sha256": "bac2008df1226c8d", "symbol_count": 8, "symbols": [{"kind": "function", "line": 8, "name": "word", "signature": "def word(value)"}, {"kind": "function", "line": 12, "name": "as_word", "signature": "def as_word(value)"}, {"kind": "function", "line": 27, "name": "encode_string", "signature": "def encode_string(value)"}, {"kind": "function", "line": 33, "name": "encode_abi", "signature": "def encode_abi(types, values)"}, {"kind": "function", "line": 53, "name": "encode_call", "signature": "def encode_call(signature)"}, {"kind": "function", "line": 61, "name": "read_word", "signature": "def read_word(data, index)"}, {"kind": "function", "line": 65, "name": "decode_string", "signature": "def decode_string(data, offset)"}, {"kind": "function", "line": 70, "name": "decode_address", "signature": "def decode_address(topic)"}]}, {"id": "cli/src/anna_cli/bencode.py", "kind": "module", "label": "bencode.py", "language": "py", "sha256": "5bfec6288e6f3be2", "symbol_count": 4, "symbols": [{"kind": "class", "line": 4, "name": "BencodeError", "signature": "class BencodeError(ValueError)"}, {"kind": "function", "line": 8, "name": "encode", "signature": "def encode(value)"}, {"kind": "function", "line": 30, "name": "decode", "signature": "def decode(data)"}, {"kind": "function", "line": 37, "name": "_decode", "signature": "def _decode(data, offset)"}]}, {"id": "cli/src/anna_cli/chain.py", "kind": "module", "label": "chain.py", "language": "py", "sha256": "4d97de9e78723f6e", "symbol_count": 8, "symbols": [{"kind": "class", "line": 12, "name": "ChainError", "signature": "class ChainError(RuntimeError)"}, {"kind": "function", "line": 16, "name": "load_key", "signature": "def load_key(env)"}, {"kind": "function", "line": 23, "name": "address_of", "signature": "def address_of(private_key)"}, {"kind": "function", "line": 29, "name": "wait_receipt", "signature": "def wait_receipt(rpc, tx_hash, timeout)"}, {"kind": "function", "line": 41, "name": "_send", "signature": "def _send(rpc, private_key, to, data, value, confirm)"}, {"kind": "function", "line": 74, "name": "send_call", "signature": "def send_call(rpc, private_key, to, signature)"}, {"kind": "function", "line": 86, "name": "send_value", "signature": "def send_value(rpc, private_key, to, amount_wei, confirm)"}, {"kind": "function", "line": 90, "name": "call_uint", "signature": "def call_uint(rpc, to, signature)"}]}, {"id": "cli/src/anna_cli/crypto.py", "kind": "module", "label": "crypto.py", "language": "py", "sha256": "315dabe8e5588a37", "symbol_count": 11, "symbols": [{"kind": "class", "line": 12, "name": "CryptoUnavailable", "signature": "class CryptoUnavailable(RuntimeError)"}, {"kind": "function", "line": 16, "name": "_require", "signature": "def _require()"}, {"kind": "function", "line": 27, "name": "b64e", "signature": "def b64e(raw)"}, {"kind": "function", "line": 31, "name": "b64d", "signature": "def b64d(text)"}, {"kind": "function", "line": 35, "name": "generate_identity", "signature": "def generate_identity()"}, {"kind": "function", "line": 46, "name": "public_key_of", "signature": "def public_key_of(identity)"}, {"kind": "function", "line": 50, "name": "secret_key_of", "signature": "def secret_key_of(identity)"}, {"kind": "function", "line": 54, "name": "_derive", "signature": "def _derive(shared_secret, kem_ciphertext)"}, {"kind": "function", "line": 61, "name": "_aad", "signature": "def _aad(alg, recipients)"}, {"kind": "function", "line": 67, "name": "encrypt", "signature": "def encrypt(plaintext, public_keys)"}, {"kind": "function", "line": 89, "name": "decrypt", "signature": "def decrypt(envelope, secret_key)"}]}, {"id": "cli/src/anna_cli/events.py", "kind": "module", "label": "events.py", "language": "py", "sha256": "5e5cae1618d88796", "symbol_count": 8, "symbols": [{"kind": "function", "line": 27, "name": "_topics", "signature": "def _topics(log)"}, {"kind": "function", "line": 31, "name": "_data", "signature": "def _data(log)"}, {"kind": "function", "line": 36, "name": "_hex", "signature": "def _hex(raw)"}, {"kind": "function", "line": 40, "name": "_int", "signature": "def _int(value)"}, {"kind": "function", "line": 48, "name": "_base", "signature": "def _base(log, kind, name)"}, {"kind": "function", "line": 58, "name": "decode_registry_log", "signature": "def decode_registry_log(log)"}, {"kind": "function", "line": 92, "name": "decode_collections_log", "signature": "def decode_collections_log(log)"}, {"kind": "function", "line": 128, "name": "decode_log", "signature": "def decode_log(log)"}]}, {"id": "cli/src/anna_cli/index.py", "kind": "module", "label": "index.py", "language": "py", "sha256": "81e7f66946236af0", "symbol_count": 6, "symbols": [{"kind": "class", "line": 10, "name": "Index", "signature": "class Index"}, {"kind": "function", "line": 22, "name": "apply_event", "signature": "def apply_event(index, event)"}, {"kind": "function", "line": 101, "name": "merge_events", "signature": "def merge_events(events)"}, {"kind": "function", "line": 109, "name": "reputation", "signature": "def reputation(index)"}, {"kind": "function", "line": 125, "name": "to_json", "signature": "def to_json(index)"}, {"kind": "function", "line": 112, "name": "bucket", "signature": "def bucket(address)"}]}, {"id": "cli/src/anna_cli/ipfs.py", "kind": "module", "label": "ipfs.py", "language": "py", "sha256": "0dd1cb7875d8fd60", "symbol_count": 2, "symbols": [{"kind": "class", "line": 9, "name": "IpfsError", "signature": "class IpfsError(RuntimeError)"}, {"kind": "function", "line": 13, "name": "add_file", "signature": "def add_file(api, path, timeout, pin)"}]}, {"id": "cli/src/anna_cli/keccak.py", "kind": "module", "label": "keccak.py", "language": "py", "sha256": "d5bac6f0c28a568d", "symbol_count": 3, "symbols": [{"kind": "function", "line": 41, "name": "_rotl", "signature": "def _rotl(value, shift)"}, {"kind": "function", "line": 47, "name": "_permute", "signature": "def _permute(state)"}, {"kind": "function", "line": 67, "name": "keccak256", "signature": "def keccak256(data)"}]}, {"id": "cli/src/anna_cli/magnet.py", "kind": "module", "label": "magnet.py", "language": "py", "sha256": "6f77e874c60914c2", "symbol_count": 5, "symbols": [{"kind": "class", "line": 8, "name": "MagnetError", "signature": "class MagnetError(ValueError)"}, {"kind": "class", "line": 13, "name": "Magnet", "signature": "class Magnet"}, {"kind": "function", "line": 26, "name": "_parse_xt", "signature": "def _parse_xt(value)"}, {"kind": "function", "line": 53, "name": "parse_magnet", "signature": "def parse_magnet(uri)"}, {"kind": "method", "line": 22, "name": "infohash_hex", "signature": "def infohash_hex(self)"}]}, {"id": "cli/src/anna_cli/main.py", "kind": "module", "label": "main.py", "language": "py", "sha256": "98edcdde7e6d18ff", "symbol_count": 18, "symbols": [{"kind": "function", "line": 47, "name": "_write_secret", "signature": "def _write_secret(path, text)"}, {"kind": "function", "line": 52, "name": "_require_address", "signature": "def _require_address(value, env_name, label)"}, {"kind": "function", "line": 59, "name": "cmd_magnet", "signature": "def cmd_magnet(args)"}, {"kind": "function", "line": 80, "name": "cmd_publish", "signature": "def cmd_publish(args)"}, {"kind": "function", "line": 155, "name": "cmd_index", "signature": "def cmd_index(args)"}, {"kind": "function", "line": 188, "name": "cmd_keys_generate", "signature": "def cmd_keys_generate(args)"}, {"kind": "function", "line": 198, "name": "cmd_encrypt", "signature": "def cmd_encrypt(args)"}, {"kind": "function", "line": 209, "name": "cmd_decrypt", "signature": "def cmd_decrypt(args)"}, {"kind": "function", "line": 217, "name": "cmd_ipfs_add", "signature": "def cmd_ipfs_add(args)"}, {"kind": "function", "line": 222, "name": "cmd_torrent_create", "signature": "def cmd_torrent_create(args)"}, {"kind": "function", "line": 255, "name": "cmd_seed", "signature": "def cmd_seed(args)"}, {"kind": "function", "line": 267, "name": "cmd_collections_create", "signature": "def cmd_collections_create(args)"}, {"kind": "function", "line": 281, "name": "cmd_collections_grant", "signature": "def cmd_collections_grant(args)"}, {"kind": "function", "line": 292, "name": "cmd_collections_archive", "signature": "def cmd_collections_archive(args)"}, {"kind": "function", "line": 300, "name": "cmd_moderate_withdraw", "signature": "def cmd_moderate_withdraw(args)"}, {"kind": "function", "line": 308, "name": "cmd_moderate_restore", "signature": "def cmd_moderate_restore(args)"}, {"kind": "function", "line": 316, "name": "build_parser", "signature": "def build_parser()"}, {"kind": "function", "line": 441, "name": "main", "signature": "def main(argv)"}]}, {"id": "cli/src/anna_cli/pure.py", "kind": "module", "label": "pure.py", "language": "py", "sha256": "2544e338cf41e67e", "symbol_count": 2, "symbols": [{"kind": "function", "line": 1, "name": "role_name", "signature": "def role_name(role)"}, {"kind": "function", "line": 11, "name": "clamp", "signature": "def clamp(value, low, high)"}]}, {"id": "cli/src/anna_cli/rpc.py", "kind": "module", "label": "rpc.py", "language": "py", "sha256": "1fe4a43f7b33537a", "symbol_count": 8, "symbols": [{"kind": "class", "line": 9, "name": "RpcError", "signature": "class RpcError(RuntimeError)"}, {"kind": "class", "line": 13, "name": "Rpc", "signature": "class Rpc"}, {"kind": "method", "line": 14, "name": "__init__", "signature": "def __init__(self, url, timeout)"}, {"kind": "method", "line": 19, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 36, "name": "block_number", "signature": "def block_number(self)"}, {"kind": "method", "line": 39, "name": "chain_id", "signature": "def chain_id(self)"}, {"kind": "method", "line": 42, "name": "get_logs", "signature": "def get_logs(self, address, topics, from_block, to_block)"}, {"kind": "method", "line": 55, "name": "get_code", "signature": "def get_code(self, address)"}]}, {"id": "cli/src/anna_cli/seed.py", "kind": "module", "label": "seed.py", "language": "py", "sha256": "535becc08b1b9eb8", "symbol_count": 4, "symbols": [{"kind": "class", "line": 7, "name": "SeedUnavailable", "signature": "class SeedUnavailable(RuntimeError)"}, {"kind": "function", "line": 11, "name": "_libtorrent", "signature": "def _libtorrent()"}, {"kind": "function", "line": 19, "name": "create_torrent", "signature": "def create_torrent(path, trackers, webseeds)"}, {"kind": "function", "line": 41, "name": "seed_forever", "signature": "def seed_forever(torrent_bytes, save_path)"}]}, {"id": "cli/src/anna_cli/torrent.py", "kind": "module", "label": "torrent.py", "language": "py", "sha256": "397cd3e81eb81407", "symbol_count": 8, "symbols": [{"kind": "class", "line": 15, "name": "TorrentError", "signature": "class TorrentError(ValueError)"}, {"kind": "class", "line": 20, "name": "TorrentFile", "signature": "class TorrentFile"}, {"kind": "class", "line": 26, "name": "CreatedTorrent", "signature": "class CreatedTorrent"}, {"kind": "function", "line": 36, "name": "build_magnet", "signature": "def build_magnet(info_hash, name, trackers)"}, {"kind": "function", "line": 47, "name": "choose_piece_length", "signature": "def choose_piece_length(total)"}, {"kind": "function", "line": 56, "name": "collect_files", "signature": "def collect_files(root)"}, {"kind": "function", "line": 80, "name": "_hash_pieces", "signature": "def _hash_pieces(root, files, piece_length)"}, {"kind": "function", "line": 102, "name": "create_torrent", "signature": "def create_torrent(path)"}]}, {"id": "cli/tests/test_abi.py", "kind": "module", "label": "test_abi.py", "language": "py", "sha256": "0bf99ea2ef42b7a7", "symbol_count": 8, "symbols": [{"kind": "function", "line": 11, "name": "test_publish_selector_matches_foundry", "signature": "def test_publish_selector_matches_foundry()"}, {"kind": "function", "line": 22, "name": "test_create_collection_selector_matches_foundry", "signature": "def test_create_collection_selector_matches_foundry()"}, {"kind": "function", "line": 26, "name": "test_set_role_selector_matches_foundry", "signature": "def test_set_role_selector_matches_foundry()"}, {"kind": "function", "line": 32, "name": "test_string_roundtrip", "signature": "def test_string_roundtrip()"}, {"kind": "function", "line": 37, "name": "test_encode_abi_mixed_head_and_tail", "signature": "def test_encode_abi_mixed_head_and_tail()"}, {"kind": "function", "line": 44, "name": "test_encode_abi_two_strings", "signature": "def test_encode_abi_two_strings()"}, {"kind": "function", "line": 51, "name": "test_decode_address_from_topic", "signature": "def test_decode_address_from_topic()"}, {"kind": "function", "line": 56, "name": "test_address_masks_to_160_bits", "signature": "def test_address_masks_to_160_bits()"}]}, {"id": "cli/tests/test_bencode.py", "kind": "module", "label": "test_bencode.py", "language": "py", "sha256": "ea8d3702f6cfc805", "symbol_count": 5, "symbols": [{"kind": "function", "line": 6, "name": "test_known_vectors", "signature": "def test_known_vectors()"}, {"kind": "function", "line": 15, "name": "test_roundtrip", "signature": "def test_roundtrip()"}, {"kind": "function", "line": 21, "name": "test_rejects_unsupported_types", "signature": "def test_rejects_unsupported_types()"}, {"kind": "function", "line": 27, "name": "test_decode_reports_truncated_input", "signature": "def test_decode_reports_truncated_input()"}, {"kind": "function", "line": 32, "name": "test_decode_rejects_malformed_input", "signature": "def test_decode_rejects_malformed_input()"}]}, {"id": "cli/tests/test_cli.py", "kind": "module", "label": "test_cli.py", "language": "py", "sha256": "7e3693ec40b58d72", "symbol_count": 8, "symbols": [{"kind": "function", "line": 8, "name": "test_magnet_command", "signature": "def test_magnet_command(capsys)"}, {"kind": "function", "line": 14, "name": "test_magnet_json", "signature": "def test_magnet_json(capsys)"}, {"kind": "function", "line": 21, "name": "test_invalid_magnet_returns_error", "signature": "def test_invalid_magnet_returns_error(capsys)"}, {"kind": "function", "line": 26, "name": "test_publish_dry_run_prints_calldata", "signature": "def test_publish_dry_run_prints_calldata(capsys)"}, {"kind": "function", "line": 44, "name": "test_index_without_addresses_fails", "signature": "def test_index_without_addresses_fails(capsys)"}, {"kind": "function", "line": 49, "name": "test_keys_encrypt_decrypt_roundtrip", "signature": "def test_keys_encrypt_decrypt_roundtrip(tmp_path)"}, {"kind": "function", "line": 67, "name": "test_keys_generate_refuses_overwrite", "signature": "def test_keys_generate_refuses_overwrite(tmp_path)"}, {"kind": "function", "line": 73, "name": "test_torrent_create_writes_outputs", "signature": "def test_torrent_create_writes_outputs(tmp_path, capsys)"}]}, {"id": "cli/tests/test_crypto.py", "kind": "module", "label": "test_crypto.py", "language": "py", "sha256": "6141668569de533a", "symbol_count": 7, "symbols": [{"kind": "function", "line": 18, "name": "identity", "signature": "def identity()"}, {"kind": "function", "line": 22, "name": "test_roundtrip", "signature": "def test_roundtrip(identity)"}, {"kind": "function", "line": 28, "name": "test_multi_recipient", "signature": "def test_multi_recipient(identity)"}, {"kind": "function", "line": 36, "name": "test_wrong_identity_rejected", "signature": "def test_wrong_identity_rejected(identity)"}, {"kind": "function", "line": 42, "name": "test_tampered_payload_rejected", "signature": "def test_tampered_payload_rejected(identity)"}, {"kind": "function", "line": 51, "name": "test_tampered_recipient_list_rejected", "signature": "def test_tampered_recipient_list_rejected(identity)"}, {"kind": "function", "line": 58, "name": "test_requires_recipient", "signature": "def test_requires_recipient(identity)"}]}, {"id": "cli/tests/test_encryption_bdd.py", "kind": "module", "label": "test_encryption_bdd.py", "language": "py", "sha256": "d4bbff5b8104fc1b", "symbol_count": 8, "symbols": [{"kind": "function", "line": 19, "name": "test_recipient_decrypts", "signature": "def test_recipient_decrypts()"}, {"kind": "function", "line": 24, "name": "test_other_identity_cannot_decrypt", "signature": "def test_other_identity_cannot_decrypt()"}, {"kind": "function", "line": 29, "name": "ml_kem_identity", "signature": "def ml_kem_identity()"}, {"kind": "function", "line": 34, "name": "another_identity", "signature": "def another_identity()"}, {"kind": "function", "line": 39, "name": "encrypt_to_identity", "signature": "def encrypt_to_identity(identity)"}, {"kind": "function", "line": 44, "name": "encrypt_to_first", "signature": "def encrypt_to_first(identity, other)"}, {"kind": "function", "line": 49, "name": "decrypts", "signature": "def decrypts(identity, envelope)"}, {"kind": "function", "line": 54, "name": "cannot_decrypt", "signature": "def cannot_decrypt(other, envelope)"}]}, {"id": "cli/tests/test_events.py", "kind": "module", "label": "test_events.py", "language": "py", "sha256": "8abef24d0305ed13", "symbol_count": 9, "symbols": [{"kind": "function", "line": 15, "name": "topic", "signature": "def topic(raw)"}, {"kind": "function", "line": 19, "name": "address_topic", "signature": "def address_topic(address)"}, {"kind": "function", "line": 23, "name": "log", "signature": "def log(topics, data, block, index)"}, {"kind": "function", "line": 33, "name": "test_decode_published", "signature": "def test_decode_published()"}, {"kind": "function", "line": 57, "name": "test_decode_metadata_updated", "signature": "def test_decode_metadata_updated()"}, {"kind": "function", "line": 69, "name": "test_decode_withdrawn", "signature": "def test_decode_withdrawn()"}, {"kind": "function", "line": 78, "name": "test_decode_collection_created", "signature": "def test_decode_collection_created()"}, {"kind": "function", "line": 97, "name": "test_decode_member_changed", "signature": "def test_decode_member_changed()"}, {"kind": "function", "line": 115, "name": "test_unknown_topic_returns_none", "signature": "def test_unknown_topic_returns_none()"}]}, {"id": "cli/tests/test_index.py", "kind": "module", "label": "test_index.py", "language": "py", "sha256": "3e41f36544d2b4b8", "symbol_count": 7, "symbols": [{"kind": "function", "line": 9, "name": "base", "signature": "def base(kind, event)"}, {"kind": "function", "line": 15, "name": "events", "signature": "def events()"}, {"kind": "function", "line": 82, "name": "test_merge_dedupes_and_folds_updates", "signature": "def test_merge_dedupes_and_folds_updates()"}, {"kind": "function", "line": 95, "name": "test_restore_clears_withdrawn", "signature": "def test_restore_clears_withdrawn()"}, {"kind": "function", "line": 100, "name": "test_member_roles_and_export", "signature": "def test_member_roles_and_export()"}, {"kind": "function", "line": 110, "name": "test_reputation_counts", "signature": "def test_reputation_counts()"}, {"kind": "function", "line": 116, "name": "test_archive_flag", "signature": "def test_archive_flag()"}]}, {"id": "cli/tests/test_ipfs.py", "kind": "module", "label": "test_ipfs.py", "language": "py", "sha256": "36f53dbcd0e6793e", "symbol_count": 5, "symbols": [{"kind": "class", "line": 10, "name": "_Handler", "signature": "class _Handler(BaseHTTPRequestHandler)"}, {"kind": "function", "line": 27, "name": "ipfs_server", "signature": "def ipfs_server()"}, {"kind": "function", "line": 38, "name": "test_add_file_returns_cid", "signature": "def test_add_file_returns_cid(tmp_path, ipfs_server)"}, {"kind": "method", "line": 11, "name": "do_POST", "signature": "def do_POST(self)"}, {"kind": "method", "line": 22, "name": "log_message", "signature": "def log_message(self)"}]}, {"id": "cli/tests/test_keccak.py", "kind": "module", "label": "test_keccak.py", "language": "py", "sha256": "e955bc53194e47e0", "symbol_count": 3, "symbols": [{"kind": "function", "line": 13, "name": "test_known_vectors", "signature": "def test_known_vectors()"}, {"kind": "function", "line": 18, "name": "test_event_topic_matches_foundry", "signature": "def test_event_topic_matches_foundry()"}, {"kind": "function", "line": 23, "name": "test_always_32_bytes", "signature": "def test_always_32_bytes()"}]}, {"id": "cli/tests/test_laws.py", "kind": "module", "label": "test_laws.py", "language": "py", "sha256": "9b62ed9a1436e0b1", "symbol_count": 6, "symbols": [{"kind": "function", "line": 4, "name": "role_name", "signature": "def role_name(role)"}, {"kind": "function", "line": 14, "name": "clamp", "signature": "def clamp(value, low, high)"}, {"kind": "function", "line": 23, "name": "test_role_name_none", "signature": "def test_role_name_none()"}, {"kind": "function", "line": 28, "name": "test_role_name_owner", "signature": "def test_role_name_owner()"}, {"kind": "function", "line": 33, "name": "test_clamp_inside", "signature": "def test_clamp_inside()"}, {"kind": "function", "line": 38, "name": "test_clamp_below", "signature": "def test_clamp_below()"}]}, {"id": "cli/tests/test_magnet.py", "kind": "module", "label": "test_magnet.py", "language": "py", "sha256": "a6c0516dc9b6e066", "symbol_count": 6, "symbols": [{"kind": "function", "line": 10, "name": "test_parse_v2_magnet", "signature": "def test_parse_v2_magnet()"}, {"kind": "function", "line": 21, "name": "test_parse_v1_hex_magnet_left_pads", "signature": "def test_parse_v1_hex_magnet_left_pads()"}, {"kind": "function", "line": 27, "name": "test_parse_v1_base32_magnet", "signature": "def test_parse_v1_base32_magnet()"}, {"kind": "function", "line": 33, "name": "test_v2_wins_when_both_present", "signature": "def test_v2_wins_when_both_present()"}, {"kind": "function", "line": 40, "name": "test_multiple_trackers_and_webseeds", "signature": "def test_multiple_trackers_and_webseeds()"}, {"kind": "function", "line": 63, "name": "test_invalid_magnets", "signature": "def test_invalid_magnets(uri)"}]}, {"id": "cli/tests/test_publish_bdd.py", "kind": "module", "label": "test_publish_bdd.py", "language": "py", "sha256": "6e44d5f3c8874253", "symbol_count": 9, "symbols": [{"kind": "function", "line": 10, "name": "context", "signature": "def context()"}, {"kind": "function", "line": 18, "name": "test_publish_dry_run", "signature": "def test_publish_dry_run()"}, {"kind": "function", "line": 23, "name": "test_publish_invalid_magnet", "signature": "def test_publish_invalid_magnet()"}, {"kind": "function", "line": 28, "name": "run_publish_dry_run", "signature": "def run_publish_dry_run(context, capsys)"}, {"kind": "function", "line": 46, "name": "run_publish_invalid", "signature": "def run_publish_invalid(context, capsys)"}, {"kind": "function", "line": 56, "name": "exits_successfully", "signature": "def exits_successfully(context)"}, {"kind": "function", "line": 61, "name": "output_has_selector", "signature": "def output_has_selector(context)"}, {"kind": "function", "line": 66, "name": "exits_with_error", "signature": "def exits_with_error(context)"}, {"kind": "function", "line": 71, "name": "error_mentions_magnet", "signature": "def error_mentions_magnet(context)"}]}, {"id": "cli/tests/test_torrent.py", "kind": "module", "label": "test_torrent.py", "language": "py", "sha256": "d1b67829a0dd37ce", "symbol_count": 10, "symbols": [{"kind": "function", "line": 12, "name": "test_single_file_torrent", "signature": "def test_single_file_torrent(tmp_path)"}, {"kind": "function", "line": 32, "name": "encode_info", "signature": "def encode_info(info)"}, {"kind": "function", "line": 38, "name": "test_folder_torrent_sorts_and_spans_files", "signature": "def test_folder_torrent_sorts_and_spans_files(tmp_path)"}, {"kind": "function", "line": 53, "name": "test_magnet_roundtrips_through_registry_parser", "signature": "def test_magnet_roundtrips_through_registry_parser(tmp_path)"}, {"kind": "function", "line": 62, "name": "test_deterministic_for_same_content", "signature": "def test_deterministic_for_same_content(tmp_path)"}, {"kind": "function", "line": 71, "name": "test_private_flag", "signature": "def test_private_flag(tmp_path)"}, {"kind": "function", "line": 78, "name": "test_rejects_invalid_inputs", "signature": "def test_rejects_invalid_inputs(tmp_path)"}, {"kind": "function", "line": 92, "name": "test_symlinks_are_not_shared", "signature": "def test_symlinks_are_not_shared(tmp_path)"}, {"kind": "function", "line": 107, "name": "test_choose_piece_length_scales", "signature": "def test_choose_piece_length_scales()"}, {"kind": "function", "line": 115, "name": "test_build_magnet_validates_hash", "signature": "def test_build_magnet_validates_hash()"}]}, {"id": "contracts/lib/forge-std/scripts/vm.py", "kind": "module", "label": "vm.py", "language": "py", "sha256": "2f83d7c534df0339", "symbol_count": 75, "symbols": [{"kind": "function", "line": 31, "name": "main", "signature": "def main()"}, {"kind": "function", "line": 112, "name": "update_interface_ids", "signature": "def update_interface_ids(safe, unsafe)"}, {"kind": "class", "line": 128, "name": "CmpCheatcode", "signature": "class CmpCheatcode"}, {"kind": "function", "line": 144, "name": "cmp_cheatcode", "signature": "def cmp_cheatcode(a, b)"}, {"kind": "function", "line": 157, "name": "prefix_with_group_headers", "signature": "def prefix_with_group_headers(cheats)"}, {"kind": "function", "line": 172, "name": "group", "signature": "def group(s)"}, {"kind": "class", "line": 180, "name": "Visibility", "signature": "class Visibility(PyEnum)"}, {"kind": "class", "line": 190, "name": "Mutability", "signature": "class Mutability(PyEnum)"}, {"kind": "class", "line": 199, "name": "Function", "signature": "class Function"}, {"kind": "class", "line": 243, "name": "Cheatcode", "signature": "class Cheatcode"}, {"kind": "class", "line": 265, "name": "Error", "signature": "class Error"}, {"kind": "class", "line": 280, "name": "Event", "signature": "class Event"}, {"kind": "class", "line": 295, "name": "EnumVariant", "signature": "class EnumVariant"}, {"kind": "class", "line": 304, "name": "Enum", "signature": "class Enum"}, {"kind": "class", "line": 323, "name": "StructField", "signature": "class StructField"}, {"kind": "class", "line": 334, "name": "Struct", "signature": "class Struct"}, {"kind": "class", "line": 353, "name": "Cheatcodes", "signature": "class Cheatcodes"}, {"kind": "class", "line": 394, "name": "Item", "signature": "class Item(PyEnum)"}, {"kind": "class", "line": 402, "name": "ItemOrder", "signature": "class ItemOrder"}, {"kind": "class", "line": 427, "name": "CheatcodesPrinter", "signature": "class CheatcodesPrinter"}, {"kind": "function", "line": 97, "name": "memory_to_calldata", "signature": "def memory_to_calldata(m)"}, {"kind": "method", "line": 131, "name": "__init__", "signature": "def __init__(self, cheatcode)"}, {"kind": "method", "line": 134, "name": "__lt__", "signature": "def __lt__(self, other)"}, {"kind": "method", "line": 137, "name": "__eq__", "signature": "def __eq__(self, other)"}, {"kind": "method", "line": 140, "name": "__gt__", "signature": "def __gt__(self, other)"}, {"kind": "method", "line": 186, "name": "__str__", "signature": "def __str__(self)"}, {"kind": "method", "line": 195, "name": "__str__", "signature": "def __str__(self)"}, {"kind": "method", "line": 209, "name": "__init__", "signature": "def __init__(self, id, description, declaration, visibility, mutability, signature, selector, selector_bytes)"}, {"kind": "method", "line": 230, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 249, "name": "__init__", "signature": "def __init__(self, func, group, status, safety)"}, {"kind": "method", "line": 256, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 270, "name": "__init__", "signature": "def __init__(self, name, description, declaration)"}, {"kind": "method", "line": 276, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 285, "name": "__init__", "signature": "def __init__(self, name, description, declaration)"}, {"kind": "method", "line": 291, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 299, "name": "__init__", "signature": "def __init__(self, name, description)"}, {"kind": "method", "line": 309, "name": "__init__", "signature": "def __init__(self, name, description, variants)"}, {"kind": "method", "line": 315, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 328, "name": "__init__", "signature": "def __init__(self, name, ty, description)"}, {"kind": "method", "line": 339, "name": "__init__", "signature": "def __init__(self, name, description, fields)"}, {"kind": "method", "line": 345, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 360, "name": "__init__", "signature": "def __init__(self, errors, events, enums, structs, cheatcodes)"}, {"kind": "method", "line": 375, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 385, "name": "from_json", "signature": "def from_json(s)"}, {"kind": "method", "line": 389, "name": "from_json_file", "signature": "def from_json_file(file_path)"}, {"kind": "method", "line": 405, "name": "__init__", "signature": "def __init__(self, list)"}, {"kind": "method", "line": 411, "name": "get_list", "signature": "def get_list(self)"}, {"kind": "method", "line": 415, "name": "default", "signature": "def default()"}, {"kind": "method", "line": 443, "name": "__init__", "signature": "def __init__(self, buffer, prelude, spdx_identifier, solidity_requirement, block_doc_style, indent_level, indent_with, nl_str, items_order)"}, {"kind": "method", "line": 473, "name": "finish", "signature": "def finish(self)"}, {"kind": "method", "line": 478, "name": "p_contract", "signature": "def p_contract(self, contract, name, inherits)"}, {"kind": "method", "line": 497, "name": "_p_items", "signature": "def _p_items(self, contract)"}, {"kind": "method", "line": 512, "name": "p_prelude", "signature": "def p_prelude(self, contract)"}, {"kind": "method", "line": 525, "name": "p_errors", "signature": "def p_errors(self, errors)"}, {"kind": "method", "line": 529, "name": "p_error", "signature": "def p_error(self, error)"}, {"kind": "method", "line": 533, "name": "p_events", "signature": "def p_events(self, events)"}, {"kind": "method", "line": 537, "name": "p_event", "signature": "def p_event(self, event)"}, {"kind": "method", "line": 541, "name": "p_enums", "signature": "def p_enums(self, enums)"}, {"kind": "method", "line": 545, "name": "p_enum", "signature": "def p_enum(self, enum)"}, {"kind": "method", "line": 551, "name": "p_enum_variants", "signature": "def p_enum_variants(self, variants)"}, {"kind": "method", "line": 562, "name": "p_structs", "signature": "def p_structs(self, structs)"}, {"kind": "method", "line": 566, "name": "p_struct", "signature": "def p_struct(self, struct)"}, {"kind": "method", "line": 572, "name": "p_struct_fields", "signature": "def p_struct_fields(self, fields)"}, {"kind": "method", "line": 576, "name": "p_struct_field", "signature": "def p_struct_field(self, field)"}, {"kind": "method", "line": 580, "name": "p_functions", "signature": "def p_functions(self, cheatcodes)"}, {"kind": "method", "line": 584, "name": "p_function", "signature": "def p_function(self, func)"}, {"kind": "method", "line": 588, "name": "_p_comment", "signature": "def _p_comment(self, s, doc)"}, {"kind": "method", "line": 623, "name": "_with_indent", "signature": "def _with_indent(self, f)"}, {"kind": "method", "line": 628, "name": "_p_line", "signature": "def _p_line(self, f)"}, {"kind": "method", "line": 633, "name": "_p_indented", "signature": "def _p_indented(self, f)"}, {"kind": "method", "line": 637, "name": "_p_indent", "signature": "def _p_indent(self)"}, {"kind": "method", "line": 641, "name": "_p_nl", "signature": "def _p_nl(self)"}, {"kind": "method", "line": 644, "name": "_p_str", "signature": "def _p_str(self, txt)"}, {"kind": "method", "line": 647, "name": "_inc_indent", "signature": "def _inc_indent(self)"}, {"kind": "method", "line": 650, "name": "_dec_indent", "signature": "def _dec_indent(self)"}]}, {"id": "deploy/cloudflared_tunnel.sh", "kind": "module", "label": "cloudflared_tunnel.sh", "language": "sh", "sha256": "7900242b578e72bc", "symbol_count": 0, "symbols": []}, {"id": "deploy/ipfs_mirror.sh", "kind": "module", "label": "ipfs_mirror.sh", "language": "sh", "sha256": "f29b4d78ca6cb4fd", "symbol_count": 0, "symbols": []}, {"id": "gateway/src/abi.ts", "kind": "module", "label": "abi.ts", "language": "ts", "sha256": "d9fd15b51f90d08f", "symbol_count": 0, "symbols": []}, {"id": "gateway/src/chain.ts", "kind": "module", "label": "chain.ts", "language": "ts", "sha256": "2deb5aae5a4af172", "symbol_count": 2, "symbols": [{"kind": "function", "line": 15, "name": "publicClient"}, {"kind": "function", "line": 19, "name": "cacheTtl"}]}, {"id": "gateway/src/ens.ts", "kind": "module", "label": "ens.ts", "language": "ts", "sha256": "7305b2cca242c437", "symbol_count": 2, "symbols": [{"kind": "function", "line": 8, "name": "normalizeEnsName"}, {"kind": "function", "line": 17, "name": "resolveGatewayUrl"}]}, {"id": "gateway/src/entries.ts", "kind": "module", "label": "entries.ts", "language": "ts", "sha256": "ee869bf2d47ecc19", "symbol_count": 3, "symbols": [{"kind": "function", "line": 17, "name": "normalizeLimit"}, {"kind": "function", "line": 23, "name": "filterEntries"}, {"kind": "function", "line": 33, "name": "fetchEntries"}]}, {"id": "gateway/src/index.ts", "kind": "module", "label": "index.ts", "language": "ts", "sha256": "197f193f4b5522e7", "symbol_count": 0, "symbols": []}, {"id": "gateway/src/tracker-protocol.ts", "kind": "module", "label": "tracker-protocol.ts", "language": "ts", "sha256": "89898a64185cdc5c", "symbol_count": 4, "symbols": [{"kind": "function", "line": 30, "name": "text"}, {"kind": "function", "line": 34, "name": "signal"}, {"kind": "function", "line": 49, "name": "parseTrackerMessage"}, {"kind": "function", "line": 88, "name": "chooseTargets"}]}, {"id": "gateway/src/tracker.ts", "kind": "module", "label": "tracker.ts", "language": "ts", "sha256": "882d4ba0432677fa", "symbol_count": 9, "symbols": [{"kind": "class", "line": 11, "name": "TrackerRoom"}, {"kind": "method", "line": 12, "name": "constructor"}, {"kind": "method", "line": 17, "name": "fetch"}, {"kind": "method", "line": 30, "name": "webSocketMessage"}, {"kind": "method", "line": 85, "name": "webSocketClose"}, {"kind": "method", "line": 91, "name": "peerIdOf"}, {"kind": "method", "line": 95, "name": "infoHashOf"}, {"kind": "method", "line": 99, "name": "attachmentOf"}, {"kind": "method", "line": 103, "name": "send"}]}, {"id": "gateway/src/ui.ts", "kind": "module", "label": "ui.ts", "language": "ts", "sha256": "fc1b4c25c87fd557", "symbol_count": 3, "symbols": [{"kind": "function", "line": 104, "name": "cell"}, {"kind": "function", "line": 111, "name": "short"}, {"kind": "function", "line": 117, "name": "load"}]}, {"id": "gateway/test/ens.test.ts", "kind": "module", "label": "ens.test.ts", "language": "ts", "sha256": "1882d946d430f3a4", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/entries.test.ts", "kind": "module", "label": "entries.test.ts", "language": "ts", "sha256": "0743cf23b0b9ff68", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/tracker-protocol.test.ts", "kind": "module", "label": "tracker-protocol.test.ts", "language": "ts", "sha256": "a3afbc1fb32c4a2c", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/tracker.test.ts", "kind": "module", "label": "tracker.test.ts", "language": "ts", "sha256": "1164dc9bdd5af254", "symbol_count": 7, "symbols": [{"kind": "function", "line": 25, "name": "makeRoom"}, {"kind": "function", "line": 33, "name": "announce"}, {"kind": "function", "line": 48, "name": "asSocket"}, {"kind": "class", "line": 5, "name": "FakeSocket"}, {"kind": "method", "line": 9, "name": "send"}, {"kind": "method", "line": 13, "name": "serializeAttachment"}, {"kind": "method", "line": 17, "name": "deserializeAttachment"}]}, {"id": "gateway/test/ui.test.ts", "kind": "module", "label": "ui.test.ts", "language": "ts", "sha256": "38e6c234ea59dbe0", "symbol_count": 0, "symbols": []}, {"id": "indexer/src/events.ts", "kind": "module", "label": "events.ts", "language": "ts", "sha256": "eb759964ae301a10", "symbol_count": 8, "symbols": [{"kind": "function", "line": 49, "name": "base"}, {"kind": "function", "line": 58, "name": "decodeRegistryLog"}, {"kind": "function", "line": 110, "name": "decodeCollectionsLog"}, {"kind": "function", "line": 329, "name": "bucket"}, {"kind": "class", "line": 213, "name": "IndexBuilder"}, {"kind": "method", "line": 220, "name": "fromDocument"}, {"kind": "method", "line": 233, "name": "apply"}, {"kind": "method", "line": 325, "name": "toDocument"}]}, {"id": "indexer/src/scan.ts", "kind": "module", "label": "scan.ts", "language": "ts", "sha256": "84dccf2816384693", "symbol_count": 3, "symbols": [{"kind": "function", "line": 26, "name": "viemScanClient"}, {"kind": "function", "line": 42, "name": "scanOnce"}, {"kind": "function", "line": 55, "name": "previous"}]}, {"id": "indexer/src/worker.ts", "kind": "module", "label": "worker.ts", "language": "ts", "sha256": "7367bb3f32ab7696", "symbol_count": 2, "symbols": [{"kind": "method", "line": 6, "name": "scheduled"}, {"kind": "method", "line": 20, "name": "fetch"}]}, {"id": "indexer/test/events.test.ts", "kind": "module", "label": "events.test.ts", "language": "ts", "sha256": "6e368d1b4518fd7b", "symbol_count": 7, "symbols": [{"kind": "function", "line": 15, "name": "log"}, {"kind": "function", "line": 105, "name": "populated"}, {"kind": "function", "line": 10, "name": "INFOHASH"}, {"kind": "function", "line": 11, "name": "COLLECTION"}, {"kind": "function", "line": 12, "name": "ALICE"}, {"kind": "function", "line": 13, "name": "BOB"}, {"kind": "function", "line": 98, "name": "event"}]}, {"id": "indexer/test/scan.test.ts", "kind": "module", "label": "scan.test.ts", "language": "ts", "sha256": "34586a658d533056", "symbol_count": 10, "symbols": [{"kind": "function", "line": 22, "name": "publishedLog"}, {"kind": "function", "line": 52, "name": "fakeClient"}, {"kind": "function", "line": 71, "name": "env"}, {"kind": "function", "line": 5, "name": "REGISTRY"}, {"kind": "function", "line": 6, "name": "COLLECTIONS"}, {"kind": "function", "line": 95, "name": "document"}, {"kind": "function", "line": 120, "name": "document"}, {"kind": "class", "line": 8, "name": "FakeKV"}, {"kind": "method", "line": 11, "name": "get"}, {"kind": "method", "line": 17, "name": "put"}]}, {"id": "indexer/test/worker.test.ts", "kind": "module", "label": "worker.test.ts", "language": "ts", "sha256": "b2283bca318925ba", "symbol_count": 4, "symbols": [{"kind": "function", "line": 16, "name": "makeEnv"}, {"kind": "class", "line": 4, "name": "FakeKV"}, {"kind": "method", "line": 7, "name": "get"}, {"kind": "method", "line": 11, "name": "put"}]}, {"id": "scripts/check_no_rce.py", "kind": "module", "label": "check_no_rce.py", "language": "py", "sha256": "3b0b8af3394476cc", "symbol_count": 1, "symbols": [{"kind": "function", "line": 27, "name": "main", "signature": "def main()"}]}, {"id": "scripts/demo_f0.sh", "kind": "module", "label": "demo_f0.sh", "language": "sh", "sha256": "2d00ae08de1a64b8", "symbol_count": 2, "symbols": [{"kind": "function", "line": 13, "name": "cleanup"}, {"kind": "function", "line": 27, "name": "deploy"}]}, {"id": "scripts/e2e_browser.sh", "kind": "module", "label": "e2e_browser.sh", "language": "sh", "sha256": "aebb299ce66c3ff3", "symbol_count": 3, "symbols": [{"kind": "function", "line": 16, "name": "cleanup"}, {"kind": "function", "line": 21, "name": "wait_rpc"}, {"kind": "function", "line": 30, "name": "deploy"}]}, {"id": "scripts/e2e_local.sh", "kind": "module", "label": "e2e_local.sh", "language": "sh", "sha256": "f9530d0980cba804", "symbol_count": 3, "symbols": [{"kind": "function", "line": 15, "name": "cleanup"}, {"kind": "function", "line": 20, "name": "wait_for_rpc"}, {"kind": "function", "line": 29, "name": "deploy"}]}, {"id": "scripts/interop_crypto.sh", "kind": "module", "label": "interop_crypto.sh", "language": "sh", "sha256": "8c3a228062a4c7f0", "symbol_count": 0, "symbols": []}, {"id": "scripts/interop_torrent.sh", "kind": "module", "label": "interop_torrent.sh", "language": "sh", "sha256": "0bbab822b1659387", "symbol_count": 0, "symbols": []}, {"id": "scripts/mutants.py", "kind": "module", "label": "mutants.py", "language": "py", "sha256": "daa1e3fa4b8778c7", "symbol_count": 6, "symbols": [{"kind": "function", "line": 36, "name": "mutate", "signature": "def mutate(source)"}, {"kind": "function", "line": 48, "name": "run_python", "signature": "def run_python(project, test_file)"}, {"kind": "function", "line": 66, "name": "run_forge", "signature": "def run_forge(project)"}, {"kind": "function", "line": 80, "name": "python_mutants", "signature": "def python_mutants()"}, {"kind": "function", "line": 111, "name": "solidity_mutants", "signature": "def solidity_mutants()"}, {"kind": "function", "line": 144, "name": "main", "signature": "def main()"}]}, {"id": "scripts/sandbox.sh", "kind": "module", "label": "sandbox.sh", "language": "sh", "sha256": "f6c94e6bbf1470cd", "symbol_count": 0, "symbols": []}, {"id": "web/e2e/transfer.spec.ts", "kind": "module", "label": "transfer.spec.ts", "language": "ts", "sha256": "8c407bd384400557", "symbol_count": 1, "symbols": [{"kind": "function", "line": 10, "name": "sha256"}]}, {"id": "web/playwright.config.ts", "kind": "module", "label": "playwright.config.ts", "language": "ts", "sha256": "9bb4755f5db716ec", "symbol_count": 0, "symbols": []}, {"id": "web/src/App.tsx", "kind": "module", "label": "App.tsx", "language": "tsx", "sha256": "9ddd4092a317c05f", "symbol_count": 2, "symbols": [{"kind": "function", "line": 13, "name": "App"}, {"kind": "function", "line": 18, "name": "openDownload"}]}, {"id": "web/src/components/CollectionsPanel.tsx", "kind": "module", "label": "CollectionsPanel.tsx", "language": "tsx", "sha256": "fa07d161af327a64", "symbol_count": 5, "symbols": [{"kind": "function", "line": 9, "name": "CollectionsPanel"}, {"kind": "function", "line": 48, "name": "run"}, {"kind": "function", "line": 62, "name": "create"}, {"kind": "function", "line": 72, "name": "grant"}, {"kind": "function", "line": 82, "name": "archive"}]}, {"id": "web/src/components/DownloadPanel.tsx", "kind": "module", "label": "DownloadPanel.tsx", "language": "tsx", "sha256": "4b50589f0366d558", "symbol_count": 4, "symbols": [{"kind": "function", "line": 8, "name": "DownloadPanel"}, {"kind": "function", "line": 25, "name": "start"}, {"kind": "function", "line": 34, "name": "save"}, {"kind": "function", "line": 43, "name": "decryptFile"}]}, {"id": "web/src/components/IdentityPanel.tsx", "kind": "module", "label": "IdentityPanel.tsx", "language": "tsx", "sha256": "fad1cc2e9eee090e", "symbol_count": 5, "symbols": [{"kind": "function", "line": 6, "name": "IdentityPanel"}, {"kind": "function", "line": 10, "name": "create"}, {"kind": "function", "line": 17, "name": "remove"}, {"kind": "function", "line": 22, "name": "exportIdentity"}, {"kind": "function", "line": 30, "name": "importIdentity"}]}, {"id": "web/src/components/IndexBrowser.tsx", "kind": "module", "label": "IndexBrowser.tsx", "language": "tsx", "sha256": "c0ca76becf00ac63", "symbol_count": 1, "symbols": [{"kind": "function", "line": 6, "name": "IndexBrowser"}]}, {"id": "web/src/components/SeedPanel.tsx", "kind": "module", "label": "SeedPanel.tsx", "language": "tsx", "sha256": "03464e8e29300b49", "symbol_count": 3, "symbols": [{"kind": "function", "line": 11, "name": "SeedPanel"}, {"kind": "function", "line": 21, "name": "start"}, {"kind": "function", "line": 49, "name": "publish"}]}, {"id": "web/src/components/WalletBar.tsx", "kind": "module", "label": "WalletBar.tsx", "language": "tsx", "sha256": "c1ddd90977b771e4", "symbol_count": 1, "symbols": [{"kind": "function", "line": 5, "name": "WalletBar"}]}, {"id": "web/src/lib/config.ts", "kind": "module", "label": "config.ts", "language": "ts", "sha256": "f16264884c3c8228", "symbol_count": 5, "symbols": [{"kind": "function", "line": 13, "name": "defaultGateway"}, {"kind": "function", "line": 19, "name": "GATEWAY_URL"}, {"kind": "function", "line": 23, "name": "REGISTRY_ADDRESS"}, {"kind": "function", "line": 26, "name": "COLLECTIONS_ADDRESS"}, {"kind": "function", "line": 32, "name": "ZERO_COLLECTION"}]}, {"id": "web/src/lib/contracts.ts", "kind": "module", "label": "contracts.ts", "language": "ts", "sha256": "f23cdba0dc80875b", "symbol_count": 0, "symbols": []}, {"id": "web/src/lib/crypto.ts", "kind": "module", "label": "crypto.ts", "language": "ts", "sha256": "04458f69f1efb46a", "symbol_count": 13, "symbols": [{"kind": "function", "line": 28, "name": "toBase64"}, {"kind": "function", "line": 34, "name": "fromBase64"}, {"kind": "function", "line": 41, "name": "generateIdentity"}, {"kind": "function", "line": 51, "name": "toBytes"}, {"kind": "function", "line": 57, "name": "publicKeyOf"}, {"kind": "function", "line": 61, "name": "secretKeyOf"}, {"kind": "function", "line": 65, "name": "parsePublicKeys"}, {"kind": "function", "line": 77, "name": "deriveKey"}, {"kind": "function", "line": 95, "name": "aesEncrypt"}, {"kind": "function", "line": 110, "name": "aesDecrypt"}, {"kind": "function", "line": 125, "name": "aad"}, {"kind": "function", "line": 133, "name": "encrypt"}, {"kind": "function", "line": 170, "name": "decrypt"}]}, {"id": "web/src/lib/files.ts", "kind": "module", "label": "files.ts", "language": "ts", "sha256": "2267e098ad266310", "symbol_count": 2, "symbols": [{"kind": "function", "line": 1, "name": "safeFileName"}, {"kind": "function", "line": 8, "name": "downloadBlob"}]}, {"id": "web/src/lib/gateway.ts", "kind": "module", "label": "gateway.ts", "language": "ts", "sha256": "d63f7553d3a5a3ce", "symbol_count": 4, "symbols": [{"kind": "function", "line": 27, "name": "getJson"}, {"kind": "function", "line": 33, "name": "getEntries"}, {"kind": "function", "line": 39, "name": "getCollections"}, {"kind": "function", "line": 44, "name": "getMembers"}]}, {"id": "web/src/lib/magnet.ts", "kind": "module", "label": "magnet.ts", "language": "ts", "sha256": "a7e55dea79a56919", "symbol_count": 4, "symbols": [{"kind": "function", "line": 1, "name": "registryInfohash"}, {"kind": "function", "line": 8, "name": "magnetFromInfohash"}, {"kind": "function", "line": 25, "name": "infohashFromMagnet"}, {"kind": "function", "line": 43, "name": "trackerUrlFor"}]}, {"id": "web/src/lib/storage.ts", "kind": "module", "label": "storage.ts", "language": "ts", "sha256": "5306fc9c9addf5d9", "symbol_count": 3, "symbols": [{"kind": "function", "line": 5, "name": "loadIdentity"}, {"kind": "function", "line": 15, "name": "saveIdentity"}, {"kind": "function", "line": 19, "name": "clearIdentity"}]}, {"id": "web/src/lib/torrent.ts", "kind": "module", "label": "torrent.ts", "language": "ts", "sha256": "c637c2f76c6cc17b", "symbol_count": 5, "symbols": [{"kind": "function", "line": 7, "name": "torrentClient"}, {"kind": "function", "line": 20, "name": "seedFile"}, {"kind": "function", "line": 38, "name": "snapshot"}, {"kind": "function", "line": 49, "name": "addMagnet"}, {"kind": "function", "line": 53, "name": "saveTorrentFile"}]}, {"id": "web/src/lib/useWallet.ts", "kind": "module", "label": "useWallet.ts", "language": "ts", "sha256": "d7ee2aa38b28b3ee", "symbol_count": 1, "symbols": [{"kind": "function", "line": 12, "name": "useWallet"}]}, {"id": "web/src/lib/wallet.ts", "kind": "module", "label": "wallet.ts", "language": "ts", "sha256": "a8c48c395ab404fd", "symbol_count": 6, "symbols": [{"kind": "function", "line": 12, "name": "injectedProvider"}, {"kind": "function", "line": 18, "name": "connectWallet"}, {"kind": "function", "line": 25, "name": "sendTransaction"}, {"kind": "function", "line": 30, "name": "switchChain"}, {"kind": "function", "line": 13, "name": "provider"}, {"kind": "function", "line": 20, "name": "accounts"}]}, {"id": "web/src/main.tsx", "kind": "module", "label": "main.tsx", "language": "tsx", "sha256": "e6d981f361c60a02", "symbol_count": 0, "symbols": []}, {"id": "web/test/crypto.test.ts", "kind": "module", "label": "crypto.test.ts", "language": "ts", "sha256": "98f1b315fc4f4d9f", "symbol_count": 0, "symbols": []}, {"id": "web/test/files.test.ts", "kind": "module", "label": "files.test.ts", "language": "ts", "sha256": "85447f9817b14273", "symbol_count": 0, "symbols": []}, {"id": "web/test/gateway.test.ts", "kind": "module", "label": "gateway.test.ts", "language": "ts", "sha256": "2bde5a4d34ff1f36", "symbol_count": 0, "symbols": []}, {"id": "web/test/interop.test.ts", "kind": "module", "label": "interop.test.ts", "language": "ts", "sha256": "97a0a42b51ed2a6f", "symbol_count": 0, "symbols": []}, {"id": "web/test/magnet.test.ts", "kind": "module", "label": "magnet.test.ts", "language": "ts", "sha256": "36cb97771b47e4b9", "symbol_count": 1, "symbols": [{"kind": "function", "line": 12, "name": "xtOf"}]}, {"id": "web/vite.config.ts", "kind": "module", "label": "vite.config.ts", "language": "ts", "sha256": "e241b9beb7c97ff7", "symbol_count": 0, "symbols": []}], "type": "CodePropertyGraph", "version": "1.0"}
```

---

## Architecture Reference

### PY (31 files)

#### `__init__.py`
**Path:** `cli/src/anna_cli/__init__.py`

*No symbols extracted*

#### `abi.py`
**Path:** `cli/src/anna_cli/abi.py`

**Functions:**
- `word` (line 8) `def word(value)`
- `as_word` (line 12) `def as_word(value)`
- `encode_string` (line 27) `def encode_string(value)`
- `encode_abi` (line 33) `def encode_abi(types, values)`
- `encode_call` (line 53) `def encode_call(signature)`
- `read_word` (line 61) `def read_word(data, index)`
- `decode_string` (line 65) `def decode_string(data, offset)`
- `decode_address` (line 70) `def decode_address(topic)`

#### `bencode.py`
**Path:** `cli/src/anna_cli/bencode.py`

**Classes:**
- `BencodeError` (line 4) `class BencodeError(ValueError)`

**Functions:**
- `encode` (line 8) `def encode(value)`
- `decode` (line 30) `def decode(data)`
- `_decode` (line 37) `def _decode(data, offset)`

#### `chain.py`
**Path:** `cli/src/anna_cli/chain.py`

**Classes:**
- `ChainError` (line 12) `class ChainError(RuntimeError)`

**Functions:**
- `load_key` (line 16) `def load_key(env)`
- `address_of` (line 23) `def address_of(private_key)`
- `wait_receipt` (line 29) `def wait_receipt(rpc, tx_hash, timeout)`
- `_send` (line 41) `def _send(rpc, private_key, to, data, value, confirm)`
- `send_call` (line 74) `def send_call(rpc, private_key, to, signature)`
- `send_value` (line 86) `def send_value(rpc, private_key, to, amount_wei, confirm)`
- `call_uint` (line 90) `def call_uint(rpc, to, signature)`

#### `crypto.py`
**Path:** `cli/src/anna_cli/crypto.py`

**Classes:**
- `CryptoUnavailable` (line 12) `class CryptoUnavailable(RuntimeError)`

**Functions:**
- `_require` (line 16) `def _require()`
- `b64e` (line 27) `def b64e(raw)`
- `b64d` (line 31) `def b64d(text)`
- `generate_identity` (line 35) `def generate_identity()`
- `public_key_of` (line 46) `def public_key_of(identity)`
- `secret_key_of` (line 50) `def secret_key_of(identity)`
- `_derive` (line 54) `def _derive(shared_secret, kem_ciphertext)`
- `_aad` (line 61) `def _aad(alg, recipients)`
- `encrypt` (line 67) `def encrypt(plaintext, public_keys)`
- `decrypt` (line 89) `def decrypt(envelope, secret_key)`

#### `events.py`
**Path:** `cli/src/anna_cli/events.py`

**Functions:**
- `_topics` (line 27) `def _topics(log)`
- `_data` (line 31) `def _data(log)`
- `_hex` (line 36) `def _hex(raw)`
- `_int` (line 40) `def _int(value)`
- `_base` (line 48) `def _base(log, kind, name)`
- `decode_registry_log` (line 58) `def decode_registry_log(log)`
- `decode_collections_log` (line 92) `def decode_collections_log(log)`
- `decode_log` (line 128) `def decode_log(log)`

#### `index.py`
**Path:** `cli/src/anna_cli/index.py`

**Classes:**
- `Index` (line 10) `class Index`

**Functions:**
- `apply_event` (line 22) `def apply_event(index, event)`
- `merge_events` (line 101) `def merge_events(events)`
- `reputation` (line 109) `def reputation(index)`
- `to_json` (line 125) `def to_json(index)`
- `bucket` (line 112) `def bucket(address)`

#### `ipfs.py`
**Path:** `cli/src/anna_cli/ipfs.py`

**Classes:**
- `IpfsError` (line 9) `class IpfsError(RuntimeError)`

**Functions:**
- `add_file` (line 13) `def add_file(api, path, timeout, pin)`

#### `keccak.py`
**Path:** `cli/src/anna_cli/keccak.py`

**Functions:**
- `_rotl` (line 41) `def _rotl(value, shift)`
- `_permute` (line 47) `def _permute(state)`
- `keccak256` (line 67) `def keccak256(data)`

#### `magnet.py`
**Path:** `cli/src/anna_cli/magnet.py`

**Classes:**
- `MagnetError` (line 8) `class MagnetError(ValueError)`
- `Magnet` (line 13) `class Magnet`

**Functions:**
- `_parse_xt` (line 26) `def _parse_xt(value)`
- `parse_magnet` (line 53) `def parse_magnet(uri)`

**Methods:**
- `infohash_hex` (line 22) `def infohash_hex(self)`

#### `main.py`
**Path:** `cli/src/anna_cli/main.py`

**Functions:**
- `_write_secret` (line 47) `def _write_secret(path, text)`
- `_require_address` (line 52) `def _require_address(value, env_name, label)`
- `cmd_magnet` (line 59) `def cmd_magnet(args)`
- `cmd_publish` (line 80) `def cmd_publish(args)`
- `cmd_index` (line 155) `def cmd_index(args)`
- `cmd_keys_generate` (line 188) `def cmd_keys_generate(args)`
- `cmd_encrypt` (line 198) `def cmd_encrypt(args)`
- `cmd_decrypt` (line 209) `def cmd_decrypt(args)`
- `cmd_ipfs_add` (line 217) `def cmd_ipfs_add(args)`
- `cmd_torrent_create` (line 222) `def cmd_torrent_create(args)`
- `cmd_seed` (line 255) `def cmd_seed(args)`
- `cmd_collections_create` (line 267) `def cmd_collections_create(args)`
- `cmd_collections_grant` (line 281) `def cmd_collections_grant(args)`
- `cmd_collections_archive` (line 292) `def cmd_collections_archive(args)`
- `cmd_moderate_withdraw` (line 300) `def cmd_moderate_withdraw(args)`
- `cmd_moderate_restore` (line 308) `def cmd_moderate_restore(args)`
- `build_parser` (line 316) `def build_parser()`
- `main` (line 441) `def main(argv)`

#### `pure.py`
**Path:** `cli/src/anna_cli/pure.py`

**Functions:**
- `role_name` (line 1) `def role_name(role)`
- `clamp` (line 11) `def clamp(value, low, high)`

#### `rpc.py`
**Path:** `cli/src/anna_cli/rpc.py`

**Classes:**
- `RpcError` (line 9) `class RpcError(RuntimeError)`
- `Rpc` (line 13) `class Rpc`

**Methods:**
- `__init__` (line 14) `def __init__(self, url, timeout)`
- `call` (line 19) `def call(self, method, params)`
- `block_number` (line 36) `def block_number(self)`
- `chain_id` (line 39) `def chain_id(self)`
- `get_logs` (line 42) `def get_logs(self, address, topics, from_block, to_block)`
- `get_code` (line 55) `def get_code(self, address)`

#### `seed.py`
**Path:** `cli/src/anna_cli/seed.py`

**Classes:**
- `SeedUnavailable` (line 7) `class SeedUnavailable(RuntimeError)`

**Functions:**
- `_libtorrent` (line 11) `def _libtorrent()`
- `create_torrent` (line 19) `def create_torrent(path, trackers, webseeds)`
- `seed_forever` (line 41) `def seed_forever(torrent_bytes, save_path)`

#### `torrent.py`
**Path:** `cli/src/anna_cli/torrent.py`

**Classes:**
- `TorrentError` (line 15) `class TorrentError(ValueError)`
- `TorrentFile` (line 20) `class TorrentFile`
- `CreatedTorrent` (line 26) `class CreatedTorrent`

**Functions:**
- `build_magnet` (line 36) `def build_magnet(info_hash, name, trackers)`
- `choose_piece_length` (line 47) `def choose_piece_length(total)`
- `collect_files` (line 56) `def collect_files(root)`
- `_hash_pieces` (line 80) `def _hash_pieces(root, files, piece_length)`
- `create_torrent` (line 102) `def create_torrent(path)`

#### `test_abi.py`
**Path:** `cli/tests/test_abi.py`

**Functions:**
- `test_publish_selector_matches_foundry` (line 11) `def test_publish_selector_matches_foundry()`
- `test_create_collection_selector_matches_foundry` (line 22) `def test_create_collection_selector_matches_foundry()`
- `test_set_role_selector_matches_foundry` (line 26) `def test_set_role_selector_matches_foundry()`
- `test_string_roundtrip` (line 32) `def test_string_roundtrip()`
- `test_encode_abi_mixed_head_and_tail` (line 37) `def test_encode_abi_mixed_head_and_tail()`
- `test_encode_abi_two_strings` (line 44) `def test_encode_abi_two_strings()`
- `test_decode_address_from_topic` (line 51) `def test_decode_address_from_topic()`
- `test_address_masks_to_160_bits` (line 56) `def test_address_masks_to_160_bits()`

#### `test_bencode.py`
**Path:** `cli/tests/test_bencode.py`

**Functions:**
- `test_known_vectors` (line 6) `def test_known_vectors()`
- `test_roundtrip` (line 15) `def test_roundtrip()`
- `test_rejects_unsupported_types` (line 21) `def test_rejects_unsupported_types()`
- `test_decode_reports_truncated_input` (line 27) `def test_decode_reports_truncated_input()`
- `test_decode_rejects_malformed_input` (line 32) `def test_decode_rejects_malformed_input()`

#### `test_cli.py`
**Path:** `cli/tests/test_cli.py`

**Functions:**
- `test_magnet_command` (line 8) `def test_magnet_command(capsys)`
- `test_magnet_json` (line 14) `def test_magnet_json(capsys)`
- `test_invalid_magnet_returns_error` (line 21) `def test_invalid_magnet_returns_error(capsys)`
- `test_publish_dry_run_prints_calldata` (line 26) `def test_publish_dry_run_prints_calldata(capsys)`
- `test_index_without_addresses_fails` (line 44) `def test_index_without_addresses_fails(capsys)`
- `test_keys_encrypt_decrypt_roundtrip` (line 49) `def test_keys_encrypt_decrypt_roundtrip(tmp_path)`
- `test_keys_generate_refuses_overwrite` (line 67) `def test_keys_generate_refuses_overwrite(tmp_path)`
- `test_torrent_create_writes_outputs` (line 73) `def test_torrent_create_writes_outputs(tmp_path, capsys)`

#### `test_crypto.py`
**Path:** `cli/tests/test_crypto.py`

**Functions:**
- `identity` (line 18) `def identity()`
- `test_roundtrip` (line 22) `def test_roundtrip(identity)`
- `test_multi_recipient` (line 28) `def test_multi_recipient(identity)`
- `test_wrong_identity_rejected` (line 36) `def test_wrong_identity_rejected(identity)`
- `test_tampered_payload_rejected` (line 42) `def test_tampered_payload_rejected(identity)`
- `test_tampered_recipient_list_rejected` (line 51) `def test_tampered_recipient_list_rejected(identity)`
- `test_requires_recipient` (line 58) `def test_requires_recipient(identity)`

#### `test_encryption_bdd.py`
**Path:** `cli/tests/test_encryption_bdd.py`

**Functions:**
- `test_recipient_decrypts` (line 19) `def test_recipient_decrypts()`
- `test_other_identity_cannot_decrypt` (line 24) `def test_other_identity_cannot_decrypt()`
- `ml_kem_identity` (line 29) `def ml_kem_identity()`
- `another_identity` (line 34) `def another_identity()`
- `encrypt_to_identity` (line 39) `def encrypt_to_identity(identity)`
- `encrypt_to_first` (line 44) `def encrypt_to_first(identity, other)`
- `decrypts` (line 49) `def decrypts(identity, envelope)`
- `cannot_decrypt` (line 54) `def cannot_decrypt(other, envelope)`

#### `test_events.py`
**Path:** `cli/tests/test_events.py`

**Functions:**
- `topic` (line 15) `def topic(raw)`
- `address_topic` (line 19) `def address_topic(address)`
- `log` (line 23) `def log(topics, data, block, index)`
- `test_decode_published` (line 33) `def test_decode_published()`
- `test_decode_metadata_updated` (line 57) `def test_decode_metadata_updated()`
- `test_decode_withdrawn` (line 69) `def test_decode_withdrawn()`
- `test_decode_collection_created` (line 78) `def test_decode_collection_created()`
- `test_decode_member_changed` (line 97) `def test_decode_member_changed()`
- `test_unknown_topic_returns_none` (line 115) `def test_unknown_topic_returns_none()`

#### `test_index.py`
**Path:** `cli/tests/test_index.py`

**Functions:**
- `base` (line 9) `def base(kind, event)`
- `events` (line 15) `def events()`
- `test_merge_dedupes_and_folds_updates` (line 82) `def test_merge_dedupes_and_folds_updates()`
- `test_restore_clears_withdrawn` (line 95) `def test_restore_clears_withdrawn()`
- `test_member_roles_and_export` (line 100) `def test_member_roles_and_export()`
- `test_reputation_counts` (line 110) `def test_reputation_counts()`
- `test_archive_flag` (line 116) `def test_archive_flag()`

#### `test_ipfs.py`
**Path:** `cli/tests/test_ipfs.py`

**Classes:**
- `_Handler` (line 10) `class _Handler(BaseHTTPRequestHandler)`

**Functions:**
- `ipfs_server` (line 27) `def ipfs_server()`
- `test_add_file_returns_cid` (line 38) `def test_add_file_returns_cid(tmp_path, ipfs_server)`

**Methods:**
- `do_POST` (line 11) `def do_POST(self)`
- `log_message` (line 22) `def log_message(self)`

#### `test_keccak.py`
**Path:** `cli/tests/test_keccak.py`

**Functions:**
- `test_known_vectors` (line 13) `def test_known_vectors()`
- `test_event_topic_matches_foundry` (line 18) `def test_event_topic_matches_foundry()`
- `test_always_32_bytes` (line 23) `def test_always_32_bytes()`

#### `test_laws.py`
**Path:** `cli/tests/test_laws.py`

**Functions:**
- `role_name` (line 4) `def role_name(role)`
- `clamp` (line 14) `def clamp(value, low, high)`
- `test_role_name_none` (line 23) `def test_role_name_none()`
- `test_role_name_owner` (line 28) `def test_role_name_owner()`
- `test_clamp_inside` (line 33) `def test_clamp_inside()`
- `test_clamp_below` (line 38) `def test_clamp_below()`

#### `test_magnet.py`
**Path:** `cli/tests/test_magnet.py`

**Functions:**
- `test_parse_v2_magnet` (line 10) `def test_parse_v2_magnet()`
- `test_parse_v1_hex_magnet_left_pads` (line 21) `def test_parse_v1_hex_magnet_left_pads()`
- `test_parse_v1_base32_magnet` (line 27) `def test_parse_v1_base32_magnet()`
- `test_v2_wins_when_both_present` (line 33) `def test_v2_wins_when_both_present()`
- `test_multiple_trackers_and_webseeds` (line 40) `def test_multiple_trackers_and_webseeds()`
- `test_invalid_magnets` (line 63) `def test_invalid_magnets(uri)`

#### `test_publish_bdd.py`
**Path:** `cli/tests/test_publish_bdd.py`

**Functions:**
- `context` (line 10) `def context()`
- `test_publish_dry_run` (line 18) `def test_publish_dry_run()`
- `test_publish_invalid_magnet` (line 23) `def test_publish_invalid_magnet()`
- `run_publish_dry_run` (line 28) `def run_publish_dry_run(context, capsys)`
- `run_publish_invalid` (line 46) `def run_publish_invalid(context, capsys)`
- `exits_successfully` (line 56) `def exits_successfully(context)`
- `output_has_selector` (line 61) `def output_has_selector(context)`
- `exits_with_error` (line 66) `def exits_with_error(context)`
- `error_mentions_magnet` (line 71) `def error_mentions_magnet(context)`

#### `test_torrent.py`
**Path:** `cli/tests/test_torrent.py`

**Functions:**
- `test_single_file_torrent` (line 12) `def test_single_file_torrent(tmp_path)`
- `encode_info` (line 32) `def encode_info(info)`
- `test_folder_torrent_sorts_and_spans_files` (line 38) `def test_folder_torrent_sorts_and_spans_files(tmp_path)`
- `test_magnet_roundtrips_through_registry_parser` (line 53) `def test_magnet_roundtrips_through_registry_parser(tmp_path)`
- `test_deterministic_for_same_content` (line 62) `def test_deterministic_for_same_content(tmp_path)`
- `test_private_flag` (line 71) `def test_private_flag(tmp_path)`
- `test_rejects_invalid_inputs` (line 78) `def test_rejects_invalid_inputs(tmp_path)`
- `test_symlinks_are_not_shared` (line 92) `def test_symlinks_are_not_shared(tmp_path)`
- `test_choose_piece_length_scales` (line 107) `def test_choose_piece_length_scales()`
- `test_build_magnet_validates_hash` (line 115) `def test_build_magnet_validates_hash()`

#### `vm.py`
**Path:** `contracts/lib/forge-std/scripts/vm.py`

**Classes:**
- `CmpCheatcode` (line 128) `class CmpCheatcode`
- `Visibility` (line 180) `class Visibility(PyEnum)`
- `Mutability` (line 190) `class Mutability(PyEnum)`
- `Function` (line 199) `class Function`
- `Cheatcode` (line 243) `class Cheatcode`
- `Error` (line 265) `class Error`
- `Event` (line 280) `class Event`
- `EnumVariant` (line 295) `class EnumVariant`
- `Enum` (line 304) `class Enum`
- `StructField` (line 323) `class StructField`
- `Struct` (line 334) `class Struct`
- `Cheatcodes` (line 353) `class Cheatcodes`
- `Item` (line 394) `class Item(PyEnum)`
- `ItemOrder` (line 402) `class ItemOrder`
- `CheatcodesPrinter` (line 427) `class CheatcodesPrinter`

**Functions:**
- `main` (line 31) `def main()`
- `update_interface_ids` (line 112) `def update_interface_ids(safe, unsafe)`
- `cmp_cheatcode` (line 144) `def cmp_cheatcode(a, b)`
- `prefix_with_group_headers` (line 157) `def prefix_with_group_headers(cheats)`
- `group` (line 172) `def group(s)`
- `memory_to_calldata` (line 97) `def memory_to_calldata(m)`

**Methods:**
- `__init__` (line 131) `def __init__(self, cheatcode)`
- `__lt__` (line 134) `def __lt__(self, other)`
- `__eq__` (line 137) `def __eq__(self, other)`
- `__gt__` (line 140) `def __gt__(self, other)`
- `__str__` (line 186) `def __str__(self)`
- `__str__` (line 195) `def __str__(self)`
- `__init__` (line 209) `def __init__(self, id, description, declaration, visibility, mutability, signature, selector, selector_bytes)`
- `from_dict` (line 230) `def from_dict(d)`
- `__init__` (line 249) `def __init__(self, func, group, status, safety)`
- `from_dict` (line 256) `def from_dict(d)`
- `__init__` (line 270) `def __init__(self, name, description, declaration)`
- `from_dict` (line 276) `def from_dict(d)`
- `__init__` (line 285) `def __init__(self, name, description, declaration)`
- `from_dict` (line 291) `def from_dict(d)`
- `__init__` (line 299) `def __init__(self, name, description)`
- `__init__` (line 309) `def __init__(self, name, description, variants)`
- `from_dict` (line 315) `def from_dict(d)`
- `__init__` (line 328) `def __init__(self, name, ty, description)`
- `__init__` (line 339) `def __init__(self, name, description, fields)`
- `from_dict` (line 345) `def from_dict(d)`
- `__init__` (line 360) `def __init__(self, errors, events, enums, structs, cheatcodes)`
- `from_dict` (line 375) `def from_dict(d)`
- `from_json` (line 385) `def from_json(s)`
- `from_json_file` (line 389) `def from_json_file(file_path)`
- `__init__` (line 405) `def __init__(self, list)`
- `get_list` (line 411) `def get_list(self)`
- `default` (line 415) `def default()`
- `__init__` (line 443) `def __init__(self, buffer, prelude, spdx_identifier, solidity_requirement, block_doc_style, indent_level, indent_with, nl_str, items_order)`
- `finish` (line 473) `def finish(self)`
- `p_contract` (line 478) `def p_contract(self, contract, name, inherits)`
- `_p_items` (line 497) `def _p_items(self, contract)`
- `p_prelude` (line 512) `def p_prelude(self, contract)`
- `p_errors` (line 525) `def p_errors(self, errors)`
- `p_error` (line 529) `def p_error(self, error)`
- `p_events` (line 533) `def p_events(self, events)`
- `p_event` (line 537) `def p_event(self, event)`
- `p_enums` (line 541) `def p_enums(self, enums)`
- `p_enum` (line 545) `def p_enum(self, enum)`
- `p_enum_variants` (line 551) `def p_enum_variants(self, variants)`
- `p_structs` (line 562) `def p_structs(self, structs)`
- `p_struct` (line 566) `def p_struct(self, struct)`
- `p_struct_fields` (line 572) `def p_struct_fields(self, fields)`
- `p_struct_field` (line 576) `def p_struct_field(self, field)`
- `p_functions` (line 580) `def p_functions(self, cheatcodes)`
- `p_function` (line 584) `def p_function(self, func)`
- `_p_comment` (line 588) `def _p_comment(self, s, doc)`
- `_with_indent` (line 623) `def _with_indent(self, f)`
- `_p_line` (line 628) `def _p_line(self, f)`
- `_p_indented` (line 633) `def _p_indented(self, f)`
- `_p_indent` (line 637) `def _p_indent(self)`
- `_p_nl` (line 641) `def _p_nl(self)`
- `_p_str` (line 644) `def _p_str(self, txt)`
- `_inc_indent` (line 647) `def _inc_indent(self)`
- `_dec_indent` (line 650) `def _dec_indent(self)`

#### `check_no_rce.py`
**Path:** `scripts/check_no_rce.py`

**Functions:**
- `main` (line 27) `def main()`

#### `mutants.py`
**Path:** `scripts/mutants.py`

**Functions:**
- `mutate` (line 36) `def mutate(source)`
- `run_python` (line 48) `def run_python(project, test_file)`
- `run_forge` (line 66) `def run_forge(project)`
- `python_mutants` (line 80) `def python_mutants()`
- `solidity_mutants` (line 111) `def solidity_mutants()`
- `main` (line 144) `def main()`

### SH (8 files)

#### `cloudflared_tunnel.sh`
**Path:** `deploy/cloudflared_tunnel.sh`

*No symbols extracted*

#### `ipfs_mirror.sh`
**Path:** `deploy/ipfs_mirror.sh`

*No symbols extracted*

#### `demo_f0.sh`
**Path:** `scripts/demo_f0.sh`

**Functions:**
- `cleanup` (line 13)
- `deploy` (line 27)

#### `e2e_browser.sh`
**Path:** `scripts/e2e_browser.sh`

**Functions:**
- `cleanup` (line 16)
- `wait_rpc` (line 21)
- `deploy` (line 30)

#### `e2e_local.sh`
**Path:** `scripts/e2e_local.sh`

**Functions:**
- `cleanup` (line 15)
- `wait_for_rpc` (line 20)
- `deploy` (line 29)

#### `interop_crypto.sh`
**Path:** `scripts/interop_crypto.sh`

*No symbols extracted*

#### `interop_torrent.sh`
**Path:** `scripts/interop_torrent.sh`

*No symbols extracted*

#### `sandbox.sh`
**Path:** `scripts/sandbox.sh`

*No symbols extracted*

### TS (37 files)

#### `abi.ts`
**Path:** `gateway/src/abi.ts`

*No symbols extracted*

#### `chain.ts`
**Path:** `gateway/src/chain.ts`

**Functions:**
- `publicClient` (line 15)
- `cacheTtl` (line 19)

#### `ens.ts`
**Path:** `gateway/src/ens.ts`

**Functions:**
- `normalizeEnsName` (line 8)
- `resolveGatewayUrl` (line 17)

#### `entries.ts`
**Path:** `gateway/src/entries.ts`

**Functions:**
- `normalizeLimit` (line 17)
- `filterEntries` (line 23)
- `fetchEntries` (line 33)

#### `index.ts`
**Path:** `gateway/src/index.ts`

*No symbols extracted*

#### `tracker-protocol.ts`
**Path:** `gateway/src/tracker-protocol.ts`

**Functions:**
- `text` (line 30)
- `signal` (line 34)
- `parseTrackerMessage` (line 49)
- `chooseTargets` (line 88)

#### `tracker.ts`
**Path:** `gateway/src/tracker.ts`

**Classes:**
- `TrackerRoom` (line 11)

**Methods:**
- `constructor` (line 12)
- `fetch` (line 17)
- `webSocketMessage` (line 30)
- `webSocketClose` (line 85)
- `peerIdOf` (line 91)
- `infoHashOf` (line 95)
- `attachmentOf` (line 99)
- `send` (line 103)

#### `ui.ts`
**Path:** `gateway/src/ui.ts`

**Functions:**
- `cell` (line 104)
- `short` (line 111)
- `load` (line 117)

#### `ens.test.ts`
**Path:** `gateway/test/ens.test.ts`

*No symbols extracted*

#### `entries.test.ts`
**Path:** `gateway/test/entries.test.ts`

*No symbols extracted*

#### `tracker-protocol.test.ts`
**Path:** `gateway/test/tracker-protocol.test.ts`

*No symbols extracted*

#### `tracker.test.ts`
**Path:** `gateway/test/tracker.test.ts`

**Classes:**
- `FakeSocket` (line 5)

**Functions:**
- `makeRoom` (line 25)
- `announce` (line 33)
- `asSocket` (line 48)

**Methods:**
- `send` (line 9)
- `serializeAttachment` (line 13)
- `deserializeAttachment` (line 17)

#### `ui.test.ts`
**Path:** `gateway/test/ui.test.ts`

*No symbols extracted*

#### `events.ts`
**Path:** `indexer/src/events.ts`

**Classes:**
- `IndexBuilder` (line 213)

**Functions:**
- `base` (line 49)
- `decodeRegistryLog` (line 58)
- `decodeCollectionsLog` (line 110)
- `bucket` (line 329)

**Methods:**
- `fromDocument` (line 220)
- `apply` (line 233)
- `toDocument` (line 325)

#### `scan.ts`
**Path:** `indexer/src/scan.ts`

**Functions:**
- `viemScanClient` (line 26)
- `scanOnce` (line 42)
- `previous` (line 55)

#### `worker.ts`
**Path:** `indexer/src/worker.ts`

**Methods:**
- `scheduled` (line 6)
- `fetch` (line 20)

#### `events.test.ts`
**Path:** `indexer/test/events.test.ts`

**Functions:**
- `log` (line 15)
- `populated` (line 105)
- `INFOHASH` (line 10)
- `COLLECTION` (line 11)
- `ALICE` (line 12)
- `BOB` (line 13)
- `event` (line 98)

#### `scan.test.ts`
**Path:** `indexer/test/scan.test.ts`

**Classes:**
- `FakeKV` (line 8)

**Functions:**
- `publishedLog` (line 22)
- `fakeClient` (line 52)
- `env` (line 71)
- `REGISTRY` (line 5)
- `COLLECTIONS` (line 6)
- `document` (line 95)
- `document` (line 120)

**Methods:**
- `get` (line 11)
- `put` (line 17)

#### `worker.test.ts`
**Path:** `indexer/test/worker.test.ts`

**Classes:**
- `FakeKV` (line 4)

**Functions:**
- `makeEnv` (line 16)

**Methods:**
- `get` (line 7)
- `put` (line 11)

#### `transfer.spec.ts`
**Path:** `web/e2e/transfer.spec.ts`

**Functions:**
- `sha256` (line 10)

#### `playwright.config.ts`
**Path:** `web/playwright.config.ts`

*No symbols extracted*

#### `config.ts`
**Path:** `web/src/lib/config.ts`

**Functions:**
- `defaultGateway` (line 13)
- `GATEWAY_URL` (line 19)
- `REGISTRY_ADDRESS` (line 23)
- `COLLECTIONS_ADDRESS` (line 26)
- `ZERO_COLLECTION` (line 32)

#### `contracts.ts`
**Path:** `web/src/lib/contracts.ts`

*No symbols extracted*

#### `crypto.ts`
**Path:** `web/src/lib/crypto.ts`

**Functions:**
- `toBase64` (line 28)
- `fromBase64` (line 34)
- `generateIdentity` (line 41)
- `toBytes` (line 51)
- `publicKeyOf` (line 57)
- `secretKeyOf` (line 61)
- `parsePublicKeys` (line 65)
- `deriveKey` (line 77)
- `aesEncrypt` (line 95)
- `aesDecrypt` (line 110)
- `aad` (line 125)
- `encrypt` (line 133)
- `decrypt` (line 170)

#### `files.ts`
**Path:** `web/src/lib/files.ts`

**Functions:**
- `safeFileName` (line 1)
- `downloadBlob` (line 8)

#### `gateway.ts`
**Path:** `web/src/lib/gateway.ts`

**Functions:**
- `getJson` (line 27)
- `getEntries` (line 33)
- `getCollections` (line 39)
- `getMembers` (line 44)

#### `magnet.ts`
**Path:** `web/src/lib/magnet.ts`

**Functions:**
- `registryInfohash` (line 1)
- `magnetFromInfohash` (line 8)
- `infohashFromMagnet` (line 25)
- `trackerUrlFor` (line 43)

#### `storage.ts`
**Path:** `web/src/lib/storage.ts`

**Functions:**
- `loadIdentity` (line 5)
- `saveIdentity` (line 15)
- `clearIdentity` (line 19)

#### `torrent.ts`
**Path:** `web/src/lib/torrent.ts`

**Functions:**
- `torrentClient` (line 7)
- `seedFile` (line 20)
- `snapshot` (line 38)
- `addMagnet` (line 49)
- `saveTorrentFile` (line 53)

#### `useWallet.ts`
**Path:** `web/src/lib/useWallet.ts`

**Functions:**
- `useWallet` (line 12)

#### `wallet.ts`
**Path:** `web/src/lib/wallet.ts`

**Functions:**
- `injectedProvider` (line 12)
- `connectWallet` (line 18)
- `sendTransaction` (line 25)
- `switchChain` (line 30)
- `provider` (line 13)
- `accounts` (line 20)

#### `crypto.test.ts`
**Path:** `web/test/crypto.test.ts`

*No symbols extracted*

#### `files.test.ts`
**Path:** `web/test/files.test.ts`

*No symbols extracted*

#### `gateway.test.ts`
**Path:** `web/test/gateway.test.ts`

*No symbols extracted*

#### `interop.test.ts`
**Path:** `web/test/interop.test.ts`

*No symbols extracted*

#### `magnet.test.ts`
**Path:** `web/test/magnet.test.ts`

**Functions:**
- `xtOf` (line 12)

#### `vite.config.ts`
**Path:** `web/vite.config.ts`

*No symbols extracted*

### TSX (8 files)

#### `App.tsx`
**Path:** `web/src/App.tsx`

**Functions:**
- `App` (line 13)
- `openDownload` (line 18)

#### `CollectionsPanel.tsx`
**Path:** `web/src/components/CollectionsPanel.tsx`

**Functions:**
- `CollectionsPanel` (line 9)
- `run` (line 48)
- `create` (line 62)
- `grant` (line 72)
- `archive` (line 82)

#### `DownloadPanel.tsx`
**Path:** `web/src/components/DownloadPanel.tsx`

**Functions:**
- `DownloadPanel` (line 8)
- `start` (line 25)
- `save` (line 34)
- `decryptFile` (line 43)

#### `IdentityPanel.tsx`
**Path:** `web/src/components/IdentityPanel.tsx`

**Functions:**
- `IdentityPanel` (line 6)
- `create` (line 10)
- `remove` (line 17)
- `exportIdentity` (line 22)
- `importIdentity` (line 30)

#### `IndexBrowser.tsx`
**Path:** `web/src/components/IndexBrowser.tsx`

**Functions:**
- `IndexBrowser` (line 6)

#### `SeedPanel.tsx`
**Path:** `web/src/components/SeedPanel.tsx`

**Functions:**
- `SeedPanel` (line 11)
- `start` (line 21)
- `publish` (line 49)

#### `WalletBar.tsx`
**Path:** `web/src/components/WalletBar.tsx`

**Functions:**
- `WalletBar` (line 5)

#### `main.tsx`
**Path:** `web/src/main.tsx`

*No symbols extracted*
