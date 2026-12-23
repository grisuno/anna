# Polyglot Codebase Knowledge Graph

> Generated offline by **readmenator**. 128 files, 851 symbols, 443 imports. Supports C, C++, Python, Go, Rust, JS/TS, Java, C#, Shell, PHP, Dart, GDScript, Nim, ASM, Ruby, Swift, Kotlin, Scala, Lua, Elixir.
> No LLMs. No tokens. Pure static analysis. See more [here](https://github.com/grisuno/ReadMenator)

**Start here:** Statistics Dashboard for scope, God Nodes for blast radius, Architecture Reference for per-file API. Agents: prefer `readmenator-agent/INDEX.md` + `SYMBOLS.md`.

**Wiki:** prefer `readmenator-wiki/index.md` for progressive disclosure: one synthesis page per community, `connections.json` with EXTRACTED vs INFERRED confidence, `queries.md` log, `REPORT.md` audit.

**Confidence:** EXTRACTED = parsed from source, INFERRED = heuristic bridge, AMBIGUOUS = reported, never hidden. See `readmenator-wiki/REPORT.md`.

**Total Files Parsed:** 128 | **Total Symbols Extracted:** 851 | **Total Imports:** 443
 | **Resolved Imports:** 131

<!-- ranking_model: v1.0 | weights: {ppr:0.45,auth:0.2,test:0.15,doc:0.1,fresh:0.1} | alpha:0.85 | commit:6240800 | date:2026-07-18 -->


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
    - [JS (3 files)](#js-3-files)
    - [PY (52 files)](#py-52-files)
    - [SH (18 files)](#sh-18-files)
    - [TS (45 files)](#ts-45-files)
    - [TSX (10 files)](#tsx-10-files)

---

## Statistics Dashboard

| Metric | Value |
|--------|-------|
| Total Files | 128 |
| Total Symbols | 851 |
| Total Imports | 443 |
| Call Edges | 4986 |
| Inheritance Edges | 23 |
| Languages | 5 |
| Avg Symbols/File | 6.6 |
| Avg Imports/File | 3.5 |
| Resolved Imports | 131 |

### Top Files by Import Count (Fan-Out)

| File | Imports | Symbols | Language |
|------|---------|---------|----------|
| `main.py` | 34 | 36 | py |
| `aa_torrents.py` | 17 | 15 | py |
| `test_cli.py` | 16 | 31 | py |
| `test_aa_torrents.py` | 14 | 16 | py |
| `node.py` | 12 | 29 | py |
| `index.ts` | 11 | 0 | ts |
| `test_ipfs.py` | 10 | 14 | py |
| `test_node.py` | 10 | 15 | py |
| `test_torrent.py` | 10 | 13 | py |
| `private.spec.ts` | 10 | 2 | ts |

---

## Architectural Layers

Auto-detected from path patterns, naming conventions, and imported frameworks.

| Layer | Files |
|-------|-------|
| utility | 64 |
| testing | 41 |
| presentation | 13 |
| infrastructure | 8 |
| data_access | 2 |

### utility

- `__init__.py` (py, 0 symbols)
- `aa_torrents.py` (py, 15 symbols)
- `abi.py` (py, 8 symbols)
- `ann1.py` (py, 11 symbols)
- `bencode.py` (py, 4 symbols)
- `bridge.py` (py, 4 symbols)
- `catalog.py` (py, 24 symbols)
- `chain.py` (py, 12 symbols)
- `completions.py` (py, 4 symbols)
- `crypto.py` (py, 16 symbols)
- `doctor.py` (py, 7 symbols)
- `index.py` (py, 7 symbols)
- `ipfs.py` (py, 7 symbols)
- `keccak.py` (py, 3 symbols)
- `magnet.py` (py, 5 symbols)
- *... and 49 more*

### infrastructure

- `config.py` (py, 4 symbols)
- `events.py` (py, 8 symbols)
- `events.ts` (ts, 8 symbols)
- `events.test.ts` (ts, 7 symbols)
- `e2e_bootstrap_index.sh` (sh, 1 symbols)
- `playwright.config.ts` (ts, 0 symbols)
- `config.ts` (ts, 5 symbols)
- `vite.config.ts` (ts, 0 symbols)

### data_access

- `seed.py` (py, 7 symbols)
- `storage.ts` (ts, 3 symbols)

### testing

- `test_aa_torrents.py` (py, 16 symbols)
- `test_abi.py` (py, 8 symbols)
- `test_ann1.py` (py, 14 symbols)
- `test_bencode.py` (py, 8 symbols)
- `test_bridge.py` (py, 6 symbols)
- `test_catalog.py` (py, 17 symbols)
- `test_chain.py` (py, 23 symbols)
- `test_cli.py` (py, 31 symbols)
- `test_completions.py` (py, 3 symbols)
- `test_config.py` (py, 9 symbols)
- `test_crypto.py` (py, 22 symbols)
- `test_doctor.py` (py, 9 symbols)
- `test_encryption_bdd.py` (py, 8 symbols)
- `test_events.py` (py, 9 symbols)
- `test_index.py` (py, 8 symbols)
- *... and 26 more*

### presentation

- `ui.ts` (ts, 4 symbols)
- `ui.test.ts` (ts, 0 symbols)
- `App.tsx` (tsx, 2 symbols)
- `CatalogPanel.tsx` (tsx, 3 symbols)
- `CollectionsPanel.tsx` (tsx, 5 symbols)
- `DownloadPanel.tsx` (tsx, 5 symbols)
- `IdentityPanel.tsx` (tsx, 5 symbols)
- `IndexBrowser.tsx` (tsx, 1 symbols)
- `PrivatePanel.tsx` (tsx, 4 symbols)
- `SeedPanel.tsx` (tsx, 3 symbols)
- `WalletBar.tsx` (tsx, 1 symbols)
- `useWallet.ts` (ts, 1 symbols)
- `main.tsx` (tsx, 0 symbols)

---

## Architecture Overview

14 components stacked in 2 dependency tiers (weighted Eades-Lin-Smyth ordering: arrows point from dependent to dependency, top to bottom). Labels are import counts, thick arrows the top quartile; 0 transitively implied edges are omitted. Dashed red arrows are upward dependencies: the smallest set of imports that closes every cycle and breaks the layering. Cyan components hold entry points. Interactive version: `readmenator-apidocs/index.html#/flows`.

Upward dependencies to fix first: `web/src/lib: crypto` -> `web/src/lib: gateway` (2 imports)

```mermaid
flowchart TB
    classDef cycle fill:#1f1530,stroke:#f472b6,color:#fce7f3,stroke-width:2px;
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    subgraph lane_0["Tier 1 - entry / orchestration"]
        direction LR
        n_c0["cli/src/anna_cli: main<br/>14 files, 151 symbols<br/>Core / utility"]:::entry
        n_c2["web/src/lib: gateway<br/>12 files, 37 symbols<br/>Presentation / entry"]:::cycle
        n_d_web["web<br/>6 files, 18 symbols<br/>Core / utility"]:::entry
        n_d_scripts["scripts<br/>16 files, 33 symbols<br/>Core / utility"]:::default
        n_d_deploy["deploy<br/>4 files, 1 symbols<br/>Core / utility"]:::default
        n_d_contracts["contracts<br/>1 files, 75 symbols<br/>Core / utility"]:::default
        n_d_cli["cli<br/>1 files, 0 symbols<br/>Core / utility"]:::default
        n_c8["cli/src/anna_cli: transport<br/>1 files, 12 symbols<br/>Core / utility"]:::default
        n_c5["indexer/src<br/>4 files, 20 symbols<br/>Infrastructure"]:::default
        n_c1["gateway/src<br/>11 files, 41 symbols<br/>Core / utility"]:::entry
    end
    subgraph lane_1["Tier 2 - foundation"]
        direction LR
        n_c3["web/src/lib: crypto<br/>7 files, 42 symbols<br/>Core / utility"]:::cycle
        n_c7["web/src/lib: private-fetch<br/>3 files, 40 symbols<br/>Core / utility"]:::default
        n_c6["cli/src/anna_cli: torrent<br/>2 files, 13 symbols<br/>Core / utility"]:::default
        n_c4["cli/src/anna_cli: node<br/>5 files, 59 symbols<br/>Core / utility"]:::default
    end
    n_c0 -->|"2"| n_c3
    n_c0 ==>|"9"| n_c4
    n_c0 -->|"1"| n_c6
    n_c2 ==>|"4"| n_c3
    n_c2 -->|"1"| n_c7
    n_c2 <-.-|"2 upward"| n_c3
    linkStyle 5 stroke:#f87171,stroke-width:2px;
    n_c0 ~~~ n_c3
```

---

## Execution Flows

Entry points are scored from `__main__` guards, `main` functions, entry-style names and files, and call-graph sources. Each flow walks resolved calls in call-site order (depth <= 4, <= 40 steps); numbers give the call order, dashed arrows revisit an already expanded callee, red arrows are recursion. Interactive version with zoom and per-node docs: `readmenator-apidocs/index.html#/flows`.

### `main.main`

`cli/src/anna_cli/main.py:1026`, score 9: entry-style name `main`; defined in entry file `main.py`; called from the `__main__` guard.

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
    n_s6(["return"]):::entry
    n_s7(["return"]):::entry
    n_s8(["return"]):::entry
    n_s1 --> n_s2
    n_s2 --> n_s3
    n_s3 --> n_s4
    n_s3 -->|"except CryptoUnavailable"| n_s5
    n_s3 -->|"except ChainError"| n_s6
    n_s3 -->|"except (RpcError, CatalogError, Torre..."| n_s7
    n_s3 -->|"except (MagnetError, SeedUnavailable,..."| n_s8
```

Call tree:

```mermaid
flowchart LR
    classDef default fill:#111827,stroke:#38bdf8,color:#e5e7eb;
    classDef entry fill:#0e7490,stroke:#22d3ee,color:#ecfeff,stroke-width:2px;
    classDef external fill:#1a1530,stroke:#a78bfa,color:#ede9fe;
    n_cli_src_anna_cli_main_py__main["main.main<br/>main.py:1026"]:::entry
    n_cli_src_anna_cli_main_py__build_parser["main.build_parser<br/>main.py:780"]:::default
    n_cli_src_anna_cli_config_py__load_config["config.load_config<br/>config.py:25"]:::external
    n_cli_src_anna_cli_config_py__config_path["config.config_path<br/>config.py:9"]:::external
    n_cli_src_anna_cli_config_py__Config["config.Config<br/>config.py:18"]:::external
    n_cli_src_anna_cli_config_py__text["config.text<br/>config.py:38"]:::external
    n_cli_src_anna_cli_main_py__main -->|"1"| n_cli_src_anna_cli_main_py__build_parser
    n_cli_src_anna_cli_main_py__build_parser -->|"1"| n_cli_src_anna_cli_config_py__load_config
    n_cli_src_anna_cli_config_py__load_config -->|"1"| n_cli_src_anna_cli_config_py__config_path
    n_cli_src_anna_cli_config_py__load_config -->|"2"| n_cli_src_anna_cli_config_py__Config
    n_cli_src_anna_cli_config_py__load_config -->|"3"| n_cli_src_anna_cli_config_py__text
```

Cross-file sequence:

```mermaid
sequenceDiagram
    autonumber
    participant p_cli_src_anna_cli_main_py as main.py
    participant p_cli_src_anna_cli_config_py as config.py
    p_cli_src_anna_cli_main_py->>p_cli_src_anna_cli_config_py: load_config()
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
| 1 | `e2e_bootstrap_index.sh` | 0.1000 | 0.0000 | 0.0000 | 0.00 | 1.00 |
| 2 | `e2e_webseed_retry_local.sh` | 0.1000 | 0.0000 | 0.0000 | 0.00 | 1.00 |
| 3 | `onion_up.sh` | 0.1000 | 0.0000 | 0.0000 | 0.00 | 1.00 |
| 4 | `e2e_ipfs_mirror_local.sh` | 0.0500 | 0.0000 | 0.0000 | 0.00 | 0.50 |
| 5 | `e2e_webseed_swap_local.sh` | 0.0500 | 0.0000 | 0.0000 | 0.00 | 0.50 |
| 6 | `bridge.py` | 0.0407 | 0.0242 | 0.0242 | 0.00 | 0.25 |
| 7 | `seed.py` | 0.0387 | 0.0156 | 0.0156 | 0.00 | 0.29 |
| 8 | `ipfs.py` | 0.0368 | 0.0127 | 0.0127 | 0.00 | 0.29 |
| 9 | `aa_torrents.py` | 0.0329 | 0.0404 | 0.0404 | 0.00 | 0.07 |
| 10 | `magnet.ts` | 0.0310 | 0.0477 | 0.0477 | 0.00 | 0.00 |

---

## God Nodes

Most architecturally central files ranked by combined import/export degree and symbol richness.

| File | Score | Connections | PageRank |
|------|-------|-------------|----------|
| `main.py` | 43.6 | | 0.0000 |
| `App.tsx` | 18.2 | | 0.0000 |
| `aa_torrents.py` | 17.5 | | 0.0404 |
| `config.ts` | 16.5 | | 0.0000 |
| `index.ts` | 16.0 | | 0.0000 |
| `DownloadPanel.tsx` | 12.5 | | 0.0000 |
| `SeedPanel.tsx` | 12.3 | | 0.0000 |
| `crypto.ts` | 11.5 | | 0.0000 |
| `node.py` | 10.9 | | 0.0000 |
| `gateway.ts` | 10.6 | | 0.0000 |

---

## Community Analysis

Files grouped by import-based community detection. Cohesion measures how tightly connected each community is internally.

### cli/src/anna_cli: main (Cohesion: 0.77)

**19 files** in this community:

- `abi.py` (py, 8 symbols)
- `ann1.py` (py, 11 symbols)
- `catalog.py` (py, 24 symbols)
- `chain.py` (py, 12 symbols)
- `completions.py` (py, 4 symbols)
- `crypto.py` (py, 16 symbols)
- `events.py` (py, 8 symbols)
- `index.py` (py, 7 symbols)
- `ipfs.py` (py, 7 symbols)
- `keccak.py` (py, 3 symbols)
- `magnet.py` (py, 5 symbols)
- `main.py` (py, 36 symbols)
- `pure.py` (py, 2 symbols)
- `rpc.py` (py, 8 symbols)
- `test_ann1.py` (py, 14 symbols)
- `test_cli.py` (py, 31 symbols)
- `test_completions.py` (py, 3 symbols)
- `test_ipfs.py` (py, 14 symbols)
- `test_keccak.py` (py, 3 symbols)

### gateway/src (Cohesion: 1.00)

**17 files** in this community:

- `abi.ts` (ts, 0 symbols)
- `bridge.ts` (ts, 7 symbols)
- `catalog.ts` (ts, 9 symbols)
- `chain.ts` (ts, 2 symbols)
- `ens.ts` (ts, 2 symbols)
- `entries.ts` (ts, 3 symbols)
- `index.ts` (ts, 0 symbols)
- `tracker-protocol.ts` (ts, 5 symbols)
- `tracker.ts` (ts, 9 symbols)
- `ui.ts` (ts, 4 symbols)
- `bridge.test.ts` (ts, 0 symbols)
- `catalog.test.ts` (ts, 0 symbols)
- `ens.test.ts` (ts, 0 symbols)
- `entries.test.ts` (ts, 0 symbols)
- `tracker-protocol.test.ts` (ts, 0 symbols)
- `tracker.test.ts` (ts, 7 symbols)
- `ui.test.ts` (ts, 0 symbols)

### web/src/lib: gateway (Cohesion: 0.79)

**14 files** in this community:

- `App.tsx` (tsx, 2 symbols)
- `CatalogPanel.tsx` (tsx, 3 symbols)
- `CollectionsPanel.tsx` (tsx, 5 symbols)
- `IndexBrowser.tsx` (tsx, 1 symbols)
- `SeedPanel.tsx` (tsx, 3 symbols)
- `WalletBar.tsx` (tsx, 1 symbols)
- `config.ts` (ts, 5 symbols)
- `contracts.ts` (ts, 0 symbols)
- `gateway.ts` (ts, 6 symbols)
- `magnet.ts` (ts, 4 symbols)
- `useWallet.ts` (ts, 1 symbols)
- `wallet.ts` (ts, 6 symbols)
- `gateway.test.ts` (ts, 0 symbols)
- `magnet.test.ts` (ts, 1 symbols)

### web/src/lib: crypto (Cohesion: 0.65)

**11 files** in this community:

- `seed.py` (py, 7 symbols)
- `test_seed.py` (py, 12 symbols)
- `DownloadPanel.tsx` (tsx, 5 symbols)
- `IdentityPanel.tsx` (tsx, 5 symbols)
- `crypto.ts` (ts, 15 symbols)
- `files.ts` (ts, 2 symbols)
- `storage.ts` (ts, 3 symbols)
- `torrent.ts` (ts, 5 symbols)
- `crypto.test.ts` (ts, 0 symbols)
- `files.test.ts` (ts, 0 symbols)
- `interop.test.ts` (ts, 0 symbols)

### cli/src/anna_cli: node (Cohesion: 0.67)

**9 files** in this community:

- `aa_torrents.py` (py, 15 symbols)
- `bridge.py` (py, 4 symbols)
- `config.py` (py, 4 symbols)
- `doctor.py` (py, 7 symbols)
- `node.py` (py, 29 symbols)
- `test_aa_torrents.py` (py, 16 symbols)
- `test_config.py` (py, 9 symbols)
- `test_doctor.py` (py, 9 symbols)
- `test_node.py` (py, 15 symbols)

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
- `torrent.py` (py, 9 symbols)
- `test_bencode.py` (py, 8 symbols)
- `test_torrent.py` (py, 13 symbols)

### web/src/lib: private-fetch (Cohesion: 0.67)

**3 files** in this community:

- `PrivatePanel.tsx` (tsx, 4 symbols)
- `private-fetch-opfs.js` (js, 13 symbols)
- `private-fetch.js` (js, 23 symbols)

### cli/src/anna_cli: transport (Cohesion: 1.00)

**2 files** in this community:

- `transport.py` (py, 12 symbols)
- `test_transport.py` (py, 9 symbols)

---

## Surprising Connections

Files in different communities connected through 3+ indirect hops.

- `test_bencode.py` <-> `private-fetch-opfs.js` (9 hops, across 5 communities)
- `test_bencode.py` <-> `private-fetch.js` (9 hops, across 5 communities)
- `test_bencode.py` <-> `gateway.test.ts` (9 hops, across 4 communities)
- `test_torrent.py` <-> `private-fetch-opfs.js` (9 hops, across 5 communities)
- `test_torrent.py` <-> `private-fetch.js` (9 hops, across 5 communities)

---

## Suggested Questions

Auto-generated exploration prompts based on graph structure:

- What does main.py depend on, and what depends on it? (20 connections)
- What does App.tsx depend on, and what depends on it? (9 connections)
- What does aa_torrents.py depend on, and what depends on it? (8 connections)
- How are the 19 files in 'cli/src/anna_cli: main' related to each other?
- Why are test_bencode.py and private-fetch-opfs.js connected through 9 hops across 5 communities?

---

## Force-Graph Explorer

Heterogeneous explorer payload (files, communities, layers, externals) rendered with force-graph physics, stable family colors, log2 node sizing, and convex-hull community overlays. Open `readmenator-maps/graph-force.html` (linked from the maps gallery) or run `explorer`.

- Nodes: 225 (community: 9, external: 83, file: 128, layer: 5)
- Edges: 656

---

## Corpus Analytics

Attribution funnel and distributions for the explorer dashboard.

- Files: 128 | With symbols: 104 | Attributed: 84 | God nodes: 10 | Symbols: 851

- Layer `utility`: 64 files
- Layer `testing`: 41 files
- Layer `presentation`: 13 files
- Layer `infrastructure`: 8 files
- Layer `data_access`: 2 files

- Language `py`: 52 files
- Language `ts`: 45 files
- Language `sh`: 18 files
- Language `tsx`: 10 files
- Language `js`: 3 files

---

## Taint Propagation Map

Taint analysis traces how dangerous imports propagate through the codebase via transitive dependencies. Source files import dangerous modules directly; sink files receive the danger indirectly.

**Taint Sources:** 7 | **Taint Sinks:** 10 | **Propagation Paths:** 13

- `aa_torrents.py` imports `urllib.request` (0 hop to `aa_torrents.py`) [medium]
  Path: aa_torrents.py
- `aa_torrents.py` imports `urllib.request` (1 hop to `config.py`) [medium]
  Path: aa_torrents.py -> config.py
- `aa_torrents.py` imports `urllib.request` (1 hop to `bridge.py`) [medium]
  Path: aa_torrents.py -> bridge.py
- `catalog.py` imports `urllib.request` (0 hop to `catalog.py`) [medium]
  Path: catalog.py
- `ipfs.py` imports `urllib.request` (0 hop to `ipfs.py`) [medium]
  Path: ipfs.py
- `rpc.py` imports `urllib.request` (0 hop to `rpc.py`) [medium]
  Path: rpc.py
- `test_node.py` imports `urllib.request` (0 hop to `test_node.py`) [medium]
  Path: test_node.py
- `test_node.py` imports `urllib.request` (1 hop to `node.py`) [medium]
  Path: test_node.py -> node.py
- `test_node.py` imports `urllib.request` (1 hop to `aa_torrents.py`) [medium]
  Path: test_node.py -> aa_torrents.py
- `test_node.py` imports `urllib.request` (2 hops to `config.py`) [medium]
  Path: test_node.py -> aa_torrents.py -> config.py
- `test_node.py` imports `urllib.request` (2 hops to `bridge.py`) [medium]
  Path: test_node.py -> aa_torrents.py -> bridge.py
- `vm.py` imports `subprocess` (0 hop to `vm.py`) [high]
  Path: vm.py
- `mutants.py` imports `subprocess` (0 hop to `mutants.py`) [high]
  Path: mutants.py

---

## Hotspot Analysis

Files ranked by combined complexity (symbol count) and centrality (connection count). High-scoring files are architecturally critical and may need refactoring attention.

| File | Complexity | Centrality | Combined | Symbols | Connections |
|------|-----------|------------|----------|---------|-------------|
| `e2e_bootstrap_index.sh` | 0.013 | 0.000 | 0.005 | 1 | 0 |
| `e2e_webseed_retry_local.sh` | 0.013 | 0.000 | 0.005 | 1 | 0 |
| `onion_up.sh` | 0.000 | 0.000 | 0.000 | 0 | 0 |
| `e2e_ipfs_mirror_local.sh` | 0.027 | 0.000 | 0.011 | 2 | 0 |
| `e2e_webseed_swap_local.sh` | 0.027 | 0.000 | 0.011 | 2 | 0 |
| `bridge.py` | 0.053 | 0.028 | 0.038 | 4 | 5 |
| `seed.py` | 0.093 | 0.044 | 0.064 | 7 | 8 |
| `ipfs.py` | 0.093 | 0.072 | 0.081 | 7 | 13 |
| `aa_torrents.py` | 0.200 | 0.178 | 0.187 | 15 | 32 |
| `magnet.ts` | 0.053 | 0.150 | 0.111 | 4 | 27 |
| `private-fetch.js` | 0.307 | 1.000 | 0.723 | 23 | 180 |
| `vm.py` | 1.000 | 0.050 | 0.430 | 75 | 9 |
| `main.py` | 0.480 | 0.328 | 0.389 | 36 | 59 |
| `private.spec.ts` | 0.027 | 0.606 | 0.374 | 2 | 109 |
| `index.ts` | 0.000 | 0.606 | 0.363 | 0 | 109 |

---

## Dataflow Analysis

Procedural intra-function dataflow findings (zero tokens, regex-based heuristics, all INFERRED). Each lead is grounded at file:line for manual review.

**7 findings** (UNCHECKED_ALLOC: 7).

| File | Function | Line | Kind | Variable | Description |
|------|----------|------|------|----------|-------------|
| `scripts/demo_f0.sh` | `deploy` | 72 | `UNCHECKED_ALLOC` | `data` | Result of allocator stored in `data` is never checked against NULL. |
| `scripts/e2e_bootstrap_index.sh` | `cleanup` | 96 | `UNCHECKED_ALLOC` | `meta` | Result of allocator stored in `meta` is never checked against NULL. |
| `scripts/e2e_bootstrap_index.sh` | `cleanup` | 152 | `UNCHECKED_ALLOC` | `cid` | Result of allocator stored in `cid` is never checked against NULL. |
| `scripts/e2e_ipfs_mirror_local.sh` | `rewrite` | 65 | `UNCHECKED_ALLOC` | `m` | Result of allocator stored in `m` is never checked against NULL. |
| `scripts/e2e_webseed_retry_local.sh` | `cleanup` | 55 | `UNCHECKED_ALLOC` | `m` | Result of allocator stored in `m` is never checked against NULL. |
| `scripts/e2e_webseed_swap_local.sh` | `cleanup` | 58 | `UNCHECKED_ALLOC` | `meta` | Result of allocator stored in `meta` is never checked against NULL. |
| `scripts/share_local.sh` | `write_private_artifacts` | 273 | `UNCHECKED_ALLOC` | `info` | Result of allocator stored in `info` is never checked against NULL. |

---

## Concept Graph

Semantic second-brain layer: nouns are concept nodes, verbs are edges. Each noun maps atomically to a file set (EXTRACTED); each verb aggregates structural imports, calls, and inherits into consumes, invokes, extends, depends_on, or bridges (INFERRED).

**50 concepts, 100 relations.**

| Concept | Files | Mentions |
|---------|-------|----------|
| `cli` | 50 | 80 |
| `web` | 36 | 40 |
| `anna` | 26 | 29 |
| `gateway` | 22 | 26 |
| `scripts` | 18 | 18 |
| `error` | 17 | 19 |
| `file` | 16 | 28 |
| `fetch` | 13 | 29 |
| `parse` | 13 | 16 |
| `private` | 12 | 28 |
| `torrent` | 12 | 27 |
| `magnet` | 11 | 28 |
| `index` | 11 | 25 |
| `e2e` | 11 | 19 |
| `load` | 11 | 18 |
| `url` | 11 | 16 |
| `json` | 11 | 12 |
| `decrypt` | 10 | 23 |
| `tsx` | 10 | 20 |
| `local` | 10 | 17 |
| `run` | 10 | 16 |
| `create` | 10 | 15 |
| `cleanup` | 10 | 10 |
| `catalog` | 9 | 37 |
| `rpc` | 9 | 19 |
| `normalize` | 9 | 13 |
| `log` | 9 | 12 |
| `identity` | 8 | 21 |
| `decode` | 8 | 19 |
| `publish` | 8 | 16 |

### Verb Edges

| Source | Verb | Target | Strength | Evidence |
|--------|------|--------|----------|----------|
| `cli` | `depends_on` | `anna` | 1.00 | 10 |
| `tsx` | `depends_on` | `web` | 0.78 | 10 |
| `anna` | `depends_on` | `cli` | 0.70 | 10 |
| `build` | `depends_on` | `anna` | 0.61 | 10 |
| `build` | `depends_on` | `cli` | 0.61 | 10 |
| `load` | `depends_on` | `anna` | 0.61 | 10 |
| `load` | `depends_on` | `cli` | 0.61 | 10 |
| `torrent` | `depends_on` | `anna` | 0.61 | 10 |
| `torrent` | `depends_on` | `cli` | 0.61 | 10 |
| `components` | `depends_on` | `web` | 0.59 | 10 |
| `cli` | `depends_on` | `error` | 0.57 | 10 |
| `run` | `depends_on` | `anna` | 0.57 | 10 |
| `index` | `depends_on` | `anna` | 0.54 | 10 |
| `index` | `depends_on` | `cli` | 0.54 | 10 |
| `run` | `depends_on` | `cli` | 0.54 | 10 |
| `magnet` | `depends_on` | `anna` | 0.52 | 10 |
| `magnet` | `depends_on` | `cli` | 0.52 | 10 |
| `node` | `depends_on` | `anna` | 0.52 | 10 |
| `node` | `depends_on` | `cli` | 0.52 | 10 |
| `create` | `depends_on` | `anna` | 0.50 | 10 |
| `create` | `depends_on` | `cli` | 0.50 | 10 |
| `write` | `depends_on` | `anna` | 0.50 | 10 |
| `write` | `depends_on` | `cli` | 0.50 | 10 |
| `collections` | `depends_on` | `anna` | 0.48 | 10 |
| `collections` | `depends_on` | `cli` | 0.48 | 10 |
| `decrypt` | `depends_on` | `anna` | 0.48 | 10 |
| `decrypt` | `depends_on` | `cli` | 0.48 | 10 |
| `catalog` | `depends_on` | `anna` | 0.46 | 10 |
| `catalog` | `depends_on` | `cli` | 0.46 | 10 |
| `publish` | `depends_on` | `anna` | 0.46 | 10 |

### Dialectic Prompts

- Thesis: `anna` centralizes 26 files; Antithesis: `cli` pulls 50 files with 24 shared (Jaccard 0.46); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `anna` centralizes 26 files; Antithesis: `error` pulls 17 files with 12 shared (Jaccard 0.39); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?
- Thesis: `build` centralizes 8 files; Antithesis: `torrent` pulls 12 files with 5 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `catalog` centralizes 9 files; Antithesis: `md5` pulls 7 files with 4 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `deploy` pulls 8 files with 5 shared (Jaccard 0.38); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `e2e` pulls 11 files with 6 shared (Jaccard 0.40); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `local` pulls 10 files with 5 shared (Jaccard 0.33); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `scripts` pulls 18 files with 9 shared (Jaccard 0.47); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cleanup` centralizes 10 files; Antithesis: `webseed` pulls 7 files with 4 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `bridges` explicit?
- Thesis: `cli` centralizes 50 files; Antithesis: `error` pulls 17 files with 16 shared (Jaccard 0.31); Synthesis: should they merge, split by layer, or keep `depends_on` explicit?

---

## Change Impact Analysis

Files sorted by how many other files would be affected if they changed. High-impact files should be changed with caution.

| File | Direct Dependents | Transitive Dependents | Total Impact |
|------|------------------|----------------------|--------------|
| `magnet.ts` | 5 | 7 | 12 |
| `config.ts` | 7 | 2 | 9 |
| `bridge.py` | 2 | 6 | 8 |
| `config.py` | 2 | 6 | 8 |
| `aa_torrents.py` | 6 | 1 | 7 |
| `seed.py` | 3 | 3 | 6 |
| `crypto.ts` | 5 | 1 | 6 |
| `files.ts` | 4 | 2 | 6 |
| `keccak.py` | 4 | 1 | 5 |
| `abi.ts` | 3 | 2 | 5 |
| `gateway.ts` | 4 | 1 | 5 |
| `wallet.ts` | 4 | 1 | 5 |
| `bencode.py` | 3 | 1 | 4 |
| `node.py` | 3 | 1 | 4 |
| `entries.ts` | 3 | 1 | 4 |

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
| `RM001` | info | Large number of functions in py: 542 total | py | 542 |
| `RM002` | info | Large number of functions in sh: 27 total | sh | 27 |
| `RM003` | info | Large number of functions in ts: 135 total | ts | 135 |
| `RM004` | info | Large number of functions in tsx: 29 total | tsx | 29 |
| `RM005` | info | Large number of functions in js: 49 total | js | 49 |
| `RM006` | info | Print statement found (consider logging instead) | python | 98 |

---

## Orphans

Files with no documentation or low connectivity. These are candidates for documentation investment or cleanup.

- `magnet.ts` (4 symbols, no doc)
- `__init__.py` (0 symbols, no doc)
- `abi.py` (8 symbols, no doc)
- `bencode.py` (4 symbols, no doc)
- `catalog.py` (24 symbols, no doc)
- `chain.py` (12 symbols, no doc)
- `completions.py` (4 symbols, no doc)
- `config.py` (4 symbols, no doc)
- `doctor.py` (7 symbols, no doc)
- `events.py` (8 symbols, no doc)
- `keccak.py` (3 symbols, no doc)
- `magnet.py` (5 symbols, no doc)
- `main.py` (36 symbols, no doc)
- `node.py` (29 symbols, no doc)
- `pure.py` (2 symbols, no doc)
- `rpc.py` (8 symbols, no doc)
- `torrent.py` (9 symbols, no doc)
- `test_aa_torrents.py` (16 symbols, no doc)
- `test_abi.py` (8 symbols, no doc)
- `test_ann1.py` (14 symbols, no doc)
- *... and 92 more*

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
    subgraph community_7 ["web/src/lib: private-fetch"]
    web_src_lib_private_fetch_js["private-fetch.js (js)"]
    class web_src_lib_private_fetch_js mod;
    web_src_lib_private_fetch_js_bdecode["bdecode"]
    class web_src_lib_private_fetch_js_bdecode fn;
    web_src_lib_private_fetch_js --> web_src_lib_private_fetch_js_bdecode
    web_src_lib_private_fetch_js_bencodeInfo["bencodeInfo"]
    class web_src_lib_private_fetch_js_bencodeInfo fn;
    web_src_lib_private_fetch_js --> web_src_lib_private_fetch_js_bencodeInfo
    web_src_lib_private_fetch_js_cat["cat"]
    class web_src_lib_private_fetch_js_cat fn;
    web_src_lib_private_fetch_js --> web_src_lib_private_fetch_js_cat
    web_src_lib_private_fetch_js_canon["canon"]
    class web_src_lib_private_fetch_js_canon fn;
    web_src_lib_private_fetch_js --> web_src_lib_private_fetch_js_canon
    web_src_lib_private_fetch_js_safePath["safePath"]
    class web_src_lib_private_fetch_js_safePath fn;
    web_src_lib_private_fetch_js --> web_src_lib_private_fetch_js_safePath
    web_e2e_private_spec_ts["private.spec.ts (ts)"]
    class web_e2e_private_spec_ts mod;
    end
    subgraph community_1 ["gateway/src"]
    gateway_src_index_ts["index.ts (ts)"]
    class gateway_src_index_ts mod;
    gateway_test_catalog_test_ts["catalog.test.ts (ts)"]
    class gateway_test_catalog_test_ts mod;
    end
    subgraph community_5 ["indexer/src"]
    indexer_test_scan_test_ts["scan.test.ts (ts)"]
    class indexer_test_scan_test_ts mod;
    indexer_test_events_test_ts["events.test.ts (ts)"]
    class indexer_test_events_test_ts mod;
    end
    subgraph community_3 ["web/src/lib: crypto"]
    web_src_lib_crypto_ts["crypto.ts (ts)"]
    class web_src_lib_crypto_ts mod;
    end
    subgraph community_0 ["cli/src/anna_cli: main"]
    cli_src_anna_cli_main_py["main.py (py)"]
    class cli_src_anna_cli_main_py mod;
    web_e2e_transfer_spec_ts["transfer.spec.ts (ts)"]
    class web_e2e_transfer_spec_ts mod;
    end
    subgraph community_2 ["web/src/lib: gateway"]
    web_src_components_CollectionsPanel_tsx["CollectionsPanel.tsx (tsx)"]
    class web_src_components_CollectionsPanel_tsx mod;
    gateway_test_tracker_test_ts["tracker.test.ts (ts)"]
    class gateway_test_tracker_test_ts mod;
    web_e2e_daemon_spec_ts["daemon.spec.ts (ts)"]
    class web_e2e_daemon_spec_ts mod;
    web_src_lib_private_fetch_opfs_js["private-fetch-opfs.js (js)"]
    class web_src_lib_private_fetch_opfs_js mod;
    gateway_test_tracker_protocol_test_ts["tracker-protocol.test.ts (ts)"]
    class gateway_test_tracker_protocol_test_ts mod;
    web_src_components_SeedPanel_tsx["SeedPanel.tsx (tsx)"]
    class web_src_components_SeedPanel_tsx mod;
    web_src_components_DownloadPanel_tsx["DownloadPanel.tsx (tsx)"]
    class web_src_components_DownloadPanel_tsx mod;
    web_src_components_CatalogPanel_tsx["CatalogPanel.tsx (tsx)"]
    class web_src_components_CatalogPanel_tsx mod;
    gateway_test_bridge_test_ts["bridge.test.ts (ts)"]
    class gateway_test_bridge_test_ts mod;
    web_src_lib_private_fetch_node_js["private-fetch-node.js (js)"]
    class web_src_lib_private_fetch_node_js mod;
    indexer_src_events_ts["events.ts (ts)"]
    class indexer_src_events_ts mod;
    gateway_test_entries_test_ts["entries.test.ts (ts)"]
    class gateway_test_entries_test_ts mod;
    web_test_crypto_test_ts["crypto.test.ts (ts)"]
    class web_test_crypto_test_ts mod;
    web_test_magnet_test_ts["magnet.test.ts (ts)"]
    class web_test_magnet_test_ts mod;
    web_src_components_PrivatePanel_tsx["PrivatePanel.tsx (tsx)"]
    class web_src_components_PrivatePanel_tsx mod;
    web_test_gateway_test_ts["gateway.test.ts (ts)"]
    class web_test_gateway_test_ts mod;
    gateway_src_ui_ts["ui.ts (ts)"]
    class gateway_src_ui_ts mod;
    gateway_src_catalog_ts["catalog.ts (ts)"]
    class gateway_src_catalog_ts mod;
    gateway_src_tracker_ts["tracker.ts (ts)"]
    class gateway_src_tracker_ts mod;
    indexer_src_scan_ts["scan.ts (ts)"]
    class indexer_src_scan_ts mod;
    web_src_lib_torrent_ts["torrent.ts (ts)"]
    class web_src_lib_torrent_ts mod;
    web_src_components_IndexBrowser_tsx["IndexBrowser.tsx (tsx)"]
    class web_src_components_IndexBrowser_tsx mod;
    indexer_test_worker_test_ts["worker.test.ts (ts)"]
    class indexer_test_worker_test_ts mod;
    web_src_App_tsx["App.tsx (tsx)"]
    class web_src_App_tsx mod;
    web_src_components_IdentityPanel_tsx["IdentityPanel.tsx (tsx)"]
    class web_src_components_IdentityPanel_tsx mod;
    web_src_lib_magnet_ts["magnet.ts (ts)"]
    class web_src_lib_magnet_ts mod;
    gateway_src_bridge_ts["bridge.ts (ts)"]
    class gateway_src_bridge_ts mod;
    gateway_src_tracker_protocol_ts["tracker-protocol.ts (ts)"]
    class gateway_src_tracker_protocol_ts mod;
    web_test_files_test_ts["files.test.ts (ts)"]
    class web_test_files_test_ts mod;
    end
    subgraph community_4 ["cli/src/anna_cli: node"]
    cli_tests_test_aa_torrents_py["test_aa_torrents.py (py)"]
    class cli_tests_test_aa_torrents_py mod;
    cli_src_anna_cli_aa_torrents_py["aa_torrents.py (py)"]
    class cli_src_anna_cli_aa_torrents_py mod;
    gateway_src_abi_ts["abi.ts (ts)"]
    class gateway_src_abi_ts mod;
    gateway_test_ui_test_ts["ui.test.ts (ts)"]
    class gateway_test_ui_test_ts mod;
    cli_tests_test_cli_py["test_cli.py (py)"]
    class cli_tests_test_cli_py mod;
    web_test_interop_test_ts["interop.test.ts (ts)"]
    class web_test_interop_test_ts mod;
    gateway_src_entries_ts["entries.ts (ts)"]
    class gateway_src_entries_ts mod;
    cli_tests_test_ipfs_py["test_ipfs.py (py)"]
    class cli_tests_test_ipfs_py mod;
    web_src_lib_files_ts["files.ts (ts)"]
    class web_src_lib_files_ts mod;
    gateway_test_ens_test_ts["ens.test.ts (ts)"]
    class gateway_test_ens_test_ts mod;
    cli_src_anna_cli_node_py["node.py (py)"]
    class cli_src_anna_cli_node_py mod;
    cli_tests_test_node_py["test_node.py (py)"]
    class cli_tests_test_node_py mod;
    web_src_lib_private_fetch_d_ts["private-fetch.d.ts (ts)"]
    class web_src_lib_private_fetch_d_ts mod;
    end
    subgraph community_6 ["cli/src/anna_cli: torrent"]
    cli_tests_test_torrent_py["test_torrent.py (py)"]
    class cli_tests_test_torrent_py mod;
    web_src_lib_wallet_ts["wallet.ts (ts)"]
    class web_src_lib_wallet_ts mod;
    cli_src_anna_cli_doctor_py["doctor.py (py)"]
    class cli_src_anna_cli_doctor_py mod;
    web_src_lib_gateway_ts["gateway.ts (ts)"]
    class web_src_lib_gateway_ts mod;
    web_src_lib_config_ts["config.ts (ts)"]
    class web_src_lib_config_ts mod;
    cli_src_anna_cli_chain_py["chain.py (py)"]
    class cli_src_anna_cli_chain_py mod;
    indexer_src_worker_ts["worker.ts (ts)"]
    class indexer_src_worker_ts mod;
    web_src_lib_useWallet_ts["useWallet.ts (ts)"]
    class web_src_lib_useWallet_ts mod;
    contracts_lib_forge_std_scripts_vm_py["vm.py (py)"]
    class contracts_lib_forge_std_scripts_vm_py mod;
    cli_tests_test_crypto_py["test_crypto.py (py)"]
    class cli_tests_test_crypto_py mod;
    cli_tests_test_ann1_py["test_ann1.py (py)"]
    class cli_tests_test_ann1_py mod;
    cli_src_anna_cli_catalog_py["catalog.py (py)"]
    class cli_src_anna_cli_catalog_py mod;
    cli_src_anna_cli_crypto_py["crypto.py (py)"]
    class cli_src_anna_cli_crypto_py mod;
    cli_src_anna_cli_torrent_py["torrent.py (py)"]
    class cli_src_anna_cli_torrent_py mod;
    cli_src_anna_cli_ipfs_py["ipfs.py (py)"]
    class cli_src_anna_cli_ipfs_py mod;
    scripts_mutants_py["mutants.py (py)"]
    class scripts_mutants_py mod;
    gateway_src_ens_ts["ens.ts (ts)"]
    class gateway_src_ens_ts mod;
    cli_src_anna_cli_ann1_py["ann1.py (py)"]
    class cli_src_anna_cli_ann1_py mod;
    web_src_lib_storage_ts["storage.ts (ts)"]
    class web_src_lib_storage_ts mod;
    web_src_components_WalletBar_tsx["WalletBar.tsx (tsx)"]
    class web_src_components_WalletBar_tsx mod;
    web_src_lib_contracts_ts["contracts.ts (ts)"]
    class web_src_lib_contracts_ts mod;
    cli_tests_test_catalog_py["test_catalog.py (py)"]
    class cli_tests_test_catalog_py mod;
    cli_tests_test_config_py["test_config.py (py)"]
    class cli_tests_test_config_py mod;
    end
    subgraph community_8 ["cli/src/anna_cli: transport"]
    cli_tests_test_transport_py["test_transport.py (py)"]
    class cli_tests_test_transport_py mod;
    cli_src_anna_cli_events_py["events.py (py)"]
    class cli_src_anna_cli_events_py mod;
    cli_src_anna_cli_rpc_py["rpc.py (py)"]
    class cli_src_anna_cli_rpc_py mod;
    cli_src_anna_cli_index_py["index.py (py)"]
    class cli_src_anna_cli_index_py mod;
    cli_src_anna_cli_config_py["config.py (py)"]
    class cli_src_anna_cli_config_py mod;
    cli_tests_test_vectors_py["test_vectors.py (py)"]
    class cli_tests_test_vectors_py mod;
    gateway_src_chain_ts["chain.ts (ts)"]
    class gateway_src_chain_ts mod;
    web_src_main_tsx["main.tsx (tsx)"]
    class web_src_main_tsx mod;
    web_vite_config_ts["vite.config.ts (ts)"]
    class web_vite_config_ts mod;
    cli_tests_test_seed_py["test_seed.py (py)"]
    class cli_tests_test_seed_py mod;
    cli_tests_test_bencode_py["test_bencode.py (py)"]
    class cli_tests_test_bencode_py mod;
    cli_src_anna_cli_seed_py["seed.py (py)"]
    class cli_src_anna_cli_seed_py mod;
    cli_src_anna_cli_magnet_py["magnet.py (py)"]
    class cli_src_anna_cli_magnet_py mod;
    cli_tests_test_chain_py["test_chain.py (py)"]
    class cli_tests_test_chain_py mod;
    cli_tests_test_publish_bdd_py["test_publish_bdd.py (py)"]
    class cli_tests_test_publish_bdd_py mod;
    cli_src_anna_cli_abi_py["abi.py (py)"]
    class cli_src_anna_cli_abi_py mod;
    cli_tests_test_encryption_bdd_py["test_encryption_bdd.py (py)"]
    class cli_tests_test_encryption_bdd_py mod;
    cli_tests_test_magnet_py["test_magnet.py (py)"]
    class cli_tests_test_magnet_py mod;
    cli_src_anna_cli_bridge_py["bridge.py (py)"]
    class cli_src_anna_cli_bridge_py mod;
    cli_tests_test_completions_py["test_completions.py (py)"]
    class cli_tests_test_completions_py mod;
    scripts_check_no_rce_py["check_no_rce.py (py)"]
    class scripts_check_no_rce_py mod;
    cli_src_anna_cli_transport_py["transport.py (py)"]
    class cli_src_anna_cli_transport_py mod;
    cli_tests_test_doctor_py["test_doctor.py (py)"]
    class cli_tests_test_doctor_py mod;
    cli_tests_test_events_py["test_events.py (py)"]
    class cli_tests_test_events_py mod;
    cli_tests_test_index_py["test_index.py (py)"]
    class cli_tests_test_index_py mod;
    cli_tests_test_bridge_py["test_bridge.py (py)"]
    class cli_tests_test_bridge_py mod;
    cli_src_anna_cli_completions_py["completions.py (py)"]
    class cli_src_anna_cli_completions_py mod;
    cli_tests_test_keccak_py["test_keccak.py (py)"]
    class cli_tests_test_keccak_py mod;
    web_src_lib_private_fetch_opfs_d_ts["private-fetch-opfs.d.ts (ts)"]
    class web_src_lib_private_fetch_opfs_d_ts mod;
    web_playwright_config_ts["playwright.config.ts (ts)"]
    class web_playwright_config_ts mod;
    cli_tests_test_abi_py["test_abi.py (py)"]
    class cli_tests_test_abi_py mod;
    cli_tests_test_laws_py["test_laws.py (py)"]
    class cli_tests_test_laws_py mod;
    cli_src_anna_cli_bencode_py["bencode.py (py)"]
    class cli_src_anna_cli_bencode_py mod;
    cli_src_anna_cli_keccak_py["keccak.py (py)"]
    class cli_src_anna_cli_keccak_py mod;
    cli_src_anna_cli___init___py["__init__.py (py)"]
    class cli_src_anna_cli___init___py mod;
    scripts_share_local_sh["share_local.sh (sh)"]
    class scripts_share_local_sh mod;
    scripts_e2e_webseed_rotation_sh["e2e_webseed_rotation.sh (sh)"]
    class scripts_e2e_webseed_rotation_sh mod;
    scripts_e2e_browser_sh["e2e_browser.sh (sh)"]
    class scripts_e2e_browser_sh mod;
    scripts_e2e_local_sh["e2e_local.sh (sh)"]
    class scripts_e2e_local_sh mod;
    cli_src_anna_cli_pure_py["pure.py (py)"]
    class cli_src_anna_cli_pure_py mod;
    scripts_demo_f0_sh["demo_f0.sh (sh)"]
    class scripts_demo_f0_sh mod;
    scripts_e2e_ipfs_mirror_local_sh["e2e_ipfs_mirror_local.sh (sh)"]
    class scripts_e2e_ipfs_mirror_local_sh mod;
    scripts_e2e_webseed_swap_local_sh["e2e_webseed_swap_local.sh (sh)"]
    class scripts_e2e_webseed_swap_local_sh mod;
    scripts_resilient_tracker_sh["resilient_tracker.sh (sh)"]
    class scripts_resilient_tracker_sh mod;
    deploy_cloudflared_tunnel_sh["cloudflared_tunnel.sh (sh)"]
    class deploy_cloudflared_tunnel_sh mod;
    scripts_e2e_bootstrap_index_sh["e2e_bootstrap_index.sh (sh)"]
    class scripts_e2e_bootstrap_index_sh mod;
    scripts_e2e_webseed_retry_local_sh["e2e_webseed_retry_local.sh (sh)"]
    class scripts_e2e_webseed_retry_local_sh mod;
    deploy_install_cloudflared_sh["install_cloudflared.sh (sh)"]
    class deploy_install_cloudflared_sh mod;
    deploy_install_kubo_sh["install_kubo.sh (sh)"]
    class deploy_install_kubo_sh mod;
    deploy_ipfs_mirror_sh["ipfs_mirror.sh (sh)"]
    class deploy_ipfs_mirror_sh mod;
    scripts_interop_crypto_sh["interop_crypto.sh (sh)"]
    class scripts_interop_crypto_sh mod;
    scripts_interop_torrent_sh["interop_torrent.sh (sh)"]
    class scripts_interop_torrent_sh mod;
    scripts_onion_up_sh["onion_up.sh (sh)"]
    class scripts_onion_up_sh mod;
    scripts_sandbox_sh["sandbox.sh (sh)"]
    class scripts_sandbox_sh mod;
    end
    web_e2e_private_spec_ts ~~~ contracts_lib_forge_std_scripts_vm_py
    web_e2e_transfer_spec_ts ~~~ cli_tests_test_crypto_py
    web_e2e_daemon_spec_ts ~~~ scripts_mutants_py
    web_src_lib_private_fetch_node_js ~~~ cli_tests_test_catalog_py
    indexer_test_worker_test_ts ~~~ cli_tests_test_vectors_py
    web_src_lib_private_fetch_d_ts ~~~ web_src_main_tsx
    contracts_lib_forge_std_scripts_vm_py ~~~ web_vite_config_ts
    cli_tests_test_crypto_py ~~~ cli_tests_test_chain_py
    scripts_mutants_py ~~~ cli_tests_test_publish_bdd_py
    cli_tests_test_catalog_py ~~~ cli_tests_test_encryption_bdd_py
    cli_tests_test_vectors_py ~~~ cli_tests_test_magnet_py
    web_src_main_tsx ~~~ scripts_check_no_rce_py
    web_vite_config_ts ~~~ cli_tests_test_events_py
    cli_tests_test_chain_py ~~~ cli_tests_test_index_py
    cli_tests_test_publish_bdd_py ~~~ cli_tests_test_bridge_py
    cli_tests_test_encryption_bdd_py ~~~ web_src_lib_private_fetch_opfs_d_ts
    cli_tests_test_magnet_py ~~~ web_playwright_config_ts
    scripts_check_no_rce_py ~~~ cli_tests_test_abi_py
    cli_tests_test_events_py ~~~ cli_tests_test_laws_py
    cli_tests_test_index_py ~~~ cli_src_anna_cli___init___py
    cli_tests_test_bridge_py ~~~ scripts_share_local_sh
    web_src_lib_private_fetch_opfs_d_ts ~~~ scripts_e2e_webseed_rotation_sh
    web_playwright_config_ts ~~~ scripts_e2e_browser_sh
    cli_tests_test_abi_py ~~~ scripts_e2e_local_sh
    cli_tests_test_laws_py ~~~ scripts_demo_f0_sh
    cli_src_anna_cli___init___py ~~~ scripts_e2e_ipfs_mirror_local_sh
    scripts_share_local_sh ~~~ scripts_e2e_webseed_swap_local_sh
    scripts_e2e_webseed_rotation_sh ~~~ scripts_resilient_tracker_sh
    scripts_e2e_browser_sh ~~~ deploy_cloudflared_tunnel_sh
    scripts_e2e_local_sh ~~~ scripts_e2e_bootstrap_index_sh
    scripts_demo_f0_sh ~~~ scripts_e2e_webseed_retry_local_sh
    scripts_e2e_ipfs_mirror_local_sh ~~~ deploy_install_cloudflared_sh
    scripts_e2e_webseed_swap_local_sh ~~~ deploy_install_kubo_sh
    scripts_resilient_tracker_sh ~~~ deploy_ipfs_mirror_sh
    deploy_cloudflared_tunnel_sh ~~~ scripts_interop_crypto_sh
    scripts_e2e_bootstrap_index_sh ~~~ scripts_interop_torrent_sh
    scripts_e2e_webseed_retry_local_sh ~~~ scripts_onion_up_sh
    deploy_install_cloudflared_sh ~~~ scripts_sandbox_sh
    gateway_src_index_ts ~~~ gateway_src_ui_ts
    gateway_test_catalog_test_ts ~~~ gateway_src_catalog_ts
    gateway_test_tracker_test_ts ~~~ gateway_src_tracker_ts
    gateway_test_tracker_protocol_test_ts ~~~ gateway_src_bridge_ts
    gateway_test_bridge_test_ts ~~~ gateway_src_tracker_protocol_ts
    gateway_test_entries_test_ts ~~~ gateway_src_abi_ts
    gateway_src_ui_ts ~~~ gateway_test_ui_test_ts
    gateway_src_catalog_ts ~~~ gateway_src_entries_ts
    gateway_src_tracker_ts ~~~ gateway_test_ens_test_ts
    gateway_src_bridge_ts ~~~ gateway_src_ens_ts
    gateway_src_tracker_protocol_ts ~~~ gateway_src_chain_ts
    web_src_lib_crypto_ts ~~~ web_test_interop_test_ts
    web_src_components_DownloadPanel_tsx ~~~ web_src_lib_files_ts
    web_test_crypto_test_ts ~~~ web_src_lib_storage_ts
    web_src_lib_torrent_ts ~~~ cli_tests_test_seed_py
    web_src_components_IdentityPanel_tsx ~~~ cli_src_anna_cli_seed_py
    cli_src_anna_cli_main_py ~~~ cli_src_anna_cli_crypto_py
    cli_tests_test_cli_py ~~~ cli_src_anna_cli_ipfs_py
    cli_tests_test_ipfs_py ~~~ cli_src_anna_cli_ann1_py
    cli_src_anna_cli_chain_py ~~~ cli_src_anna_cli_events_py
    cli_tests_test_ann1_py ~~~ cli_src_anna_cli_rpc_py
    cli_src_anna_cli_catalog_py ~~~ cli_src_anna_cli_index_py
    cli_src_anna_cli_crypto_py ~~~ cli_src_anna_cli_magnet_py
    cli_src_anna_cli_ipfs_py ~~~ cli_src_anna_cli_abi_py
    cli_src_anna_cli_ann1_py ~~~ cli_tests_test_completions_py
    cli_src_anna_cli_events_py ~~~ cli_src_anna_cli_completions_py
    cli_src_anna_cli_rpc_py ~~~ cli_tests_test_keccak_py
    cli_src_anna_cli_index_py ~~~ cli_src_anna_cli_keccak_py
    cli_src_anna_cli_magnet_py ~~~ cli_src_anna_cli_pure_py
    web_src_components_CollectionsPanel_tsx ~~~ web_src_App_tsx
    web_src_components_SeedPanel_tsx ~~~ web_src_lib_magnet_ts
    web_src_components_CatalogPanel_tsx ~~~ web_src_lib_wallet_ts
    web_test_magnet_test_ts ~~~ web_src_lib_gateway_ts
    web_test_gateway_test_ts ~~~ web_src_lib_config_ts
    web_src_components_IndexBrowser_tsx ~~~ web_src_lib_useWallet_ts
    web_src_App_tsx ~~~ web_src_components_WalletBar_tsx
    web_src_lib_magnet_ts ~~~ web_src_lib_contracts_ts
    cli_tests_test_aa_torrents_py ~~~ cli_src_anna_cli_config_py
    cli_src_anna_cli_aa_torrents_py ~~~ cli_src_anna_cli_bridge_py
    cli_src_anna_cli_node_py ~~~ cli_tests_test_doctor_py
    cli_src_anna_cli_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_bridge_py
    cli_src_anna_cli_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_config_py
    cli_src_anna_cli_abi_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_src_anna_cli_chain_py -- resolved_imports --> cli_src_anna_cli_abi_py
    cli_src_anna_cli_chain_py -- resolved_imports --> cli_src_anna_cli_rpc_py
    cli_src_anna_cli_doctor_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_src_anna_cli_doctor_py -- resolved_imports --> cli_src_anna_cli_node_py
    cli_src_anna_cli_events_py -- resolved_imports --> cli_src_anna_cli_abi_py
    cli_src_anna_cli_events_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_src_anna_cli_index_py -- resolved_imports --> cli_src_anna_cli_pure_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_abi_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_ann1_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_bridge_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_catalog_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_chain_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_config_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_crypto_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_doctor_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_events_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_index_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_magnet_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_node_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_pure_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_rpc_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_seed_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_seed_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_torrent_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_completions_py
    cli_src_anna_cli_main_py -- resolved_imports --> cli_src_anna_cli_node_py
    cli_src_anna_cli_node_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_src_anna_cli_torrent_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_aa_torrents_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_ann1_py -- resolved_imports --> cli_src_anna_cli_ann1_py
    cli_tests_test_bencode_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_cli_py -- resolved_imports --> cli_src_anna_cli_rpc_py
    cli_tests_test_completions_py -- resolved_imports --> cli_src_anna_cli_completions_py
    cli_tests_test_config_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_doctor_py -- resolved_imports --> cli_src_anna_cli_doctor_py
    cli_tests_test_ipfs_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_tests_test_ipfs_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_tests_test_ipfs_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_tests_test_ipfs_py -- resolved_imports --> cli_src_anna_cli_ipfs_py
    cli_tests_test_keccak_py -- resolved_imports --> cli_src_anna_cli_keccak_py
    cli_tests_test_node_py -- resolved_imports --> cli_src_anna_cli_aa_torrents_py
    cli_tests_test_node_py -- resolved_imports --> cli_src_anna_cli_node_py
    cli_tests_test_node_py -- resolved_imports --> cli_src_anna_cli_node_py
    cli_tests_test_seed_py -- resolved_imports --> cli_src_anna_cli_seed_py
    cli_tests_test_torrent_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_torrent_py -- resolved_imports --> cli_src_anna_cli_bencode_py
    cli_tests_test_transport_py -- resolved_imports --> cli_src_anna_cli_transport_py
    gateway_src_bridge_ts -- resolved_imports --> gateway_src_abi_ts
    gateway_src_bridge_ts -- resolved_imports --> gateway_src_entries_ts
    gateway_src_entries_ts -- resolved_imports --> gateway_src_abi_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_abi_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_bridge_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_catalog_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_chain_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_ens_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_entries_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_tracker_protocol_ts
    gateway_src_index_ts -- resolved_imports --> gateway_src_ui_ts
    gateway_src_tracker_ts -- resolved_imports --> gateway_src_tracker_protocol_ts
    gateway_test_bridge_test_ts -- resolved_imports --> gateway_src_bridge_ts
    gateway_test_catalog_test_ts -- resolved_imports --> gateway_src_catalog_ts
    gateway_test_ens_test_ts -- resolved_imports --> gateway_src_ens_ts
    gateway_test_entries_test_ts -- resolved_imports --> gateway_src_entries_ts
    gateway_test_tracker_protocol_test_ts -- resolved_imports --> gateway_src_tracker_protocol_ts
    gateway_test_tracker_test_ts -- resolved_imports --> gateway_src_tracker_ts
    gateway_test_ui_test_ts -- resolved_imports --> gateway_src_ui_ts
    indexer_src_scan_ts -- resolved_imports --> indexer_src_events_ts
    indexer_src_worker_ts -- resolved_imports --> indexer_src_scan_ts
    indexer_test_events_test_ts -- resolved_imports --> indexer_src_events_ts
    indexer_test_scan_test_ts -- resolved_imports --> indexer_src_scan_ts
    web_src_App_tsx -- resolved_imports --> web_src_components_CatalogPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_CollectionsPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_DownloadPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_IdentityPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_IndexBrowser_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_PrivatePanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_SeedPanel_tsx
    web_src_App_tsx -- resolved_imports --> web_src_components_WalletBar_tsx
    web_src_App_tsx -- resolved_imports --> web_src_lib_useWallet_ts
    web_src_App_tsx -- resolved_imports --> web_src_lib_useWallet_ts
    web_src_components_CatalogPanel_tsx -- resolved_imports --> web_src_lib_config_ts
    web_src_components_CatalogPanel_tsx -- resolved_imports --> web_src_lib_gateway_ts
    web_src_components_CatalogPanel_tsx -- resolved_imports --> web_src_lib_magnet_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_config_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_contracts_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_gateway_ts
    web_src_components_CollectionsPanel_tsx -- resolved_imports --> web_src_lib_wallet_ts
    ext_importlib_metadata["importlib.metadata"]
    class ext_importlib_metadata ext;
    cli_src_anna_cli___init___py -.->|imports| ext_importlib_metadata
    ext___future__["__future__"]
    class ext___future__ ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext___future__
    ext_gzip["gzip"]
    class ext_gzip ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_gzip
    ext_hashlib["hashlib"]
    class ext_hashlib ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_hashlib
    ext_io["io"]
    class ext_io ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_io
    ext_json["json"]
    class ext_json ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_json
    ext_os["os"]
    class ext_os ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_os
    ext_sqlite3["sqlite3"]
    class ext_sqlite3 ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_sqlite3
    ext_sys["sys"]
    class ext_sys ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_sys
    ext_zlib["zlib"]
    class ext_zlib ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_zlib
    ext_dataclasses["dataclasses"]
    class ext_dataclasses ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_dataclasses
    ext_pathlib["pathlib"]
    class ext_pathlib ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_pathlib
    ext_typing["typing"]
    class ext_typing ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_typing
    ext_urllib_error["urllib.error"]
    class ext_urllib_error ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_urllib_error
    ext_urllib_request["urllib.request"]
    class ext_urllib_request ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_urllib_request
    ext_bridge["bridge"]
    class ext_bridge ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_bridge
    ext_config["config"]
    class ext_config ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_config
    ext_compression["compression"]
    class ext_compression ext;
    cli_src_anna_cli_aa_torrents_py -.->|imports| ext_compression
    cli_src_anna_cli_abi_py -.->|imports| ext___future__
    ext_keccak["keccak"]
    class ext_keccak ext;
    cli_src_anna_cli_abi_py -.->|imports| ext_keccak
    cli_src_anna_cli_ann1_py -.->|imports| ext___future__
    cli_src_anna_cli_ann1_py -.->|imports| ext_json
    cli_src_anna_cli_ann1_py -.->|imports| ext_pathlib
    ext_base64["base64"]
    class ext_base64 ext;
    cli_src_anna_cli_ann1_py -.->|imports| ext_base64
    ext_cryptography_hazmat_primitives_ciphers_aead["cryptography.hazmat.primitives.ciphers.aead"]
    class ext_cryptography_hazmat_primitives_ciphers_aead ext;
    cli_src_anna_cli_ann1_py -.->|imports| ext_cryptography_hazmat_primitives_ciphers_aead
    ext_cryptography_hazmat_primitives["cryptography.hazmat.primitives"]
    class ext_cryptography_hazmat_primitives ext;
    cli_src_anna_cli_ann1_py -.->|imports| ext_cryptography_hazmat_primitives
    ext_cryptography_hazmat_primitives_kdf_hkdf["cryptography.hazmat.primitives.kdf.hkdf"]
    class ext_cryptography_hazmat_primitives_kdf_hkdf ext;
    cli_src_anna_cli_ann1_py -.->|imports| ext_cryptography_hazmat_primitives_kdf_hkdf
    cli_src_anna_cli_bencode_py -.->|imports| ext___future__
    cli_src_anna_cli_bridge_py -.->|imports| ext___future__
    ext_re["re"]
    class ext_re ext;
    cli_src_anna_cli_bridge_py -.->|imports| ext_re
```

---

## UML Class Diagram

Auto-generated Mermaid class diagrams from parsed class-level symbols, split into groups of at most 6 classes so each diagram stays readable. Per-module class diagrams with exact members live in `readmenator-apidocs/modules/`.

#### `cli/src/anna_cli/aa_torrents.py`, `cli/src/anna_cli/ann1.py`, `cli/src/anna_cli/bencode.py`

```mermaid
classDiagram
  direction LR
  class aa_torrents_py_TorrentsError {
    <<class>>
    +cache_dir()
    +torrents_json_path()
    +offsets_index_path()
    +sync_torrents()
    +load_torrents(path)
    +_iter_lines(source)
    +parse_record(payload)
    +build_index(source, db_path)
    +lookup(md5)
    +print_matches(matches, out)
  }
  class aa_torrents_py_TorrentInfo {
    <<class>>
    +cache_dir()
    +torrents_json_path()
    +offsets_index_path()
    +sync_torrents()
    +load_torrents(path)
    +_iter_lines(source)
    +parse_record(payload)
    +build_index(source, db_path)
    +lookup(md5)
    +print_matches(matches, out)
  }
  class aa_torrents_py_TorrentMatch {
    <<class>>
    +cache_dir()
    +torrents_json_path()
    +offsets_index_path()
    +sync_torrents()
    +load_torrents(path)
    +_iter_lines(source)
    +parse_record(payload)
    +build_index(source, db_path)
    +lookup(md5)
    +print_matches(matches, out)
  }
  class aa_torrents_py_ExtractedFile {
    <<class>>
    +cache_dir()
    +torrents_json_path()
    +offsets_index_path()
    +sync_torrents()
    +load_torrents(path)
    +_iter_lines(source)
    +parse_record(payload)
    +build_index(source, db_path)
    +lookup(md5)
    +print_matches(matches, out)
  }
  class ann1_py_Ann1Error {
    <<class>>
    +_aesgcm()
    +_hkdf()
    +key_from_b64url(value)
    +derive_key(master, label)
    +_nonce(base, index)
    +decrypt_bytes(data, key)
    +decrypt_file(src, dst, master, label)
    +_decrypt_file_into(src, dst, key)
    +_safe_component(part)
    +decrypt_share(in_dir, out_dir, master, keep_blobs)
  }
  class bencode_py_BencodeError {
    <<class>>
    +encode(value)
    +decode(data)
    +_decode(data, offset)
  }
```

#### `cli/src/anna_cli/bridge.py`, `cli/src/anna_cli/catalog.py`, `cli/src/anna_cli/chain.py`, `cli/src/anna_cli/config.py`

```mermaid
classDiagram
  direction LR
  class bridge_py_BridgeError {
    <<class>>
    +normalize_md5(value)
    +with_md5(metadata_cid, md5)
    +md5_from_metadata_cid(metadata_cid)
  }
  class catalog_py_CatalogError {
    <<class>>
    +normalize_query(query)
    +normalize_limit(limit)
    +normalize_offset(offset)
    +_base_params(dataset, config, split)
    +catalog_url(query)
    +md5_filter_url(md5)
    +_request_json(url)
    +_text(row, name)
    +_integer(row, name)
    +_as_int(value)
  }
  class catalog_py_CatalogRecord {
    <<class>>
    +normalize_query(query)
    +normalize_limit(limit)
    +normalize_offset(offset)
    +_base_params(dataset, config, split)
    +catalog_url(query)
    +md5_filter_url(md5)
    +_request_json(url)
    +_text(row, name)
    +_integer(row, name)
    +_as_int(value)
  }
  class catalog_py_ArchiveMatch {
    <<class>>
    +normalize_query(query)
    +normalize_limit(limit)
    +normalize_offset(offset)
    +_base_params(dataset, config, split)
    +catalog_url(query)
    +md5_filter_url(md5)
    +_request_json(url)
    +_text(row, name)
    +_integer(row, name)
    +_as_int(value)
  }
  class chain_py_ChainError {
    <<class>>
    +load_key(env)
    +address_of(private_key)
    +wait_receipt(rpc, tx_hash, timeout, confirmations, finalized)
    +build_transaction(rpc, private_key, to, data, value)
    +sign_transaction(private_key, transaction)
    +broadcast_raw(rpc, raw, confirm, confirmations, finalized)
    +_send(rpc, private_key, to, data, value, confirm, confirmations)
    +send_call(rpc, private_key, to, signature)
    +sign_call(rpc, private_key, to, signature)
    +send_value(rpc, private_key, to, amount_wei, confirm)
  }
  class config_py_Config {
    <<class>>
    +config_path()
    +load_config(path)
    +text(name)
  }
```

#### `cli/src/anna_cli/crypto.py`, `cli/src/anna_cli/doctor.py`, `cli/src/anna_cli/index.py`, `cli/src/anna_cli/ipfs.py`, `cli/src/anna_cli/magnet.py`

```mermaid
classDiagram
  direction LR
  class crypto_py_CryptoUnavailable {
    <<class>>
    +_require()
    +b64e(raw)
    +b64d(text)
    +generate_identity()
    +public_key_of(identity)
    +secret_key_of(identity)
    +hkdf_sha256(ikm, salt, info, length)
    +aes_gcm_encrypt(key, nonce, data, aad)
    +aes_gcm_decrypt(key, nonce, data, aad)
    +_derive(shared_secret, kem_ciphertext)
  }
  class doctor_py_Check {
    <<class>>
    +check_python(minimum)
    +check_optional(module, extra)
    +check_secret(path)
    +check_cache(path)
    +check_rpc(url, rpc_factory)
    +run_checks(rpc_url, rpc_factory)
  }
  class index_py_Index {
    <<class>>
    +apply_event(index, event)
    +dedupe_events(events)
    +merge_events(events)
    +reputation(index)
    +to_json(index)
    +bucket(address)
  }
  class ipfs_py_IpfsError {
    <<class>>
    +expected_raw_cid_v1(data)
    +_post(url, body, headers, timeout)
    +cat_file(api, cid, timeout)
    +cat_from_apis(apis, cid, timeout)
    +add_file(api, path, timeout, pin, verify)
    +add_to_apis(apis, path, timeout, pin, verify)
  }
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
```

#### `cli/src/anna_cli/node.py`

```mermaid
classDiagram
  direction LR
  class node_py_NodeError {
    <<class>>
    +parse_size(value)
    +format_size(value)
    +default_dir()
    +_validate_node_id(value)
    +identity_path(directory)
    +manifest_path(directory)
    +init_node(directory, quota)
    +load_identity(directory)
    +load_nodes(path)
    +_unit(node_id, key)
  }
  class node_py_NodeIdentity {
    <<class>>
    +parse_size(value)
    +format_size(value)
    +default_dir()
    +_validate_node_id(value)
    +identity_path(directory)
    +manifest_path(directory)
    +init_node(directory, quota)
    +load_identity(directory)
    +load_nodes(path)
    +_unit(node_id, key)
  }
  class node_py_NodeSpec {
    <<class>>
    +parse_size(value)
    +format_size(value)
    +default_dir()
    +_validate_node_id(value)
    +identity_path(directory)
    +manifest_path(directory)
    +init_node(directory, quota)
    +load_identity(directory)
    +load_nodes(path)
    +_unit(node_id, key)
  }
  class node_py_Assignment {
    <<class>>
    +parse_size(value)
    +format_size(value)
    +default_dir()
    +_validate_node_id(value)
    +identity_path(directory)
    +manifest_path(directory)
    +init_node(directory, quota)
    +load_identity(directory)
    +load_nodes(path)
    +_unit(node_id, key)
  }
  class node_py_NodeRequestHandler {
    <<class>>
    +parse_size(value)
    +format_size(value)
    +default_dir()
    +_validate_node_id(value)
    +identity_path(directory)
    +manifest_path(directory)
    +init_node(directory, quota)
    +load_identity(directory)
    +load_nodes(path)
    +_unit(node_id, key)
  }
```

#### `cli/src/anna_cli/rpc.py`, `cli/src/anna_cli/seed.py`, `cli/src/anna_cli/torrent.py`

```mermaid
classDiagram
  direction LR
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
    +make_seed_session(settings)
    +resume_file(resume_dir, info_hash)
    +seed_persistent(torrent_bytes, save_path, resume_dir, settings, poll, iterations)
  }
  class torrent_py_TorrentError {
    <<class>>
    +is_local_url(url)
    +build_magnet(info_hash, name, trackers, webseeds)
    +choose_piece_length(total)
    +collect_files(root)
    +_hash_pieces(root, files, piece_length)
    +create_torrent(path)
  }
  class torrent_py_TorrentFile {
    <<class>>
    +is_local_url(url)
    +build_magnet(info_hash, name, trackers, webseeds)
    +choose_piece_length(total)
    +collect_files(root)
    +_hash_pieces(root, files, piece_length)
    +create_torrent(path)
  }
  class torrent_py_CreatedTorrent {
    <<class>>
    +is_local_url(url)
    +build_magnet(info_hash, name, trackers, webseeds)
    +choose_piece_length(total)
    +collect_files(root)
    +_hash_pieces(root, files, piece_length)
    +create_torrent(path)
  }
```

#### `cli/src/anna_cli/transport.py`

```mermaid
classDiagram
  direction LR
  class transport_py_TransportError {
    <<class>>
    +dial(self, host, port)
    +__init__(self, timeout)
    +dial(self, host, port)
    +__init__(self, sam_host, sam_port, session_id, destination, timeout)
    +_exchange(self, sock, line)
    +_connect(self)
    +_ensure_session(self)
    +dial(self, host, port)
  }
  class transport_py_Transport {
    <<class>>
    +dial(self, host, port)
    +__init__(self, timeout)
    +dial(self, host, port)
    +__init__(self, sam_host, sam_port, session_id, destination, timeout)
    +_exchange(self, sock, line)
    +_connect(self)
    +_ensure_session(self)
    +dial(self, host, port)
  }
  class transport_py_ClearnetTransport {
    <<class>>
    +dial(self, host, port)
    +__init__(self, timeout)
    +dial(self, host, port)
    +__init__(self, sam_host, sam_port, session_id, destination, timeout)
    +_exchange(self, sock, line)
    +_connect(self)
    +_ensure_session(self)
    +dial(self, host, port)
  }
  class transport_py_SamTransport {
    <<class>>
    +dial(self, host, port)
    +__init__(self, timeout)
    +dial(self, host, port)
    +__init__(self, sam_host, sam_port, session_id, destination, timeout)
    +_exchange(self, sock, line)
    +_connect(self)
    +_ensure_session(self)
    +dial(self, host, port)
  }
```

#### `cli/tests/test_chain.py`

```mermaid
classDiagram
  direction LR
  class test_chain_py_ReceiptRpc {
    <<class>>
    +test_wait_receipt_with_confirmations()
    +test_wait_receipt_reverted()
    +test_build_transaction_eip1559()
    +test_build_transaction_legacy()
    +test_sign_transaction_binds_chain_id()
    +test_broadcast_raw_without_confirm()
    +test_wait_receipt_waits_for_finalized()
    +__init__(self, head)
    +call(self, method, params)
    +block_number(self)
  }
  class test_chain_py_RevertedRpc {
    <<class>>
    +test_wait_receipt_with_confirmations()
    +test_wait_receipt_reverted()
    +test_build_transaction_eip1559()
    +test_build_transaction_legacy()
    +test_sign_transaction_binds_chain_id()
    +test_broadcast_raw_without_confirm()
    +test_wait_receipt_waits_for_finalized()
    +__init__(self, head)
    +call(self, method, params)
    +block_number(self)
  }
  class test_chain_py_TxRpc {
    <<class>>
    +test_wait_receipt_with_confirmations()
    +test_wait_receipt_reverted()
    +test_build_transaction_eip1559()
    +test_build_transaction_legacy()
    +test_sign_transaction_binds_chain_id()
    +test_broadcast_raw_without_confirm()
    +test_wait_receipt_waits_for_finalized()
    +__init__(self, head)
    +call(self, method, params)
    +block_number(self)
  }
  class test_chain_py_BroadcastRpc {
    <<class>>
    +test_wait_receipt_with_confirmations()
    +test_wait_receipt_reverted()
    +test_build_transaction_eip1559()
    +test_build_transaction_legacy()
    +test_sign_transaction_binds_chain_id()
    +test_broadcast_raw_without_confirm()
    +test_wait_receipt_waits_for_finalized()
    +__init__(self, head)
    +call(self, method, params)
    +block_number(self)
  }
  class test_chain_py_FinalizedRpc {
    <<class>>
    +test_wait_receipt_with_confirmations()
    +test_wait_receipt_reverted()
    +test_build_transaction_eip1559()
    +test_build_transaction_legacy()
    +test_sign_transaction_binds_chain_id()
    +test_broadcast_raw_without_confirm()
    +test_wait_receipt_waits_for_finalized()
    +__init__(self, head)
    +call(self, method, params)
    +block_number(self)
  }
```

#### `cli/tests/test_cli.py`, `cli/tests/test_doctor.py`, `cli/tests/test_ipfs.py`

```mermaid
classDiagram
  direction LR
  class test_cli_py_FakeRpc {
    <<class>>
    +test_magnet_command(capsys)
    +test_magnet_json(capsys)
    +test_invalid_magnet_returns_error(capsys)
    +test_publish_dry_run_prints_calldata(capsys)
    +test_index_without_addresses_fails(capsys)
    +test_keys_encrypt_decrypt_roundtrip(tmp_path)
    +test_keys_generate_refuses_overwrite(tmp_path)
    +test_torrent_create_writes_outputs(tmp_path, capsys)
    +test_torrent_create_warns_on_local_tracker(tmp_path, capsys)
    +test_publish_update_dry_run_uses_update_metadata(capsys)
  }
  class test_cli_py_FakeRpc {
    <<class>>
    +test_magnet_command(capsys)
    +test_magnet_json(capsys)
    +test_invalid_magnet_returns_error(capsys)
    +test_publish_dry_run_prints_calldata(capsys)
    +test_index_without_addresses_fails(capsys)
    +test_keys_encrypt_decrypt_roundtrip(tmp_path)
    +test_keys_generate_refuses_overwrite(tmp_path)
    +test_torrent_create_writes_outputs(tmp_path, capsys)
    +test_torrent_create_warns_on_local_tracker(tmp_path, capsys)
    +test_publish_update_dry_run_uses_update_metadata(capsys)
  }
  class test_cli_py_FakeRpc {
    <<class>>
    +test_magnet_command(capsys)
    +test_magnet_json(capsys)
    +test_invalid_magnet_returns_error(capsys)
    +test_publish_dry_run_prints_calldata(capsys)
    +test_index_without_addresses_fails(capsys)
    +test_keys_encrypt_decrypt_roundtrip(tmp_path)
    +test_keys_generate_refuses_overwrite(tmp_path)
    +test_torrent_create_writes_outputs(tmp_path, capsys)
    +test_torrent_create_warns_on_local_tracker(tmp_path, capsys)
    +test_publish_update_dry_run_uses_update_metadata(capsys)
  }
  class test_doctor_py_Good {
    <<class>>
    +test_python_check()
    +test_secret_permissions(tmp_path)
    +test_cache_check(tmp_path, monkeypatch)
    +test_rpc_check()
    +test_run_checks_with_rpc(tmp_path, monkeypatch)
    +block_number(self)
    +block_number(self)
  }
  class test_doctor_py_Bad {
    <<class>>
    +test_python_check()
    +test_secret_permissions(tmp_path)
    +test_cache_check(tmp_path, monkeypatch)
    +test_rpc_check()
    +test_run_checks_with_rpc(tmp_path, monkeypatch)
    +block_number(self)
    +block_number(self)
  }
  class test_ipfs_py__Handler {
    <<class>>
    +ipfs_server()
    +api(server)
    +test_expected_raw_cid_v1_structure()
    +test_add_file_verifies_cid(tmp_path, ipfs_server)
    +test_add_file_rejects_wrong_cid(tmp_path, ipfs_server)
    +test_add_file_can_skip_verification(tmp_path, ipfs_server)
    +test_cat_from_apis_falls_back(ipfs_server)
    +test_cat_from_apis_reports_failures(ipfs_server)
    +test_add_to_apis_requires_agreement(tmp_path, ipfs_server)
    +test_add_to_apis_rejects_disagreement(tmp_path, ipfs_server)
  }
```

#### `cli/tests/test_seed.py`, `cli/tests/test_transport.py`

```mermaid
classDiagram
  direction LR
  class test_seed_py_SaveAlert {
    <<class>>
    +fake_lt()
    +test_seed_persistent_writes_resume(tmp_path, monkeypatch)
    +test_seed_persistent_reloads_resume(tmp_path, monkeypatch)
    +__init__(self, params)
    +__init__(self, settings)
    +add_torrent(self, params)
    +pop_alerts(self)
    +pause(self)
    +save_resume_data(self)
  }
  class test_seed_py_Session {
    <<class>>
    +fake_lt()
    +test_seed_persistent_writes_resume(tmp_path, monkeypatch)
    +test_seed_persistent_reloads_resume(tmp_path, monkeypatch)
    +__init__(self, params)
    +__init__(self, settings)
    +add_torrent(self, params)
    +pop_alerts(self)
    +pause(self)
    +save_resume_data(self)
  }
  class test_seed_py_Handle {
    <<class>>
    +fake_lt()
    +test_seed_persistent_writes_resume(tmp_path, monkeypatch)
    +test_seed_persistent_reloads_resume(tmp_path, monkeypatch)
    +__init__(self, params)
    +__init__(self, settings)
    +add_torrent(self, params)
    +pop_alerts(self)
    +pause(self)
    +save_resume_data(self)
  }
  class test_transport_py_FakeSam {
    <<class>>
    +test_sam_transport_dials_through_bridge()
    +test_sam_transport_reports_rejection()
    +__init__(self)
    +port(self)
    +__enter__(self)
    +__exit__(self)
    +handle(self)
  }
  class test_transport_py_Handler {
    <<class>>
    +test_sam_transport_dials_through_bridge()
    +test_sam_transport_reports_rejection()
    +__init__(self)
    +port(self)
    +__enter__(self)
    +__exit__(self)
    +handle(self)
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

---

## Code Property Graph

Machine-readable Code Property Graph (CPG) in JSON-LD format. This block allows AI agents to parse the full structural graph without additional file reads. Compatible with GraphRAG pipelines.

```json
{"@context": "https://schema.org", "analysis": {"communities": [{"cohesion": 0.774, "id": 0, "label": "cli/src/anna_cli: main", "size": 19}, {"cohesion": 1.0, "id": 1, "label": "gateway/src", "size": 17}, {"cohesion": 0.788, "id": 2, "label": "web/src/lib: gateway", "size": 14}, {"cohesion": 0.65, "id": 3, "label": "web/src/lib: crypto", "size": 11}, {"cohesion": 0.667, "id": 4, "label": "cli/src/anna_cli: node", "size": 9}, {"cohesion": 1.0, "id": 5, "label": "indexer/src", "size": 5}, {"cohesion": 0.75, "id": 6, "label": "cli/src/anna_cli: torrent", "size": 4}, {"cohesion": 0.667, "id": 7, "label": "web/src/lib: private-fetch", "size": 3}, {"cohesion": 1.0, "id": 8, "label": "cli/src/anna_cli: transport", "size": 2}], "god_nodes": [{"node_id": "cli/src/anna_cli/main.py", "score": 43.6}, {"node_id": "web/src/App.tsx", "score": 18.2}, {"node_id": "cli/src/anna_cli/aa_torrents.py", "score": 17.5}, {"node_id": "web/src/lib/config.ts", "score": 16.5}, {"node_id": "gateway/src/index.ts", "score": 16.0}, {"node_id": "web/src/components/DownloadPanel.tsx", "score": 12.5}, {"node_id": "web/src/components/SeedPanel.tsx", "score": 12.3}, {"node_id": "web/src/lib/crypto.ts", "score": 11.5}, {"node_id": "cli/src/anna_cli/node.py", "score": 10.9}, {"node_id": "web/src/lib/gateway.ts", "score": 10.6}], "surprising_connections": [{"hops": 9, "source": "cli/tests/test_bencode.py", "target": "web/src/lib/private-fetch-opfs.js"}, {"hops": 9, "source": "cli/tests/test_bencode.py", "target": "web/src/lib/private-fetch.js"}, {"hops": 9, "source": "cli/tests/test_bencode.py", "target": "web/test/gateway.test.ts"}, {"hops": 9, "source": "cli/tests/test_torrent.py", "target": "web/src/lib/private-fetch-opfs.js"}, {"hops": 9, "source": "cli/tests/test_torrent.py", "target": "web/src/lib/private-fetch.js"}]}, "edges": [{"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/__init__.py", "target": "importlib.metadata"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "gzip"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "io"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "sqlite3"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "zlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "urllib.error"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "bridge"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "compression"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/abi.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/abi.py", "target": "keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "cryptography.hazmat.primitives.ciphers.aead"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "cryptography.hazmat.primitives"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ann1.py", "target": "cryptography.hazmat.primitives.kdf.hkdf"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/bencode.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/bridge.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/bridge.py", "target": "re"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/bridge.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "re"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "urllib.error"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/catalog.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "rpc"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/chain.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/completions.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/completions.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/config.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/config.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/config.py", "target": "tomllib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/config.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/config.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "cryptography.hazmat.primitives"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "cryptography.hazmat.primitives.ciphers.aead"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "cryptography.hazmat.primitives.kdf.hkdf"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/crypto.py", "target": "kyber_py.ml_kem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "importlib.util"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "shutil"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/doctor.py", "target": "node"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/events.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/events.py", "target": "abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/events.py", "target": "keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/index.py", "target": "pure"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/ipfs.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/keccak.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/magnet.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "stat"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "ann1"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "bridge"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "catalog"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "chain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "doctor"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "events"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "index"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "node"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "pure"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "rpc"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "seed"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "seed"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "torrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "completions"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "node"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/main.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "math"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "http.server"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/node.py", "target": "aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "itertools"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "urllib.error"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/rpc.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "time"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/seed.py", "target": "libtorrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "dataclasses"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "urllib.parse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/torrent.py", "target": "bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/transport.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/src/anna_cli/transport.py", "target": "socket"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "gzip"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "io"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "zlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_aa_torrents.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_abi.py", "target": "anna_cli.abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "anna_cli.ann1"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ann1.py", "target": "cryptography.hazmat.primitives.ciphers.aead"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bencode.py", "target": "random"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bencode.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bencode.py", "target": "anna_cli.bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bridge.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_bridge.py", "target": "anna_cli.bridge"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_catalog.py", "target": "io"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_catalog.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_catalog.py", "target": "urllib.error"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_catalog.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_catalog.py", "target": "anna_cli.catalog"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_chain.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_chain.py", "target": "anna_cli.chain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_chain.py", "target": "eth_account"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "io"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "gzip"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "io"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "importlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.chain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.rpc"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_cli.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_completions.py", "target": "anna_cli.completions"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_completions.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_config.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_config.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_config.py", "target": "anna_cli.config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_config.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "copy"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "copy"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "copy"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "copy"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_crypto.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_doctor.py", "target": "anna_cli.doctor"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_encryption_bdd.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_encryption_bdd.py", "target": "pytest_bdd"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_encryption_bdd.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_events.py", "target": "anna_cli.abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_events.py", "target": "anna_cli.events"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_index.py", "target": "anna_cli.index"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_index.py", "target": "anna_cli.index"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "http.server"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "threading"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "anna_cli.ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "anna_cli.ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "anna_cli.ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_ipfs.py", "target": "anna_cli.ipfs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_keccak.py", "target": "anna_cli.keccak"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_laws.py", "target": "testme"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_magnet.py", "target": "base64"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_magnet.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_magnet.py", "target": "anna_cli.magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "anna_cli.aa_torrents"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "anna_cli.node"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "threading"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "urllib.error"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "urllib.request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_node.py", "target": "anna_cli.node"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_publish_bdd.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_publish_bdd.py", "target": "pytest_bdd"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_publish_bdd.py", "target": "anna_cli.main"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_seed.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_seed.py", "target": "types"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_seed.py", "target": "anna_cli.seed"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "hashlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "math"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.magnet"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.torrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "anna_cli.bencode"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_torrent.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_transport.py", "target": "socketserver"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_transport.py", "target": "threading"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_transport.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_transport.py", "target": "anna_cli.transport"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_vectors.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_vectors.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_vectors.py", "target": "pytest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_vectors.py", "target": "anna_cli.crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "cli/tests/test_vectors.py", "target": "kyber_py.ml_kem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "copy"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "json"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "re"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "subprocess"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "enum"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "typing"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "contracts/lib/forge-std/scripts/vm.py", "target": "urllib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/abi.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "infohashes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "getEntry"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "isPublished"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "collectionAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "getCollection"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "roleOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "membersOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/abi.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/bridge.ts", "target": "./abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/bridge.ts", "target": "./entries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "normalizeMd5"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "md5FromMetadataCid"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "indexOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "normalizeMd5"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "parseMd5List"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "normalizeMd5"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "add"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "groupEntriesByMd5"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "md5FromMetadataCid"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "availabilityFor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "registrySnapshot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/bridge.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "normalizeCatalogQuery"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "normalizeCatalogLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "normalizeCatalogOffset"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "trunc"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "catalogUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "normalizeCatalogQuery"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "integer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "isFinite"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "trunc"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "parseCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "isArray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "integer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "integer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "fetchCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "fetchImpl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "parseCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "catalogTtl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/catalog.ts", "target": "isFinite"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/chain.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "createPublicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "cacheTtl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/chain.ts", "target": "isFinite"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/ens.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/ens.ts", "target": "viem/chains"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/ens.ts", "target": "viem/ens"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "normalizeEnsName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "normalize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "resolveGatewayUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "createPublicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ens.ts", "target": "getEnsText"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/entries.ts", "target": "./abi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "normalizeLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "filterEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "some"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "includes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "all"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/entries.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "hono"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "hono/cors"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./abi"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./bridge"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./cache"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./catalog"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./chain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./ens"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./entries"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./tracker-protocol"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/index.ts", "target": "./ui"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "use"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "next"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "use"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "next"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "cors"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "html"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "body"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "body"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "query"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "makeCache"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "param"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeCatalogQuery"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeCatalogOffset"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeCatalogLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "makeCache"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "fetchCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "parseMd5List"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "makeCache"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "registrySnapshot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeLimit"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "param"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "param"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "publicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "readContract"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "all"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "normalizeEnsName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "makeCache"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "resolveGatewayUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "header"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "notFound"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "onError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/index.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "signal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "signal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "signal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "text"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "isFinite"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "peerOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker-protocol.ts", "target": "isOriginAllowed"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/src/tracker.ts", "target": "./tracker-protocol"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "constructor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "acceptWebSocket"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "getWebSockets"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "peerIdOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "infoHashOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "serializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "infoHashOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "chooseTargets"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "peerIdOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "forEach"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "webSocketClose"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "peerIdOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "attachmentOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "infoHashOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "attachmentOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "attachmentOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "deserializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/tracker.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "media"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "getElementById"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "cell"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "magnetFor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "encodeURIComponent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "short"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "replaceChildren"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "magnetFor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "addEventListener"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/src/ui.ts", "target": "load"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/bridge.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/bridge.test.ts", "target": "../src/bridge"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "groupEntriesByMd5"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "registrySnapshot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/bridge.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/catalog.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/catalog.test.ts", "target": "../src/catalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "catalogUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "catalogUrl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "parseCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "parseCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "fetchCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "fetchCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/catalog.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ens.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ens.test.ts", "target": "../src/ens"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ens.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/entries.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/entries.test.ts", "target": "../src/entries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "fetchEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/entries.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker-protocol.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker-protocol.test.ts", "target": "../src/tracker-protocol"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "parseTrackerMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "each"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "chooseTargets"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker-protocol.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/tracker.test.ts", "target": "../src/tracker"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "send"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "serializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "deserializeAttachment"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "asSocket"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "makeRoom"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "announce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "webSocketMessage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/tracker.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ui.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "gateway/test/ui.test.ts", "target": "../src/ui"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "gateway/test/ui.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/events.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "base"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeRegistryLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeEventLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "base"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeCollectionsLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "decodeEventLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "base"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "fromDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "localeCompare"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "values"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "localeCompare"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "bucket"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/events.ts", "target": "bucket"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/scan.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/scan.ts", "target": "./events"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getBlockNumber"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getChainId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getLogs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "viemScanClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "createPublicClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getChainId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getLogs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getBlockNumber"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "fromDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "all"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "getLogs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "decodeRegistryLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "decodeCollectionsLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/scan.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/src/worker.ts", "target": "./scan"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "scheduled"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "waitUntil"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "then"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "log"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/src/worker.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/events.test.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/events.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/events.test.ts", "target": "../src/events"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "log"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeAbiParameters"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "decodeRegistryLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "encodeAbiParameters"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "populated"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "populated"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "populated"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "apply"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "fromDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toDocument"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/events.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/scan.test.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/scan.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/scan.test.ts", "target": "../src/scan"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "publishedLog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "parseAbiItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "encodeEventTopics"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "encodeAbiParameters"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "env"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "scanOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "fakeClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/scan.test.ts", "target": "toBeNull"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "indexer/test/worker.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "put"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "makeEnv"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "indexer/test/worker.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/check_no_rce.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/check_no_rce.py", "target": "re"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/check_no_rce.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "__future__"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "argparse"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "shutil"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "subprocess"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "sys"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "tempfile"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "scripts/mutants.py", "target": "pathlib"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "@playwright/test"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:child_process"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:net"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/daemon.spec.ts", "target": "node:url"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "freePort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "createServer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "listen"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "address"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "mkdtempSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "freePort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "randomBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "writeFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "createHash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "update"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "digest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "spawn"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "setTimeout"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "readFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "setTimeout"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "setTimeout"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "goto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "toBeVisible"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "press"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "toBeVisible"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "waitForEvent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "path"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "update"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "digest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "kill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/daemon.spec.ts", "target": "rmSync"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "@playwright/test"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:http"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:os"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:child_process"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "node:url"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "../../scripts/encrypt_share.mjs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/private.spec.ts", "target": "../../scripts/anna_crypto.mjs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "parseRange"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "exec"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "mkdtempSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "randomBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "execFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "createHash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "update"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "digest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "newKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "encryptTree"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "print"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "b64encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "readdirSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "createServer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "setHeader"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "setHeader"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "end"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "end"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "end"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "end"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "end"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "statSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "parseRange"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "end"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "createReadStream"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "pipe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "writeHead"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "createReadStream"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "pipe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "listen"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "address"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "from"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "goto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getByPlaceholder"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getByPlaceholder"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getByPlaceholder"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toContainText"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toContainText"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "evaluate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getDirectory"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "walk"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "getFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "arrayBuffer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "padStart"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "walk"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/private.spec.ts", "target": "rmSync"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "node:url"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/e2e/transfer.spec.ts", "target": "@playwright/test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "dirname"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "sha256"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "createHash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "update"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "digest"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "info"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "outputPath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newContext"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newContext"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newPage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "newPage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "goto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "first"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "setInputFiles"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "first"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toHaveValue"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "inputValue"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "goto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByPlaceholder"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "poll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "locator"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "evaluate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toBeVisible"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "waitForEvent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "getByRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "info"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "outputPath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "saveAs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/e2e/transfer.spec.ts", "target": "close"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/playwright.config.ts", "target": "@playwright/test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/playwright.config.ts", "target": "defineConfig"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/CatalogPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/CollectionsPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/DownloadPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/IdentityPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/IndexBrowser"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/PrivatePanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/SeedPanel"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./components/WalletBar"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/App.tsx", "target": "./lib/useWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "useWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "setMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "setTab"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/App.tsx", "target": "setTab"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CatalogPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CatalogPanel.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CatalogPanel.tsx", "target": "../lib/gateway"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CatalogPanel.tsx", "target": "../lib/magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "sizeLabel"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "max"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setLoading"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "searchCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setRecords"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setTotal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setOffset"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setSubmitted"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setSearched"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setAvailable"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setBridgeNote"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "checkAvailability"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setAvailable"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setBridgeNote"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setBridgeNote"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setLoading"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "setQuery"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "sizeLabel"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "onDownload"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CatalogPanel.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/contracts"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/gateway"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "../lib/wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setCollections"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "refresh"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "refreshMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "action"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMetadataCid"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "create"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setSelected"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "archive"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setMember"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "setRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "grant"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/CollectionsPanel.tsx", "target": "refresh"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/files"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/storage"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/DownloadPanel.tsx", "target": "../lib/torrent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setInterval"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "clearInterval"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setTorrent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setTorrent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "saveTorrentFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "loadIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "decrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "start"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "setMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "addTorrentFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "toFixed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "save"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/DownloadPanel.tsx", "target": "decryptFile"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "../lib/crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "../lib/files"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IdentityPanel.tsx", "target": "../lib/storage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "loadIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "saveIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "clearIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "saveIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "writeText"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IdentityPanel.tsx", "target": "importIdentity"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "../lib/gateway"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/IndexBrowser.tsx", "target": "../lib/magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setLoading"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setLoading"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "useEffect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "preventDefault"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "load"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "setQuery"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/IndexBrowser.tsx", "target": "onDownload"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/PrivatePanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/PrivatePanel.tsx", "target": "../lib/private-fetch"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/PrivatePanel.tsx", "target": "../lib/private-fetch-opfs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setLines"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setBusy"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setLines"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setLinks"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "opfsStorage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "privateFetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "exportFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "pop"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "createObjectURL"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setLinks"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setBusy"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setSource"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setIndex"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "setKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "key"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/PrivatePanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/contracts"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/crypto"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/torrent"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/SeedPanel.tsx", "target": "../lib/wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "useState"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setSeeded"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "parsePublicKeys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "seedFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setSeeded"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "encodeFunctionData"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setStatus"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "keys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setRecipients"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "start"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setMetadataCid"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setLicense"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "setCollectionId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/SeedPanel.tsx", "target": "publish"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/WalletBar.tsx", "target": "../lib/config"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/components/WalletBar.tsx", "target": "../lib/wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/WalletBar.tsx", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/WalletBar.tsx", "target": "switchChain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/components/WalletBar.tsx", "target": "connect"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/config.ts", "target": "./magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "defaultGateway"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "defaultGateway"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "trackerUrlFor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/config.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/contracts.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "parseAbi"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "returns"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "setRole"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/contracts.ts", "target": "archiveCollection"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/crypto.ts", "target": "@noble/post-quantum/ml-kem.js"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "unpackEnvelope"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "subarray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "subarray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromCharCode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "btoa"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "atob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "charCodeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "keygen"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "secretKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "parsePublicKeys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesEncrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesDecrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aad"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "getRandomValues"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "encapsulate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "getRandomValues"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesEncrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "getRandomValues"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesEncrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "decrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "decapsulate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "deriveKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesDecrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aesDecrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/crypto.ts", "target": "aad"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "safeFileName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "pop"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "createObjectURL"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "createElement"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "safeFileName"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "click"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "setTimeout"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/files.ts", "target": "revokeObjectURL"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/gateway.ts", "target": "./config"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "fetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "getEntries"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "getCollections"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "getMembers"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "searchCatalog"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "checkAvailability"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/gateway.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "registryInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "append"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "infohashFromMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "trackerUrlFor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/magnet.ts", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/private-fetch-node.js", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/private-fetch-node.js", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "core"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "nodeStorage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "ensureDir"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "mkdirSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "fileSize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "statSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "writeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "mkdirSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "from"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "writeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "truncate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "mkdirSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "closeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "delete"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "openSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "ftruncateSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "closeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "readAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "openSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "alloc"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "readSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "closeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "readAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "writeAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "mkdirSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "writeFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "from"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "rename"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "closeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "delete"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "mkdirSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "renameSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "abs"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "closeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "delete"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "rmSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "closeSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-node.js", "target": "clear"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.d.ts", "target": "exportFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.d.ts", "target": "opfsStorage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "move"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "opfsStorage"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getDirectory"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getDirectoryHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "dirHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getDirectoryHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "fileHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "lastIndexOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "dirHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getFileHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "ensureDir"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "dirHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "fileSize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "writeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "fileHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "createWritable"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "seek"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "write"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "truncate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "fileHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "createWritable"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "truncate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "readAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "arrayBuffer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "readAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "arrayBuffer"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "writeAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "fileHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "createWritable"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "write"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "close"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "rename"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "fileHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "lastIndexOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "dirHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "move"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "readAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "only"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "writeAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "lastIndexOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "dirHandle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "removeEntry"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "exportFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch-opfs.js", "target": "getFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "ensureDir"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "fileSize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "writeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "truncate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "readAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "readAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "writeAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "rename"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "privateFetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "canon"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.d.ts", "target": "normalizeWebseed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "agnostic"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "subtle"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "pieces"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "bdecode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "indexOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "str"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "val"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "indexOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "subarray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "val"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "bencodeInfo"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "cat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "cat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "keys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "sort"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "cat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "flatMap"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "bencodeInfo"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "cat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "padStart"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "canon"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "toLowerCase"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "str"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "normalizeWebseed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "pop"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "includes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "toString"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "atob"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "charCodeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "sha1"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "hex"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "blobKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "deriveBits"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "importKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "nonce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "set"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "setUint32"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decryptFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "blobKey"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "fileSize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "readAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "subarray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "truncate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "readAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "writeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "privateFetch"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "canon"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "canon"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "fetchImpl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "json"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "getJson"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "canon"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "entryFromIndex"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "payloadOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "b64urlToBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "readAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "bdecode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "reduce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "sha1"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "str"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "normalizeWebseed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "payloadOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "normalizeWebseed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "onProgress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "replace"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "encodeURIComponent"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "join"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "fetchImpl"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "subarray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "fill"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "isArray"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "every"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "async"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "writeAll"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "ensureDir"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "slice"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "fileSize"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "some"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "truncate"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "floor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "floor"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "filter"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "onProgress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "refreshIndex"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "setInterval"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "min"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "fetchPiece"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "cat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "writeAt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "saveResume"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "onProgress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "refreshIndex"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "setTimeout"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "clearInterval"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "rename"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "onProgress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "some"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "endsWith"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "onProgress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "b64urlToBytes"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "endsWith"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decryptFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "endsWith"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "ensureDir"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "decryptFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "rename"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "push"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "safePath"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "endsWith"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "remove"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/private-fetch.js", "target": "onProgress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "loadIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "getItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "saveIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "setItem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "clearIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/storage.ts", "target": "removeItem"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/torrent.ts", "target": "./files"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/torrent.ts", "target": "./magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "error"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "seedFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "seed"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "resolve"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "snapshot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "map"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "addSource"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "add"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "trim"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "split"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "add"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "test"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "torrentClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "add"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "saveTorrentFile"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "find"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/torrent.ts", "target": "downloadBlob"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/useWallet.ts", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/useWallet.ts", "target": "./wallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "useWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "useCallback"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "connectWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setAddress"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setChainId"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/useWallet.ts", "target": "setError"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/lib/wallet.ts", "target": "viem"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "request"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "injectedProvider"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "connectWallet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "injectedProvider"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "request"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "createWalletClient"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "sendTransaction"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "switchChain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "injectedProvider"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/lib/wallet.ts", "target": "request"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/main.tsx", "target": "react"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/main.tsx", "target": "react-dom/client"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/src/main.tsx", "target": "./styles.css"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/main.tsx", "target": "createRoot"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/src/main.tsx", "target": "render"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/crypto.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/crypto.test.ts", "target": "../src/lib/crypto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "fromBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toBase64"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "generateIdentity"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toHaveLength"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "parsePublicKeys"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/crypto.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/files.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/files.test.ts", "target": "../src/lib/files"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/files.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/gateway.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/gateway.test.ts", "target": "../src/lib/gateway"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "afterEach"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "unstubAllGlobals"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toHaveBeenCalledOnce"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toMatchObject"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "stubGlobal"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toEqual"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/gateway.test.ts", "target": "toHaveBeenCalled"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "node:fs"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "node:path"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/interop.test.ts", "target": "../src/lib/crypto"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "existsSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "run"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "parse"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "unpackEnvelope"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "decode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "encrypt"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "encode"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "publicKeyOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "writeFileSync"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/interop.test.ts", "target": "stringify"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/magnet.test.ts", "target": "vitest"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/test/magnet.test.ts", "target": "../src/lib/magnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "repeat"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "xtOf"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "get"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "registryInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toContain"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "magnetFromInfohash"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "infohashFromMagnet"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toThrow"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "describe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "expect"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/test/magnet.test.ts", "target": "toBe"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/vite.config.ts", "target": "vite-plugin-node-polyfills"}, {"confidence": "EXTRACTED", "relation": "imports", "source": "web/vite.config.ts", "target": "vitest/config"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/vite.config.ts", "target": "defineConfig"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/vite.config.ts", "target": "react"}, {"confidence": "EXTRACTED", "relation": "calls", "source": "web/vite.config.ts", "target": "nodePolyfills"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "cli/src/anna_cli/bridge.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/aa_torrents.py", "target": "cli/src/anna_cli/config.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/abi.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/chain.py", "target": "cli/src/anna_cli/abi.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/chain.py", "target": "cli/src/anna_cli/rpc.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/doctor.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/doctor.py", "target": "cli/src/anna_cli/node.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/events.py", "target": "cli/src/anna_cli/abi.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/events.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/index.py", "target": "cli/src/anna_cli/pure.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/abi.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/ann1.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/bridge.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/catalog.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/chain.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/config.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/crypto.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/doctor.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/events.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/index.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/magnet.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/node.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/pure.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/rpc.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/seed.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/seed.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/torrent.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/completions.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/main.py", "target": "cli/src/anna_cli/node.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/node.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/src/anna_cli/torrent.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_aa_torrents.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_aa_torrents.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_aa_torrents.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_aa_torrents.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_aa_torrents.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_ann1.py", "target": "cli/src/anna_cli/ann1.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_bencode.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_cli.py", "target": "cli/src/anna_cli/rpc.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_completions.py", "target": "cli/src/anna_cli/completions.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_config.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_doctor.py", "target": "cli/src/anna_cli/doctor.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_ipfs.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_ipfs.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_ipfs.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_ipfs.py", "target": "cli/src/anna_cli/ipfs.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_keccak.py", "target": "cli/src/anna_cli/keccak.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_node.py", "target": "cli/src/anna_cli/aa_torrents.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_node.py", "target": "cli/src/anna_cli/node.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_node.py", "target": "cli/src/anna_cli/node.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_seed.py", "target": "cli/src/anna_cli/seed.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_torrent.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_torrent.py", "target": "cli/src/anna_cli/bencode.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "cli/tests/test_transport.py", "target": "cli/src/anna_cli/transport.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/bridge.ts", "target": "gateway/src/abi.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/bridge.ts", "target": "gateway/src/entries.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/entries.ts", "target": "gateway/src/abi.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/abi.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/bridge.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/catalog.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/chain.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/ens.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/entries.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/tracker-protocol.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/index.ts", "target": "gateway/src/ui.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/src/tracker.ts", "target": "gateway/src/tracker-protocol.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/bridge.test.ts", "target": "gateway/src/bridge.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/catalog.test.ts", "target": "gateway/src/catalog.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/ens.test.ts", "target": "gateway/src/ens.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/entries.test.ts", "target": "gateway/src/entries.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/tracker-protocol.test.ts", "target": "gateway/src/tracker-protocol.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/tracker.test.ts", "target": "gateway/src/tracker.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "gateway/test/ui.test.ts", "target": "gateway/src/ui.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/src/scan.ts", "target": "indexer/src/events.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/src/worker.ts", "target": "indexer/src/scan.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/test/events.test.ts", "target": "indexer/src/events.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "indexer/test/scan.test.ts", "target": "indexer/src/scan.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/CatalogPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/CollectionsPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/DownloadPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/IdentityPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/IndexBrowser.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/PrivatePanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/SeedPanel.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/components/WalletBar.tsx"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/lib/useWallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/App.tsx", "target": "web/src/lib/useWallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CatalogPanel.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CatalogPanel.tsx", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CatalogPanel.tsx", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/contracts.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/CollectionsPanel.tsx", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/storage.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/DownloadPanel.tsx", "target": "web/src/lib/torrent.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IdentityPanel.tsx", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IdentityPanel.tsx", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IdentityPanel.tsx", "target": "web/src/lib/storage.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IndexBrowser.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IndexBrowser.tsx", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/IndexBrowser.tsx", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/PrivatePanel.tsx", "target": "web/src/lib/private-fetch.js"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/PrivatePanel.tsx", "target": "web/src/lib/private-fetch-opfs.js"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/contracts.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/torrent.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/SeedPanel.tsx", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/WalletBar.tsx", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/components/WalletBar.tsx", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/config.ts", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/gateway.ts", "target": "web/src/lib/config.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/torrent.ts", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/torrent.ts", "target": "web/src/lib/magnet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/torrent.ts", "target": "cli/src/anna_cli/seed.py"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/src/lib/useWallet.ts", "target": "web/src/lib/wallet.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/crypto.test.ts", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/files.test.ts", "target": "web/src/lib/files.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/gateway.test.ts", "target": "web/src/lib/gateway.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/interop.test.ts", "target": "web/src/lib/crypto.ts"}, {"confidence": "EXTRACTED", "relation": "resolved_imports", "source": "web/test/magnet.test.ts", "target": "web/src/lib/magnet.ts"}], "generator": "readmenator", "metadata": {"edge_count": 5583, "file_count": 128, "language_count": 5, "symbol_count": 851}, "nodes": [{"id": "cli/src/anna_cli/__init__.py", "kind": "module", "label": "__init__.py", "language": "py", "sha256": "69437bfa655777d7", "symbol_count": 0, "symbols": []}, {"id": "cli/src/anna_cli/aa_torrents.py", "kind": "module", "label": "aa_torrents.py", "language": "py", "sha256": "2a550f0fca55f71b", "symbol_count": 15, "symbols": [{"kind": "class", "line": 47, "name": "TorrentsError", "signature": "class TorrentsError(ValueError)"}, {"kind": "class", "line": 52, "name": "TorrentInfo", "signature": "class TorrentInfo"}, {"kind": "class", "line": 63, "name": "TorrentMatch", "signature": "class TorrentMatch"}, {"kind": "function", "line": 73, "name": "cache_dir", "signature": "def cache_dir()"}, {"kind": "function", "line": 86, "name": "torrents_json_path", "signature": "def torrents_json_path()"}, {"kind": "function", "line": 90, "name": "offsets_index_path", "signature": "def offsets_index_path()"}, {"kind": "function", "line": 94, "name": "sync_torrents", "signature": "def sync_torrents()"}, {"kind": "function", "line": 124, "name": "load_torrents", "signature": "def load_torrents(path)"}, {"kind": "function", "line": 161, "name": "_iter_lines", "signature": "def _iter_lines(source)"}, {"kind": "function", "line": 179, "name": "parse_record", "signature": "def parse_record(payload)"}, {"kind": "function", "line": 202, "name": "build_index", "signature": "def build_index(source, db_path)"}, {"kind": "function", "line": 277, "name": "lookup", "signature": "def lookup(md5)"}, {"kind": "function", "line": 317, "name": "print_matches", "signature": "def print_matches(matches, out)"}, {"kind": "class", "line": 332, "name": "ExtractedFile", "signature": "class ExtractedFile"}, {"doc": "Pull the file at a byte offset out of a container and verify its md5.", "kind": "function", "line": 337, "name": "extract_verified", "signature": "def extract_verified(container, matches, md5, filesize, out)"}]}, {"id": "cli/src/anna_cli/abi.py", "kind": "module", "label": "abi.py", "language": "py", "sha256": "bac2008df1226c8d", "symbol_count": 8, "symbols": [{"kind": "function", "line": 8, "name": "word", "signature": "def word(value)"}, {"kind": "function", "line": 12, "name": "as_word", "signature": "def as_word(value)"}, {"kind": "function", "line": 27, "name": "encode_string", "signature": "def encode_string(value)"}, {"kind": "function", "line": 33, "name": "encode_abi", "signature": "def encode_abi(types, values)"}, {"kind": "function", "line": 53, "name": "encode_call", "signature": "def encode_call(signature)"}, {"kind": "function", "line": 61, "name": "read_word", "signature": "def read_word(data, index)"}, {"kind": "function", "line": 65, "name": "decode_string", "signature": "def decode_string(data, offset)"}, {"kind": "function", "line": 70, "name": "decode_address", "signature": "def decode_address(topic)"}]}, {"doc": "ANN1 capability envelopes: chunked AES-256-GCM with a per-blob HKDF key.  Mirror of scripts/anna_crypto.mjs so native-client downloads (KTorrent and friends) can be decrypted with `anna decrypt-cap`:  \"ANN1\" (4) + baseNonce (8) + chunks of (ciphertext <= 1 MiB + 16-byte tag) chunk i nonce = baseNonce || BE32(i) key = HKDF-SHA256(master, salt=\"\", info=\"anna-cap-v1/\" + label, 32)", "id": "cli/src/anna_cli/ann1.py", "kind": "module", "label": "ann1.py", "language": "py", "sha256": "d2f4cc408e700559", "symbol_count": 11, "symbols": [{"kind": "class", "line": 20, "name": "Ann1Error", "signature": "class Ann1Error(RuntimeError)"}, {"kind": "function", "line": 24, "name": "_aesgcm", "signature": "def _aesgcm()"}, {"kind": "function", "line": 32, "name": "_hkdf", "signature": "def _hkdf()"}, {"kind": "function", "line": 41, "name": "key_from_b64url", "signature": "def key_from_b64url(value)"}, {"kind": "function", "line": 52, "name": "derive_key", "signature": "def derive_key(master, label)"}, {"kind": "function", "line": 57, "name": "_nonce", "signature": "def _nonce(base, index)"}, {"kind": "function", "line": 61, "name": "decrypt_bytes", "signature": "def decrypt_bytes(data, key)"}, {"kind": "function", "line": 83, "name": "decrypt_file", "signature": "def decrypt_file(src, dst, master, label)"}, {"kind": "function", "line": 93, "name": "_decrypt_file_into", "signature": "def _decrypt_file_into(src, dst, key)"}, {"kind": "function", "line": 119, "name": "_safe_component", "signature": "def _safe_component(part)"}, {"kind": "function", "line": 125, "name": "decrypt_share", "signature": "def decrypt_share(in_dir, out_dir, master, keep_blobs)"}]}, {"id": "cli/src/anna_cli/bencode.py", "kind": "module", "label": "bencode.py", "language": "py", "sha256": "5bfec6288e6f3be2", "symbol_count": 4, "symbols": [{"kind": "class", "line": 4, "name": "BencodeError", "signature": "class BencodeError(ValueError)"}, {"kind": "function", "line": 8, "name": "encode", "signature": "def encode(value)"}, {"kind": "function", "line": 30, "name": "decode", "signature": "def decode(data)"}, {"kind": "function", "line": 37, "name": "_decode", "signature": "def _decode(data, offset)"}]}, {"id": "cli/src/anna_cli/bridge.py", "kind": "module", "label": "bridge.py", "language": "py", "sha256": "f75ccd4f1b709b8c", "symbol_count": 4, "symbols": [{"kind": "class", "line": 9, "name": "BridgeError", "signature": "class BridgeError(ValueError)"}, {"kind": "function", "line": 13, "name": "normalize_md5", "signature": "def normalize_md5(value)"}, {"doc": "Attach the catalog md5 to a metadata URI as a query-style fragment.\n\nThe fragment is client-side only, so the on-chain CID keeps resolving the\nsame document while indexers can read the md5 without fetching it.", "kind": "function", "line": 20, "name": "with_md5", "signature": "def with_md5(metadata_cid, md5)"}, {"kind": "function", "line": 36, "name": "md5_from_metadata_cid", "signature": "def md5_from_metadata_cid(metadata_cid)"}]}, {"id": "cli/src/anna_cli/catalog.py", "kind": "module", "label": "catalog.py", "language": "py", "sha256": "2b3c7ede4451146b", "symbol_count": 24, "symbols": [{"kind": "class", "line": 25, "name": "CatalogError", "signature": "class CatalogError(Exception)"}, {"kind": "class", "line": 30, "name": "CatalogRecord", "signature": "class CatalogRecord"}, {"kind": "class", "line": 51, "name": "ArchiveMatch", "signature": "class ArchiveMatch"}, {"kind": "function", "line": 61, "name": "normalize_query", "signature": "def normalize_query(query)"}, {"kind": "function", "line": 65, "name": "normalize_limit", "signature": "def normalize_limit(limit)"}, {"kind": "function", "line": 69, "name": "normalize_offset", "signature": "def normalize_offset(offset)"}, {"kind": "function", "line": 73, "name": "_base_params", "signature": "def _base_params(dataset, config, split)"}, {"kind": "function", "line": 77, "name": "catalog_url", "signature": "def catalog_url(query)"}, {"kind": "function", "line": 97, "name": "md5_filter_url", "signature": "def md5_filter_url(md5)"}, {"kind": "function", "line": 115, "name": "_request_json", "signature": "def _request_json(url)"}, {"kind": "function", "line": 138, "name": "_text", "signature": "def _text(row, name)"}, {"kind": "function", "line": 143, "name": "_integer", "signature": "def _integer(row, name)"}, {"kind": "function", "line": 148, "name": "_as_int", "signature": "def _as_int(value)"}, {"kind": "function", "line": 155, "name": "_ocaids", "signature": "def _ocaids(row)"}, {"kind": "function", "line": 166, "name": "record_from_row", "signature": "def record_from_row(row)"}, {"kind": "function", "line": 185, "name": "parse_payload", "signature": "def parse_payload(payload)"}, {"kind": "function", "line": 200, "name": "fetch_catalog", "signature": "def fetch_catalog(query)"}, {"kind": "function", "line": 224, "name": "lookup_md5", "signature": "def lookup_md5(md5)"}, {"kind": "function", "line": 239, "name": "archive_metadata_url", "signature": "def archive_metadata_url(ocaid)"}, {"kind": "function", "line": 243, "name": "archive_item_url", "signature": "def archive_item_url(ocaid)"}, {"kind": "function", "line": 247, "name": "locate_archive", "signature": "def locate_archive(record)"}, {"kind": "function", "line": 289, "name": "format_record", "signature": "def format_record(record)"}, {"kind": "function", "line": 298, "name": "format_detail", "signature": "def format_detail(record)"}, {"kind": "method", "line": 46, "name": "to_dict", "signature": "def to_dict(self)"}]}, {"id": "cli/src/anna_cli/chain.py", "kind": "module", "label": "chain.py", "language": "py", "sha256": "ed13497504143188", "symbol_count": 12, "symbols": [{"kind": "class", "line": 12, "name": "ChainError", "signature": "class ChainError(RuntimeError)"}, {"kind": "function", "line": 16, "name": "load_key", "signature": "def load_key(env)"}, {"kind": "function", "line": 23, "name": "address_of", "signature": "def address_of(private_key)"}, {"kind": "function", "line": 29, "name": "wait_receipt", "signature": "def wait_receipt(rpc, tx_hash, timeout, confirmations, finalized)"}, {"kind": "function", "line": 56, "name": "build_transaction", "signature": "def build_transaction(rpc, private_key, to, data, value)"}, {"kind": "function", "line": 81, "name": "sign_transaction", "signature": "def sign_transaction(private_key, transaction)"}, {"kind": "function", "line": 91, "name": "broadcast_raw", "signature": "def broadcast_raw(rpc, raw, confirm, confirmations, finalized)"}, {"kind": "function", "line": 104, "name": "_send", "signature": "def _send(rpc, private_key, to, data, value, confirm, confirmations)"}, {"kind": "function", "line": 122, "name": "send_call", "signature": "def send_call(rpc, private_key, to, signature)"}, {"kind": "function", "line": 134, "name": "sign_call", "signature": "def sign_call(rpc, private_key, to, signature)"}, {"kind": "function", "line": 146, "name": "send_value", "signature": "def send_value(rpc, private_key, to, amount_wei, confirm)"}, {"kind": "function", "line": 150, "name": "call_uint", "signature": "def call_uint(rpc, to, signature)"}]}, {"id": "cli/src/anna_cli/completions.py", "kind": "module", "label": "completions.py", "language": "py", "sha256": "ee71ce8227ce7081", "symbol_count": 4, "symbols": [{"kind": "function", "line": 8, "name": "command_tree", "signature": "def command_tree(parser)"}, {"kind": "function", "line": 19, "name": "_arms", "signature": "def _arms(options, children, prefix)"}, {"kind": "function", "line": 25, "name": "bash_completion", "signature": "def bash_completion(parser)"}, {"kind": "function", "line": 43, "name": "zsh_completion", "signature": "def zsh_completion(parser)"}]}, {"id": "cli/src/anna_cli/config.py", "kind": "module", "label": "config.py", "language": "py", "sha256": "29a7f19e271e708d", "symbol_count": 4, "symbols": [{"kind": "function", "line": 9, "name": "config_path", "signature": "def config_path()"}, {"kind": "class", "line": 18, "name": "Config", "signature": "class Config"}, {"kind": "function", "line": 25, "name": "load_config", "signature": "def load_config(path)"}, {"kind": "function", "line": 38, "name": "text", "signature": "def text(name)"}]}, {"id": "cli/src/anna_cli/crypto.py", "kind": "module", "label": "crypto.py", "language": "py", "sha256": "0fdcdf0825bab9bf", "symbol_count": 16, "symbols": [{"kind": "class", "line": 19, "name": "CryptoUnavailable", "signature": "class CryptoUnavailable(RuntimeError)"}, {"kind": "function", "line": 23, "name": "_require", "signature": "def _require()"}, {"kind": "function", "line": 34, "name": "b64e", "signature": "def b64e(raw)"}, {"kind": "function", "line": 38, "name": "b64d", "signature": "def b64d(text)"}, {"kind": "function", "line": 42, "name": "generate_identity", "signature": "def generate_identity()"}, {"kind": "function", "line": 53, "name": "public_key_of", "signature": "def public_key_of(identity)"}, {"kind": "function", "line": 57, "name": "secret_key_of", "signature": "def secret_key_of(identity)"}, {"kind": "function", "line": 61, "name": "hkdf_sha256", "signature": "def hkdf_sha256(ikm, salt, info, length)"}, {"kind": "function", "line": 66, "name": "aes_gcm_encrypt", "signature": "def aes_gcm_encrypt(key, nonce, data, aad)"}, {"kind": "function", "line": 71, "name": "aes_gcm_decrypt", "signature": "def aes_gcm_decrypt(key, nonce, data, aad)"}, {"kind": "function", "line": 76, "name": "_derive", "signature": "def _derive(shared_secret, kem_ciphertext)"}, {"kind": "function", "line": 80, "name": "_aad", "signature": "def _aad(alg, recipients)"}, {"kind": "function", "line": 86, "name": "encrypt", "signature": "def encrypt(plaintext, public_keys)"}, {"kind": "function", "line": 110, "name": "decrypt", "signature": "def decrypt(envelope, secret_key)"}, {"kind": "function", "line": 151, "name": "pack_envelope", "signature": "def pack_envelope(envelope)"}, {"doc": "Read the versioned binary container, or a legacy bare-JSON envelope.", "kind": "function", "line": 161, "name": "unpack_envelope", "signature": "def unpack_envelope(data)"}]}, {"id": "cli/src/anna_cli/doctor.py", "kind": "module", "label": "doctor.py", "language": "py", "sha256": "7212466e9083b963", "symbol_count": 7, "symbols": [{"kind": "class", "line": 20, "name": "Check", "signature": "class Check"}, {"kind": "function", "line": 26, "name": "check_python", "signature": "def check_python(minimum)"}, {"kind": "function", "line": 32, "name": "check_optional", "signature": "def check_optional(module, extra)"}, {"kind": "function", "line": 38, "name": "check_secret", "signature": "def check_secret(path)"}, {"kind": "function", "line": 46, "name": "check_cache", "signature": "def check_cache(path)"}, {"kind": "function", "line": 55, "name": "check_rpc", "signature": "def check_rpc(url, rpc_factory)"}, {"kind": "function", "line": 63, "name": "run_checks", "signature": "def run_checks(rpc_url, rpc_factory)"}]}, {"id": "cli/src/anna_cli/events.py", "kind": "module", "label": "events.py", "language": "py", "sha256": "5e5cae1618d88796", "symbol_count": 8, "symbols": [{"kind": "function", "line": 27, "name": "_topics", "signature": "def _topics(log)"}, {"kind": "function", "line": 31, "name": "_data", "signature": "def _data(log)"}, {"kind": "function", "line": 36, "name": "_hex", "signature": "def _hex(raw)"}, {"kind": "function", "line": 40, "name": "_int", "signature": "def _int(value)"}, {"kind": "function", "line": 48, "name": "_base", "signature": "def _base(log, kind, name)"}, {"kind": "function", "line": 58, "name": "decode_registry_log", "signature": "def decode_registry_log(log)"}, {"kind": "function", "line": 92, "name": "decode_collections_log", "signature": "def decode_collections_log(log)"}, {"kind": "function", "line": 128, "name": "decode_log", "signature": "def decode_log(log)"}]}, {"id": "cli/src/anna_cli/index.py", "kind": "module", "label": "index.py", "language": "py", "sha256": "6c27b40f953b14ee", "symbol_count": 7, "symbols": [{"kind": "class", "line": 10, "name": "Index", "signature": "class Index"}, {"kind": "function", "line": 22, "name": "apply_event", "signature": "def apply_event(index, event)"}, {"doc": "Drop repeated logs by (tx, logIndex), keeping the first occurrence.\n\nEvents without a transaction hash are never deduped: they cannot be told\napart safely.", "kind": "function", "line": 101, "name": "dedupe_events", "signature": "def dedupe_events(events)"}, {"kind": "function", "line": 120, "name": "merge_events", "signature": "def merge_events(events)"}, {"kind": "function", "line": 128, "name": "reputation", "signature": "def reputation(index)"}, {"kind": "function", "line": 144, "name": "to_json", "signature": "def to_json(index)"}, {"kind": "function", "line": 131, "name": "bucket", "signature": "def bucket(address)"}]}, {"id": "cli/src/anna_cli/ipfs.py", "kind": "module", "label": "ipfs.py", "language": "py", "sha256": "dbe127ecc2acc9af", "symbol_count": 7, "symbols": [{"kind": "class", "line": 16, "name": "IpfsError", "signature": "class IpfsError(RuntimeError)"}, {"doc": "CIDv1 for a single raw block (files up to the default chunk size).", "kind": "function", "line": 20, "name": "expected_raw_cid_v1", "signature": "def expected_raw_cid_v1(data)"}, {"kind": "function", "line": 29, "name": "_post", "signature": "def _post(url, body, headers, timeout)"}, {"kind": "function", "line": 38, "name": "cat_file", "signature": "def cat_file(api, cid, timeout)"}, {"kind": "function", "line": 43, "name": "cat_from_apis", "signature": "def cat_from_apis(apis, cid, timeout)"}, {"kind": "function", "line": 53, "name": "add_file", "signature": "def add_file(api, path, timeout, pin, verify)"}, {"doc": "Pin the same file on every API and require them to agree on the CID.", "kind": "function", "line": 97, "name": "add_to_apis", "signature": "def add_to_apis(apis, path, timeout, pin, verify)"}]}, {"id": "cli/src/anna_cli/keccak.py", "kind": "module", "label": "keccak.py", "language": "py", "sha256": "d5bac6f0c28a568d", "symbol_count": 3, "symbols": [{"kind": "function", "line": 41, "name": "_rotl", "signature": "def _rotl(value, shift)"}, {"kind": "function", "line": 47, "name": "_permute", "signature": "def _permute(state)"}, {"kind": "function", "line": 67, "name": "keccak256", "signature": "def keccak256(data)"}]}, {"id": "cli/src/anna_cli/magnet.py", "kind": "module", "label": "magnet.py", "language": "py", "sha256": "6f77e874c60914c2", "symbol_count": 5, "symbols": [{"kind": "class", "line": 8, "name": "MagnetError", "signature": "class MagnetError(ValueError)"}, {"kind": "class", "line": 13, "name": "Magnet", "signature": "class Magnet"}, {"kind": "function", "line": 26, "name": "_parse_xt", "signature": "def _parse_xt(value)"}, {"kind": "function", "line": 53, "name": "parse_magnet", "signature": "def parse_magnet(uri)"}, {"kind": "method", "line": 22, "name": "infohash_hex", "signature": "def infohash_hex(self)"}]}, {"id": "cli/src/anna_cli/main.py", "kind": "module", "label": "main.py", "language": "py", "sha256": "ca170bb849ef08f0", "symbol_count": 36, "symbols": [{"kind": "function", "line": 108, "name": "_write_secret", "signature": "def _write_secret(path, text)"}, {"kind": "function", "line": 113, "name": "_require_address", "signature": "def _require_address(value, env_name, label)"}, {"kind": "function", "line": 120, "name": "cmd_magnet", "signature": "def cmd_magnet(args)"}, {"kind": "function", "line": 141, "name": "cmd_publish", "signature": "def cmd_publish(args)"}, {"kind": "function", "line": 262, "name": "_load_checkpoint", "signature": "def _load_checkpoint(path, registry, collections)"}, {"kind": "function", "line": 273, "name": "cmd_index", "signature": "def cmd_index(args)"}, {"kind": "function", "line": 329, "name": "cmd_catalog_search", "signature": "def cmd_catalog_search(args)"}, {"kind": "function", "line": 354, "name": "cmd_catalog_show", "signature": "def cmd_catalog_show(args)"}, {"kind": "function", "line": 371, "name": "cmd_catalog_locate", "signature": "def cmd_catalog_locate(args)"}, {"kind": "function", "line": 434, "name": "cmd_broadcast", "signature": "def cmd_broadcast(args)"}, {"kind": "function", "line": 447, "name": "cmd_doctor", "signature": "def cmd_doctor(args)"}, {"kind": "function", "line": 464, "name": "cmd_node_init", "signature": "def cmd_node_init(args)"}, {"kind": "function", "line": 483, "name": "cmd_node_assign", "signature": "def cmd_node_assign(args)"}, {"kind": "function", "line": 517, "name": "cmd_completions", "signature": "def cmd_completions(args)"}, {"kind": "function", "line": 525, "name": "cmd_node_run", "signature": "def cmd_node_run(args)"}, {"kind": "function", "line": 532, "name": "cmd_node_status", "signature": "def cmd_node_status(args)"}, {"kind": "function", "line": 556, "name": "cmd_catalog_extract", "signature": "def cmd_catalog_extract(args)"}, {"kind": "function", "line": 585, "name": "cmd_catalog_torrents_sync", "signature": "def cmd_catalog_torrents_sync(args)"}, {"kind": "function", "line": 592, "name": "cmd_catalog_torrents_index", "signature": "def cmd_catalog_torrents_index(args)"}, {"kind": "function", "line": 607, "name": "cmd_keys_generate", "signature": "def cmd_keys_generate(args)"}, {"kind": "function", "line": 617, "name": "cmd_encrypt", "signature": "def cmd_encrypt(args)"}, {"kind": "function", "line": 628, "name": "cmd_decrypt", "signature": "def cmd_decrypt(args)"}, {"kind": "function", "line": 636, "name": "cmd_decrypt_cap", "signature": "def cmd_decrypt_cap(args)"}, {"kind": "function", "line": 648, "name": "cmd_ipfs_add", "signature": "def cmd_ipfs_add(args)"}, {"kind": "function", "line": 654, "name": "cmd_ipfs_cat", "signature": "def cmd_ipfs_cat(args)"}, {"kind": "function", "line": 665, "name": "cmd_torrent_create", "signature": "def cmd_torrent_create(args)"}, {"kind": "function", "line": 710, "name": "cmd_seed", "signature": "def cmd_seed(args)"}, {"kind": "function", "line": 722, "name": "_submit", "signature": "def _submit(args, rpc, key, address, fn)"}, {"kind": "function", "line": 731, "name": "cmd_collections_create", "signature": "def cmd_collections_create(args)"}, {"kind": "function", "line": 749, "name": "cmd_collections_grant", "signature": "def cmd_collections_grant(args)"}, {"kind": "function", "line": 759, "name": "cmd_collections_archive", "signature": "def cmd_collections_archive(args)"}, {"kind": "function", "line": 766, "name": "cmd_moderate_withdraw", "signature": "def cmd_moderate_withdraw(args)"}, {"kind": "function", "line": 773, "name": "cmd_moderate_restore", "signature": "def cmd_moderate_restore(args)"}, {"kind": "function", "line": 780, "name": "build_parser", "signature": "def build_parser()"}, {"kind": "function", "line": 1026, "name": "main", "signature": "def main(argv)"}, {"kind": "function", "line": 593, "name": "progress", "signature": "def progress(count)"}]}, {"id": "cli/src/anna_cli/node.py", "kind": "module", "label": "node.py", "language": "py", "sha256": "1ddf68274bbc9e38", "symbol_count": 29, "symbols": [{"kind": "class", "line": 39, "name": "NodeError", "signature": "class NodeError(ValueError)"}, {"kind": "function", "line": 43, "name": "parse_size", "signature": "def parse_size(value)"}, {"kind": "function", "line": 62, "name": "format_size", "signature": "def format_size(value)"}, {"kind": "function", "line": 70, "name": "default_dir", "signature": "def default_dir()"}, {"kind": "class", "line": 76, "name": "NodeIdentity", "signature": "class NodeIdentity"}, {"kind": "class", "line": 83, "name": "NodeSpec", "signature": "class NodeSpec"}, {"kind": "class", "line": 89, "name": "Assignment", "signature": "class Assignment"}, {"kind": "function", "line": 97, "name": "_validate_node_id", "signature": "def _validate_node_id(value)"}, {"kind": "function", "line": 104, "name": "identity_path", "signature": "def identity_path(directory)"}, {"kind": "function", "line": 108, "name": "manifest_path", "signature": "def manifest_path(directory)"}, {"kind": "function", "line": 112, "name": "init_node", "signature": "def init_node(directory, quota)"}, {"kind": "function", "line": 131, "name": "load_identity", "signature": "def load_identity(directory)"}, {"kind": "function", "line": 152, "name": "load_nodes", "signature": "def load_nodes(path)"}, {"kind": "function", "line": 172, "name": "_unit", "signature": "def _unit(node_id, key)"}, {"kind": "function", "line": 181, "name": "rendezvous_score", "signature": "def rendezvous_score(node_id, key, weight)"}, {"kind": "function", "line": 187, "name": "rank_nodes", "signature": "def rank_nodes(key, nodes, replication)"}, {"kind": "function", "line": 195, "name": "plan", "signature": "def plan(torrents, nodes, replication)"}, {"kind": "function", "line": 217, "name": "_rarity_key", "signature": "def _rarity_key(assignment)"}, {"kind": "function", "line": 221, "name": "fill", "signature": "def fill(assignments, node_id, quota)"}, {"kind": "function", "line": 238, "name": "write_manifest", "signature": "def write_manifest(directory, identity, selected, used)"}, {"kind": "function", "line": 273, "name": "load_manifest", "signature": "def load_manifest(directory)"}, {"kind": "function", "line": 286, "name": "load_universe", "signature": "def load_universe(path, limit)"}, {"kind": "class", "line": 297, "name": "NodeRequestHandler", "signature": "class NodeRequestHandler(BaseHTTPRequestHandler)"}, {"kind": "function", "line": 369, "name": "make_node_server", "signature": "def make_node_server(directory, host, port, storage)"}, {"kind": "function", "line": 384, "name": "run_node", "signature": "def run_node(directory, host, port, storage)"}, {"kind": "method", "line": 301, "name": "log_message", "signature": "def log_message(self, fmt)"}, {"kind": "method", "line": 304, "name": "_json", "signature": "def _json(self, payload)"}, {"kind": "method", "line": 312, "name": "_target", "signature": "def _target(self)"}, {"kind": "method", "line": 319, "name": "do_GET", "signature": "def do_GET(self)"}]}, {"id": "cli/src/anna_cli/pure.py", "kind": "module", "label": "pure.py", "language": "py", "sha256": "2544e338cf41e67e", "symbol_count": 2, "symbols": [{"kind": "function", "line": 1, "name": "role_name", "signature": "def role_name(role)"}, {"kind": "function", "line": 11, "name": "clamp", "signature": "def clamp(value, low, high)"}]}, {"id": "cli/src/anna_cli/rpc.py", "kind": "module", "label": "rpc.py", "language": "py", "sha256": "1fe4a43f7b33537a", "symbol_count": 8, "symbols": [{"kind": "class", "line": 9, "name": "RpcError", "signature": "class RpcError(RuntimeError)"}, {"kind": "class", "line": 13, "name": "Rpc", "signature": "class Rpc"}, {"kind": "method", "line": 14, "name": "__init__", "signature": "def __init__(self, url, timeout)"}, {"kind": "method", "line": 19, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 36, "name": "block_number", "signature": "def block_number(self)"}, {"kind": "method", "line": 39, "name": "chain_id", "signature": "def chain_id(self)"}, {"kind": "method", "line": 42, "name": "get_logs", "signature": "def get_logs(self, address, topics, from_block, to_block)"}, {"kind": "method", "line": 55, "name": "get_code", "signature": "def get_code(self, address)"}]}, {"id": "cli/src/anna_cli/seed.py", "kind": "module", "label": "seed.py", "language": "py", "sha256": "fd9c96279e4f6258", "symbol_count": 7, "symbols": [{"kind": "class", "line": 7, "name": "SeedUnavailable", "signature": "class SeedUnavailable(RuntimeError)"}, {"kind": "function", "line": 11, "name": "_libtorrent", "signature": "def _libtorrent()"}, {"kind": "function", "line": 19, "name": "create_torrent", "signature": "def create_torrent(path, trackers, webseeds)"}, {"kind": "function", "line": 41, "name": "seed_forever", "signature": "def seed_forever(torrent_bytes, save_path)"}, {"doc": "Session with DHT, LSD and port mapping on, so a seeder is discoverable.", "kind": "function", "line": 53, "name": "make_seed_session", "signature": "def make_seed_session(settings)"}, {"kind": "function", "line": 65, "name": "resume_file", "signature": "def resume_file(resume_dir, info_hash)"}, {"doc": "Seed and keep fastresume data, reloading it on the next start.", "kind": "function", "line": 69, "name": "seed_persistent", "signature": "def seed_persistent(torrent_bytes, save_path, resume_dir, settings, poll, iterations)"}]}, {"id": "cli/src/anna_cli/torrent.py", "kind": "module", "label": "torrent.py", "language": "py", "sha256": "7c25ec9dd8a31782", "symbol_count": 9, "symbols": [{"kind": "class", "line": 15, "name": "TorrentError", "signature": "class TorrentError(ValueError)"}, {"kind": "class", "line": 20, "name": "TorrentFile", "signature": "class TorrentFile"}, {"kind": "class", "line": 26, "name": "CreatedTorrent", "signature": "class CreatedTorrent"}, {"kind": "function", "line": 36, "name": "is_local_url", "signature": "def is_local_url(url)"}, {"kind": "function", "line": 55, "name": "build_magnet", "signature": "def build_magnet(info_hash, name, trackers, webseeds)"}, {"kind": "function", "line": 73, "name": "choose_piece_length", "signature": "def choose_piece_length(total)"}, {"kind": "function", "line": 82, "name": "collect_files", "signature": "def collect_files(root)"}, {"kind": "function", "line": 106, "name": "_hash_pieces", "signature": "def _hash_pieces(root, files, piece_length)"}, {"kind": "function", "line": 128, "name": "create_torrent", "signature": "def create_torrent(path)"}]}, {"id": "cli/src/anna_cli/transport.py", "kind": "module", "label": "transport.py", "language": "py", "sha256": "4ee12a2870055a6b", "symbol_count": 12, "symbols": [{"kind": "class", "line": 6, "name": "TransportError", "signature": "class TransportError(RuntimeError)"}, {"kind": "class", "line": 10, "name": "Transport", "signature": "class Transport"}, {"kind": "class", "line": 15, "name": "ClearnetTransport", "signature": "class ClearnetTransport(Transport)"}, {"doc": "I2P SAM v3 STREAM client (HELLO, SESSION CREATE, STREAM CONNECT).", "kind": "class", "line": 23, "name": "SamTransport", "signature": "class SamTransport(Transport)"}, {"kind": "method", "line": 11, "name": "dial", "signature": "def dial(self, host, port)"}, {"kind": "method", "line": 16, "name": "__init__", "signature": "def __init__(self, timeout)"}, {"kind": "method", "line": 19, "name": "dial", "signature": "def dial(self, host, port)"}, {"kind": "method", "line": 28, "name": "__init__", "signature": "def __init__(self, sam_host, sam_port, session_id, destination, timeout)"}, {"kind": "method", "line": 43, "name": "_exchange", "signature": "def _exchange(self, sock, line)"}, {"kind": "method", "line": 56, "name": "_connect", "signature": "def _connect(self)"}, {"kind": "method", "line": 59, "name": "_ensure_session", "signature": "def _ensure_session(self)"}, {"kind": "method", "line": 76, "name": "dial", "signature": "def dial(self, host, port)"}]}, {"id": "cli/tests/test_aa_torrents.py", "kind": "module", "label": "test_aa_torrents.py", "language": "py", "sha256": "da76783f3a2c6d83", "symbol_count": 16, "symbols": [{"kind": "function", "line": 51, "name": "write_jsonl", "signature": "def write_jsonl(path)"}, {"kind": "function", "line": 55, "name": "write_torrents", "signature": "def write_torrents(path)"}, {"kind": "function", "line": 59, "name": "test_parse_record_wrapped_and_raw", "signature": "def test_parse_record_wrapped_and_raw()"}, {"kind": "function", "line": 66, "name": "test_load_torrents_keys_by_url_basename", "signature": "def test_load_torrents_keys_by_url_basename(tmp_path)"}, {"kind": "function", "line": 74, "name": "test_load_torrents_reads_gzip", "signature": "def test_load_torrents_reads_gzip(tmp_path)"}, {"kind": "function", "line": 80, "name": "test_load_torrents_missing_file", "signature": "def test_load_torrents_missing_file(tmp_path)"}, {"kind": "function", "line": 85, "name": "test_build_and_lookup", "signature": "def test_build_and_lookup(tmp_path)"}, {"kind": "function", "line": 100, "name": "test_build_refuses_existing_without_force", "signature": "def test_build_refuses_existing_without_force(tmp_path)"}, {"kind": "function", "line": 110, "name": "test_lookup_without_index", "signature": "def test_lookup_without_index(tmp_path)"}, {"kind": "function", "line": 114, "name": "test_lookup_unresolved_torrent_has_no_magnet", "signature": "def test_lookup_unresolved_torrent_has_no_magnet(tmp_path)"}, {"kind": "function", "line": 124, "name": "test_sync_torrents", "signature": "def test_sync_torrents(tmp_path)"}, {"kind": "function", "line": 136, "name": "test_extract_verified", "signature": "def test_extract_verified(tmp_path)"}, {"kind": "function", "line": 161, "name": "test_extract_skips_non_matching_offsets", "signature": "def test_extract_skips_non_matching_offsets(tmp_path)"}, {"kind": "function", "line": 177, "name": "test_extract_fails_without_match", "signature": "def test_extract_fails_without_match(tmp_path)"}, {"kind": "function", "line": 200, "name": "test_extract_verified_compressed", "signature": "def test_extract_verified_compressed(tmp_path)"}, {"kind": "function", "line": 127, "name": "opener", "signature": "def opener(request, timeout)"}]}, {"id": "cli/tests/test_abi.py", "kind": "module", "label": "test_abi.py", "language": "py", "sha256": "0bf99ea2ef42b7a7", "symbol_count": 8, "symbols": [{"kind": "function", "line": 11, "name": "test_publish_selector_matches_foundry", "signature": "def test_publish_selector_matches_foundry()"}, {"kind": "function", "line": 22, "name": "test_create_collection_selector_matches_foundry", "signature": "def test_create_collection_selector_matches_foundry()"}, {"kind": "function", "line": 26, "name": "test_set_role_selector_matches_foundry", "signature": "def test_set_role_selector_matches_foundry()"}, {"kind": "function", "line": 32, "name": "test_string_roundtrip", "signature": "def test_string_roundtrip()"}, {"kind": "function", "line": 37, "name": "test_encode_abi_mixed_head_and_tail", "signature": "def test_encode_abi_mixed_head_and_tail()"}, {"kind": "function", "line": 44, "name": "test_encode_abi_two_strings", "signature": "def test_encode_abi_two_strings()"}, {"kind": "function", "line": 51, "name": "test_decode_address_from_topic", "signature": "def test_decode_address_from_topic()"}, {"kind": "function", "line": 56, "name": "test_address_masks_to_160_bits", "signature": "def test_address_masks_to_160_bits()"}]}, {"id": "cli/tests/test_ann1.py", "kind": "module", "label": "test_ann1.py", "language": "py", "sha256": "65106b33b991f10a", "symbol_count": 14, "symbols": [{"kind": "function", "line": 22, "name": "_aesgcm", "signature": "def _aesgcm()"}, {"kind": "function", "line": 28, "name": "encrypt_bytes", "signature": "def encrypt_bytes(data, master, label, base)"}, {"kind": "function", "line": 37, "name": "test_decrypts_the_node_vector", "signature": "def test_decrypts_the_node_vector()"}, {"kind": "function", "line": 41, "name": "test_roundtrips_multi_chunk", "signature": "def test_roundtrips_multi_chunk()"}, {"kind": "function", "line": 47, "name": "test_rejects_a_wrong_key", "signature": "def test_rejects_a_wrong_key()"}, {"kind": "function", "line": 52, "name": "test_rejects_a_bad_header", "signature": "def test_rejects_a_bad_header()"}, {"kind": "function", "line": 57, "name": "_build_share", "signature": "def _build_share(root)"}, {"kind": "function", "line": 69, "name": "test_decrypt_share_rebuilds_the_tree", "signature": "def test_decrypt_share_rebuilds_the_tree(tmp_path)"}, {"kind": "function", "line": 79, "name": "test_decrypt_share_keeps_blobs_when_asked", "signature": "def test_decrypt_share_keeps_blobs_when_asked(tmp_path)"}, {"kind": "function", "line": 86, "name": "test_decrypt_share_rejects_a_wrong_key", "signature": "def test_decrypt_share_rejects_a_wrong_key(tmp_path)"}, {"kind": "function", "line": 92, "name": "test_cli_decrypt_cap", "signature": "def test_cli_decrypt_cap(tmp_path, capsys)"}, {"kind": "function", "line": 100, "name": "test_truncated_envelope_leaves_no_partial_file", "signature": "def test_truncated_envelope_leaves_no_partial_file(tmp_path)"}, {"kind": "function", "line": 111, "name": "test_exact_chunk_boundary_and_empty_file", "signature": "def test_exact_chunk_boundary_and_empty_file(tmp_path)"}, {"kind": "function", "line": 121, "name": "test_decrypt_share_rejects_an_ambiguous_blob", "signature": "def test_decrypt_share_rejects_an_ambiguous_blob(tmp_path)"}]}, {"id": "cli/tests/test_bencode.py", "kind": "module", "label": "test_bencode.py", "language": "py", "sha256": "aeaf9861de88616d", "symbol_count": 8, "symbols": [{"kind": "function", "line": 8, "name": "test_known_vectors", "signature": "def test_known_vectors()"}, {"kind": "function", "line": 17, "name": "test_roundtrip", "signature": "def test_roundtrip()"}, {"kind": "function", "line": 23, "name": "test_rejects_unsupported_types", "signature": "def test_rejects_unsupported_types()"}, {"kind": "function", "line": 29, "name": "test_decode_reports_truncated_input", "signature": "def test_decode_reports_truncated_input()"}, {"kind": "function", "line": 34, "name": "test_decode_rejects_malformed_input", "signature": "def test_decode_rejects_malformed_input()"}, {"kind": "function", "line": 42, "name": "_random_value", "signature": "def _random_value(rng, depth)"}, {"kind": "function", "line": 59, "name": "test_roundtrip_deterministic_fuzz", "signature": "def test_roundtrip_deterministic_fuzz()"}, {"kind": "function", "line": 66, "name": "test_decode_only_raises_bencode_error_on_garbage", "signature": "def test_decode_only_raises_bencode_error_on_garbage()"}]}, {"id": "cli/tests/test_bridge.py", "kind": "module", "label": "test_bridge.py", "language": "py", "sha256": "75a0e1875fd1ffed", "symbol_count": 6, "symbols": [{"kind": "function", "line": 8, "name": "test_normalize_md5", "signature": "def test_normalize_md5()"}, {"kind": "function", "line": 14, "name": "test_with_md5_appends_fragment", "signature": "def test_with_md5_appends_fragment()"}, {"kind": "function", "line": 18, "name": "test_with_md5_keeps_other_fragment_params", "signature": "def test_with_md5_keeps_other_fragment_params()"}, {"kind": "function", "line": 22, "name": "test_with_md5_replaces_existing_value", "signature": "def test_with_md5_replaces_existing_value()"}, {"kind": "function", "line": 27, "name": "test_with_md5_rejects_empty_cid", "signature": "def test_with_md5_rejects_empty_cid()"}, {"kind": "function", "line": 32, "name": "test_md5_from_metadata_cid", "signature": "def test_md5_from_metadata_cid()"}]}, {"id": "cli/tests/test_catalog.py", "kind": "module", "label": "test_catalog.py", "language": "py", "sha256": "33ca5de9ef944750", "symbol_count": 17, "symbols": [{"kind": "function", "line": 43, "name": "fake_opener", "signature": "def fake_opener(payload, captured)"}, {"kind": "function", "line": 54, "name": "test_catalog_url_search_encodes_query", "signature": "def test_catalog_url_search_encodes_query()"}, {"kind": "function", "line": 63, "name": "test_catalog_url_uses_rows_without_query", "signature": "def test_catalog_url_uses_rows_without_query()"}, {"kind": "function", "line": 67, "name": "test_limits_are_clamped", "signature": "def test_limits_are_clamped()"}, {"kind": "function", "line": 73, "name": "test_md5_filter_url", "signature": "def test_md5_filter_url()"}, {"kind": "function", "line": 79, "name": "test_md5_filter_rejects_bad_value", "signature": "def test_md5_filter_rejects_bad_value()"}, {"kind": "function", "line": 84, "name": "test_fetch_catalog_parses_rows", "signature": "def test_fetch_catalog_parses_rows()"}, {"kind": "function", "line": 95, "name": "test_fetch_catalog_http_error", "signature": "def test_fetch_catalog_http_error()"}, {"kind": "function", "line": 103, "name": "test_fetch_catalog_invalid_json", "signature": "def test_fetch_catalog_invalid_json()"}, {"kind": "function", "line": 108, "name": "test_lookup_md5_uses_filter", "signature": "def test_lookup_md5_uses_filter()"}, {"kind": "function", "line": 115, "name": "test_format_record", "signature": "def test_format_record()"}, {"kind": "function", "line": 122, "name": "test_record_includes_bridge_fields", "signature": "def test_record_includes_bridge_fields()"}, {"kind": "function", "line": 141, "name": "test_locate_archive_ranks_exact_and_flags_private", "signature": "def test_locate_archive_ranks_exact_and_flags_private()"}, {"kind": "function", "line": 168, "name": "test_locate_archive_without_ocaid_skips_network", "signature": "def test_locate_archive_without_ocaid_skips_network()"}, {"kind": "function", "line": 46, "name": "opener", "signature": "def opener(request, timeout)"}, {"kind": "function", "line": 96, "name": "opener", "signature": "def opener(request, timeout)"}, {"kind": "function", "line": 169, "name": "opener", "signature": "def opener(request, timeout)"}]}, {"id": "cli/tests/test_chain.py", "kind": "module", "label": "test_chain.py", "language": "py", "sha256": "91a609278fa0f327", "symbol_count": 23, "symbols": [{"kind": "class", "line": 16, "name": "ReceiptRpc", "signature": "class ReceiptRpc"}, {"kind": "class", "line": 28, "name": "RevertedRpc", "signature": "class RevertedRpc"}, {"kind": "class", "line": 33, "name": "TxRpc", "signature": "class TxRpc"}, {"kind": "class", "line": 49, "name": "BroadcastRpc", "signature": "class BroadcastRpc"}, {"kind": "function", "line": 59, "name": "test_wait_receipt_with_confirmations", "signature": "def test_wait_receipt_with_confirmations()"}, {"kind": "function", "line": 64, "name": "test_wait_receipt_reverted", "signature": "def test_wait_receipt_reverted()"}, {"kind": "function", "line": 69, "name": "test_build_transaction_eip1559", "signature": "def test_build_transaction_eip1559()"}, {"kind": "function", "line": 78, "name": "test_build_transaction_legacy", "signature": "def test_build_transaction_legacy()"}, {"kind": "function", "line": 84, "name": "test_sign_transaction_binds_chain_id", "signature": "def test_sign_transaction_binds_chain_id()"}, {"kind": "function", "line": 101, "name": "test_broadcast_raw_without_confirm", "signature": "def test_broadcast_raw_without_confirm()"}, {"kind": "class", "line": 107, "name": "FinalizedRpc", "signature": "class FinalizedRpc"}, {"kind": "function", "line": 119, "name": "test_wait_receipt_waits_for_finalized", "signature": "def test_wait_receipt_waits_for_finalized()"}, {"kind": "method", "line": 17, "name": "__init__", "signature": "def __init__(self, head)"}, {"kind": "method", "line": 20, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 24, "name": "block_number", "signature": "def block_number(self)"}, {"kind": "method", "line": 29, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 34, "name": "__init__", "signature": "def __init__(self, base_fee)"}, {"kind": "method", "line": 37, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 45, "name": "chain_id", "signature": "def chain_id(self)"}, {"kind": "method", "line": 50, "name": "__init__", "signature": "def __init__(self)"}, {"kind": "method", "line": 53, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 108, "name": "__init__", "signature": "def __init__(self, finalized_block)"}, {"kind": "method", "line": 111, "name": "call", "signature": "def call(self, method, params)"}]}, {"id": "cli/tests/test_cli.py", "kind": "module", "label": "test_cli.py", "language": "py", "sha256": "36c4a9374054bac4", "symbol_count": 31, "symbols": [{"kind": "function", "line": 9, "name": "test_magnet_command", "signature": "def test_magnet_command(capsys)"}, {"kind": "function", "line": 15, "name": "test_magnet_json", "signature": "def test_magnet_json(capsys)"}, {"kind": "function", "line": 22, "name": "test_invalid_magnet_returns_error", "signature": "def test_invalid_magnet_returns_error(capsys)"}, {"kind": "function", "line": 27, "name": "test_publish_dry_run_prints_calldata", "signature": "def test_publish_dry_run_prints_calldata(capsys)"}, {"kind": "function", "line": 45, "name": "test_index_without_addresses_fails", "signature": "def test_index_without_addresses_fails(capsys)"}, {"kind": "function", "line": 50, "name": "test_keys_encrypt_decrypt_roundtrip", "signature": "def test_keys_encrypt_decrypt_roundtrip(tmp_path)"}, {"kind": "function", "line": 68, "name": "test_keys_generate_refuses_overwrite", "signature": "def test_keys_generate_refuses_overwrite(tmp_path)"}, {"kind": "function", "line": 74, "name": "test_torrent_create_writes_outputs", "signature": "def test_torrent_create_writes_outputs(tmp_path, capsys)"}, {"kind": "function", "line": 102, "name": "test_torrent_create_warns_on_local_tracker", "signature": "def test_torrent_create_warns_on_local_tracker(tmp_path, capsys)"}, {"kind": "function", "line": 121, "name": "test_publish_update_dry_run_uses_update_metadata", "signature": "def test_publish_update_dry_run_uses_update_metadata(capsys)"}, {"kind": "function", "line": 135, "name": "test_catalog_search_prints_records", "signature": "def test_catalog_search_prints_records(capsys, monkeypatch)"}, {"kind": "function", "line": 165, "name": "test_publish_dry_run_embeds_md5", "signature": "def test_publish_dry_run_embeds_md5(capsys)"}, {"kind": "function", "line": 196, "name": "test_catalog_torrents_sync", "signature": "def test_catalog_torrents_sync(capsys, monkeypatch, tmp_path)"}, {"kind": "function", "line": 221, "name": "test_version_flag", "signature": "def test_version_flag(capsys)"}, {"kind": "function", "line": 228, "name": "test_index_checkpoint_resumes", "signature": "def test_index_checkpoint_resumes(monkeypatch, tmp_path, capsys)"}, {"kind": "function", "line": 263, "name": "test_exit_codes", "signature": "def test_exit_codes(monkeypatch)"}, {"kind": "function", "line": 283, "name": "test_broadcast_cli", "signature": "def test_broadcast_cli(monkeypatch, capsys)"}, {"kind": "function", "line": 302, "name": "test_publish_sign_only", "signature": "def test_publish_sign_only(monkeypatch, capsys)"}, {"kind": "class", "line": 234, "name": "FakeRpc", "signature": "class FakeRpc"}, {"kind": "class", "line": 288, "name": "FakeRpc", "signature": "class FakeRpc"}, {"kind": "class", "line": 307, "name": "FakeRpc", "signature": "class FakeRpc"}, {"kind": "method", "line": 235, "name": "__init__", "signature": "def __init__(self, url)"}, {"kind": "method", "line": 238, "name": "block_number", "signature": "def block_number(self)"}, {"kind": "method", "line": 241, "name": "get_logs", "signature": "def get_logs(self, address, topics, start, end)"}, {"kind": "method", "line": 245, "name": "chain_id", "signature": "def chain_id(self)"}, {"kind": "function", "line": 276, "name": "handler", "signature": "def handler(args, error)"}, {"kind": "method", "line": 289, "name": "__init__", "signature": "def __init__(self, url)"}, {"kind": "method", "line": 292, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 308, "name": "__init__", "signature": "def __init__(self, url)"}, {"kind": "method", "line": 311, "name": "call", "signature": "def call(self, method, params)"}, {"kind": "method", "line": 321, "name": "chain_id", "signature": "def chain_id(self)"}]}, {"id": "cli/tests/test_completions.py", "kind": "module", "label": "test_completions.py", "language": "py", "sha256": "c80291e3830076a9", "symbol_count": 3, "symbols": [{"kind": "function", "line": 5, "name": "test_bash_completion_covers_commands_and_flags", "signature": "def test_bash_completion_covers_commands_and_flags()"}, {"kind": "function", "line": 16, "name": "test_zsh_completion_covers_commands", "signature": "def test_zsh_completion_covers_commands()"}, {"kind": "function", "line": 24, "name": "test_completions_command_parses", "signature": "def test_completions_command_parses()"}]}, {"id": "cli/tests/test_config.py", "kind": "module", "label": "test_config.py", "language": "py", "sha256": "3da97279f6903d4f", "symbol_count": 9, "symbols": [{"kind": "function", "line": 8, "name": "write", "signature": "def write(tmp_path, text)"}, {"kind": "function", "line": 14, "name": "test_missing_config", "signature": "def test_missing_config(tmp_path, monkeypatch)"}, {"kind": "function", "line": 20, "name": "test_xdg_path", "signature": "def test_xdg_path(tmp_path, monkeypatch)"}, {"kind": "function", "line": 26, "name": "test_parse_table", "signature": "def test_parse_table(tmp_path)"}, {"kind": "function", "line": 38, "name": "test_top_level_keys", "signature": "def test_top_level_keys(tmp_path)"}, {"kind": "function", "line": 42, "name": "test_invalid_toml", "signature": "def test_invalid_toml(tmp_path)"}, {"kind": "function", "line": 47, "name": "test_cli_defaults_from_config", "signature": "def test_cli_defaults_from_config(tmp_path, monkeypatch)"}, {"kind": "function", "line": 63, "name": "test_env_wins_over_config", "signature": "def test_env_wins_over_config(tmp_path, monkeypatch)"}, {"kind": "function", "line": 70, "name": "test_cache_dir_from_config", "signature": "def test_cache_dir_from_config(tmp_path, monkeypatch)"}]}, {"id": "cli/tests/test_crypto.py", "kind": "module", "label": "test_crypto.py", "language": "py", "sha256": "af85abf032b8a862", "symbol_count": 22, "symbols": [{"kind": "function", "line": 18, "name": "identity", "signature": "def identity()"}, {"kind": "function", "line": 22, "name": "test_roundtrip", "signature": "def test_roundtrip(identity)"}, {"kind": "function", "line": 28, "name": "test_multi_recipient", "signature": "def test_multi_recipient(identity)"}, {"kind": "function", "line": 36, "name": "test_wrong_identity_rejected", "signature": "def test_wrong_identity_rejected(identity)"}, {"kind": "function", "line": 42, "name": "test_tampered_payload_rejected", "signature": "def test_tampered_payload_rejected(identity)"}, {"kind": "function", "line": 51, "name": "test_tampered_recipient_list_rejected", "signature": "def test_tampered_recipient_list_rejected(identity)"}, {"kind": "function", "line": 58, "name": "test_requires_recipient", "signature": "def test_requires_recipient(identity)"}, {"kind": "function", "line": 63, "name": "test_envelope_is_self_describing", "signature": "def test_envelope_is_self_describing(identity)"}, {"kind": "function", "line": 69, "name": "test_rejects_unknown_kem_or_suite", "signature": "def test_rejects_unknown_kem_or_suite(identity)"}, {"kind": "function", "line": 80, "name": "test_old_envelopes_without_kem_fields_still_decrypt", "signature": "def test_old_envelopes_without_kem_fields_still_decrypt(identity)"}, {"kind": "function", "line": 90, "name": "_drop_recipients", "signature": "def _drop_recipients(envelope)"}, {"kind": "function", "line": 94, "name": "_empty_recipients", "signature": "def _empty_recipients(envelope)"}, {"kind": "function", "line": 98, "name": "_null_payload", "signature": "def _null_payload(envelope)"}, {"kind": "function", "line": 102, "name": "_payload_without_data", "signature": "def _payload_without_data(envelope)"}, {"kind": "function", "line": 106, "name": "_recipient_without_kem_ct", "signature": "def _recipient_without_kem_ct(envelope)"}, {"kind": "function", "line": 110, "name": "_bad_version", "signature": "def _bad_version(envelope)"}, {"kind": "function", "line": 114, "name": "_bad_alg", "signature": "def _bad_alg(envelope)"}, {"kind": "function", "line": 130, "name": "test_malformed_envelopes_fail_cleanly", "signature": "def test_malformed_envelopes_fail_cleanly(identity, mutate)"}, {"kind": "function", "line": 139, "name": "test_non_object_envelope_rejected", "signature": "def test_non_object_envelope_rejected(identity)"}, {"kind": "function", "line": 145, "name": "test_flipping_any_sealed_byte_is_rejected", "signature": "def test_flipping_any_sealed_byte_is_rejected(identity, target)"}, {"kind": "function", "line": 173, "name": "test_container_roundtrip_and_legacy_fallback", "signature": "def test_container_roundtrip_and_legacy_fallback(identity)"}, {"kind": "function", "line": 185, "name": "test_container_rejects_bad_header", "signature": "def test_container_rejects_bad_header(identity)"}]}, {"id": "cli/tests/test_doctor.py", "kind": "module", "label": "test_doctor.py", "language": "py", "sha256": "dceb5ea4863a0097", "symbol_count": 9, "symbols": [{"kind": "function", "line": 13, "name": "test_python_check", "signature": "def test_python_check()"}, {"kind": "function", "line": 17, "name": "test_secret_permissions", "signature": "def test_secret_permissions(tmp_path)"}, {"kind": "function", "line": 27, "name": "test_cache_check", "signature": "def test_cache_check(tmp_path, monkeypatch)"}, {"kind": "function", "line": 39, "name": "test_rpc_check", "signature": "def test_rpc_check()"}, {"kind": "function", "line": 52, "name": "test_run_checks_with_rpc", "signature": "def test_run_checks_with_rpc(tmp_path, monkeypatch)"}, {"kind": "class", "line": 40, "name": "Good", "signature": "class Good"}, {"kind": "class", "line": 44, "name": "Bad", "signature": "class Bad"}, {"kind": "method", "line": 41, "name": "block_number", "signature": "def block_number(self)"}, {"kind": "method", "line": 45, "name": "block_number", "signature": "def block_number(self)"}]}, {"id": "cli/tests/test_encryption_bdd.py", "kind": "module", "label": "test_encryption_bdd.py", "language": "py", "sha256": "d4bbff5b8104fc1b", "symbol_count": 8, "symbols": [{"kind": "function", "line": 19, "name": "test_recipient_decrypts", "signature": "def test_recipient_decrypts()"}, {"kind": "function", "line": 24, "name": "test_other_identity_cannot_decrypt", "signature": "def test_other_identity_cannot_decrypt()"}, {"kind": "function", "line": 29, "name": "ml_kem_identity", "signature": "def ml_kem_identity()"}, {"kind": "function", "line": 34, "name": "another_identity", "signature": "def another_identity()"}, {"kind": "function", "line": 39, "name": "encrypt_to_identity", "signature": "def encrypt_to_identity(identity)"}, {"kind": "function", "line": 44, "name": "encrypt_to_first", "signature": "def encrypt_to_first(identity, other)"}, {"kind": "function", "line": 49, "name": "decrypts", "signature": "def decrypts(identity, envelope)"}, {"kind": "function", "line": 54, "name": "cannot_decrypt", "signature": "def cannot_decrypt(other, envelope)"}]}, {"id": "cli/tests/test_events.py", "kind": "module", "label": "test_events.py", "language": "py", "sha256": "8abef24d0305ed13", "symbol_count": 9, "symbols": [{"kind": "function", "line": 15, "name": "topic", "signature": "def topic(raw)"}, {"kind": "function", "line": 19, "name": "address_topic", "signature": "def address_topic(address)"}, {"kind": "function", "line": 23, "name": "log", "signature": "def log(topics, data, block, index)"}, {"kind": "function", "line": 33, "name": "test_decode_published", "signature": "def test_decode_published()"}, {"kind": "function", "line": 57, "name": "test_decode_metadata_updated", "signature": "def test_decode_metadata_updated()"}, {"kind": "function", "line": 69, "name": "test_decode_withdrawn", "signature": "def test_decode_withdrawn()"}, {"kind": "function", "line": 78, "name": "test_decode_collection_created", "signature": "def test_decode_collection_created()"}, {"kind": "function", "line": 97, "name": "test_decode_member_changed", "signature": "def test_decode_member_changed()"}, {"kind": "function", "line": 115, "name": "test_unknown_topic_returns_none", "signature": "def test_unknown_topic_returns_none()"}]}, {"id": "cli/tests/test_index.py", "kind": "module", "label": "test_index.py", "language": "py", "sha256": "b9279200fdae8243", "symbol_count": 8, "symbols": [{"kind": "function", "line": 9, "name": "base", "signature": "def base(kind, event)"}, {"kind": "function", "line": 15, "name": "events", "signature": "def events()"}, {"kind": "function", "line": 82, "name": "test_merge_dedupes_and_folds_updates", "signature": "def test_merge_dedupes_and_folds_updates()"}, {"kind": "function", "line": 95, "name": "test_restore_clears_withdrawn", "signature": "def test_restore_clears_withdrawn()"}, {"kind": "function", "line": 100, "name": "test_member_roles_and_export", "signature": "def test_member_roles_and_export()"}, {"kind": "function", "line": 110, "name": "test_reputation_counts", "signature": "def test_reputation_counts()"}, {"kind": "function", "line": 116, "name": "test_archive_flag", "signature": "def test_archive_flag()"}, {"kind": "function", "line": 124, "name": "test_dedupe_events_by_tx_and_log_index", "signature": "def test_dedupe_events_by_tx_and_log_index()"}]}, {"id": "cli/tests/test_ipfs.py", "kind": "module", "label": "test_ipfs.py", "language": "py", "sha256": "6ae10f94ca0a203a", "symbol_count": 14, "symbols": [{"kind": "class", "line": 10, "name": "_Handler", "signature": "class _Handler(BaseHTTPRequestHandler)"}, {"kind": "function", "line": 39, "name": "ipfs_server", "signature": "def ipfs_server()"}, {"kind": "function", "line": 53, "name": "api", "signature": "def api(server)"}, {"kind": "function", "line": 57, "name": "test_expected_raw_cid_v1_structure", "signature": "def test_expected_raw_cid_v1_structure()"}, {"kind": "function", "line": 69, "name": "test_add_file_verifies_cid", "signature": "def test_add_file_verifies_cid(tmp_path, ipfs_server)"}, {"kind": "function", "line": 78, "name": "test_add_file_rejects_wrong_cid", "signature": "def test_add_file_rejects_wrong_cid(tmp_path, ipfs_server)"}, {"kind": "function", "line": 85, "name": "test_add_file_can_skip_verification", "signature": "def test_add_file_can_skip_verification(tmp_path, ipfs_server)"}, {"kind": "function", "line": 91, "name": "test_cat_from_apis_falls_back", "signature": "def test_cat_from_apis_falls_back(ipfs_server)"}, {"kind": "function", "line": 97, "name": "test_cat_from_apis_reports_failures", "signature": "def test_cat_from_apis_reports_failures(ipfs_server)"}, {"kind": "function", "line": 102, "name": "test_add_to_apis_requires_agreement", "signature": "def test_add_to_apis_requires_agreement(tmp_path, ipfs_server)"}, {"kind": "function", "line": 112, "name": "test_add_to_apis_rejects_disagreement", "signature": "def test_add_to_apis_rejects_disagreement(tmp_path, ipfs_server)"}, {"kind": "function", "line": 124, "name": "test_add_to_apis_rejects_wrong_cid", "signature": "def test_add_to_apis_rejects_wrong_cid(tmp_path, ipfs_server)"}, {"kind": "method", "line": 11, "name": "do_POST", "signature": "def do_POST(self)"}, {"kind": "method", "line": 34, "name": "log_message", "signature": "def log_message(self)"}]}, {"id": "cli/tests/test_keccak.py", "kind": "module", "label": "test_keccak.py", "language": "py", "sha256": "e955bc53194e47e0", "symbol_count": 3, "symbols": [{"kind": "function", "line": 13, "name": "test_known_vectors", "signature": "def test_known_vectors()"}, {"kind": "function", "line": 18, "name": "test_event_topic_matches_foundry", "signature": "def test_event_topic_matches_foundry()"}, {"kind": "function", "line": 23, "name": "test_always_32_bytes", "signature": "def test_always_32_bytes()"}]}, {"id": "cli/tests/test_laws.py", "kind": "module", "label": "test_laws.py", "language": "py", "sha256": "9b62ed9a1436e0b1", "symbol_count": 6, "symbols": [{"kind": "function", "line": 4, "name": "role_name", "signature": "def role_name(role)"}, {"kind": "function", "line": 14, "name": "clamp", "signature": "def clamp(value, low, high)"}, {"kind": "function", "line": 23, "name": "test_role_name_none", "signature": "def test_role_name_none()"}, {"kind": "function", "line": 28, "name": "test_role_name_owner", "signature": "def test_role_name_owner()"}, {"kind": "function", "line": 33, "name": "test_clamp_inside", "signature": "def test_clamp_inside()"}, {"kind": "function", "line": 38, "name": "test_clamp_below", "signature": "def test_clamp_below()"}]}, {"id": "cli/tests/test_magnet.py", "kind": "module", "label": "test_magnet.py", "language": "py", "sha256": "a6c0516dc9b6e066", "symbol_count": 6, "symbols": [{"kind": "function", "line": 10, "name": "test_parse_v2_magnet", "signature": "def test_parse_v2_magnet()"}, {"kind": "function", "line": 21, "name": "test_parse_v1_hex_magnet_left_pads", "signature": "def test_parse_v1_hex_magnet_left_pads()"}, {"kind": "function", "line": 27, "name": "test_parse_v1_base32_magnet", "signature": "def test_parse_v1_base32_magnet()"}, {"kind": "function", "line": 33, "name": "test_v2_wins_when_both_present", "signature": "def test_v2_wins_when_both_present()"}, {"kind": "function", "line": 40, "name": "test_multiple_trackers_and_webseeds", "signature": "def test_multiple_trackers_and_webseeds()"}, {"kind": "function", "line": 63, "name": "test_invalid_magnets", "signature": "def test_invalid_magnets(uri)"}]}, {"id": "cli/tests/test_node.py", "kind": "module", "label": "test_node.py", "language": "py", "sha256": "87a65f650386d679", "symbol_count": 15, "symbols": [{"kind": "function", "line": 29, "name": "universe", "signature": "def universe(count)"}, {"kind": "function", "line": 44, "name": "test_parse_size", "signature": "def test_parse_size()"}, {"kind": "function", "line": 55, "name": "test_format_size", "signature": "def test_format_size()"}, {"kind": "function", "line": 60, "name": "test_init_and_load_identity", "signature": "def test_init_and_load_identity(tmp_path)"}, {"kind": "function", "line": 71, "name": "test_load_identity_missing", "signature": "def test_load_identity_missing(tmp_path)"}, {"kind": "function", "line": 76, "name": "test_load_nodes", "signature": "def test_load_nodes(tmp_path)"}, {"kind": "function", "line": 92, "name": "test_rank_nodes_is_deterministic_and_distinct", "signature": "def test_rank_nodes_is_deterministic_and_distinct()"}, {"kind": "function", "line": 100, "name": "test_weight_influences_top_choice", "signature": "def test_weight_influences_top_choice()"}, {"kind": "function", "line": 107, "name": "test_plan_assigns_replicas", "signature": "def test_plan_assigns_replicas()"}, {"kind": "function", "line": 113, "name": "test_plan_replication_clamped_to_nodes", "signature": "def test_plan_replication_clamped_to_nodes()"}, {"kind": "function", "line": 118, "name": "test_fill_respects_quota_and_rarity", "signature": "def test_fill_respects_quota_and_rarity()"}, {"kind": "function", "line": 127, "name": "test_fill_skips_items_that_do_not_fit", "signature": "def test_fill_skips_items_that_do_not_fit()"}, {"kind": "function", "line": 134, "name": "test_manifest_roundtrip", "signature": "def test_manifest_roundtrip(tmp_path)"}, {"kind": "function", "line": 153, "name": "test_cli_init_assign_status", "signature": "def test_cli_init_assign_status(tmp_path, capsys)"}, {"kind": "function", "line": 179, "name": "test_node_server_serves_manifest_and_ranges", "signature": "def test_node_server_serves_manifest_and_ranges(tmp_path)"}]}, {"id": "cli/tests/test_publish_bdd.py", "kind": "module", "label": "test_publish_bdd.py", "language": "py", "sha256": "6e44d5f3c8874253", "symbol_count": 9, "symbols": [{"kind": "function", "line": 10, "name": "context", "signature": "def context()"}, {"kind": "function", "line": 18, "name": "test_publish_dry_run", "signature": "def test_publish_dry_run()"}, {"kind": "function", "line": 23, "name": "test_publish_invalid_magnet", "signature": "def test_publish_invalid_magnet()"}, {"kind": "function", "line": 28, "name": "run_publish_dry_run", "signature": "def run_publish_dry_run(context, capsys)"}, {"kind": "function", "line": 46, "name": "run_publish_invalid", "signature": "def run_publish_invalid(context, capsys)"}, {"kind": "function", "line": 56, "name": "exits_successfully", "signature": "def exits_successfully(context)"}, {"kind": "function", "line": 61, "name": "output_has_selector", "signature": "def output_has_selector(context)"}, {"kind": "function", "line": 66, "name": "exits_with_error", "signature": "def exits_with_error(context)"}, {"kind": "function", "line": 71, "name": "error_mentions_magnet", "signature": "def error_mentions_magnet(context)"}]}, {"id": "cli/tests/test_seed.py", "kind": "module", "label": "test_seed.py", "language": "py", "sha256": "a08ae9225ed0bfb1", "symbol_count": 12, "symbols": [{"kind": "function", "line": 7, "name": "fake_lt", "signature": "def fake_lt()"}, {"kind": "function", "line": 50, "name": "test_seed_persistent_writes_resume", "signature": "def test_seed_persistent_writes_resume(tmp_path, monkeypatch)"}, {"kind": "function", "line": 61, "name": "test_seed_persistent_reloads_resume", "signature": "def test_seed_persistent_reloads_resume(tmp_path, monkeypatch)"}, {"kind": "class", "line": 11, "name": "SaveAlert", "signature": "class SaveAlert"}, {"kind": "class", "line": 22, "name": "Session", "signature": "class Session"}, {"kind": "method", "line": 12, "name": "__init__", "signature": "def __init__(self, params)"}, {"kind": "method", "line": 23, "name": "__init__", "signature": "def __init__(self, settings)"}, {"kind": "method", "line": 29, "name": "add_torrent", "signature": "def add_torrent(self, params)"}, {"kind": "method", "line": 39, "name": "pop_alerts", "signature": "def pop_alerts(self)"}, {"kind": "method", "line": 43, "name": "pause", "signature": "def pause(self)"}, {"kind": "class", "line": 33, "name": "Handle", "signature": "class Handle"}, {"kind": "method", "line": 34, "name": "save_resume_data", "signature": "def save_resume_data(self)"}]}, {"id": "cli/tests/test_torrent.py", "kind": "module", "label": "test_torrent.py", "language": "py", "sha256": "1aead222bfeb858e", "symbol_count": 13, "symbols": [{"kind": "function", "line": 18, "name": "test_single_file_torrent", "signature": "def test_single_file_torrent(tmp_path)"}, {"kind": "function", "line": 38, "name": "encode_info", "signature": "def encode_info(info)"}, {"kind": "function", "line": 44, "name": "test_folder_torrent_sorts_and_spans_files", "signature": "def test_folder_torrent_sorts_and_spans_files(tmp_path)"}, {"kind": "function", "line": 59, "name": "test_magnet_roundtrips_through_registry_parser", "signature": "def test_magnet_roundtrips_through_registry_parser(tmp_path)"}, {"kind": "function", "line": 68, "name": "test_webseeds_land_in_metainfo_and_magnet", "signature": "def test_webseeds_land_in_metainfo_and_magnet(tmp_path)"}, {"kind": "function", "line": 78, "name": "test_deterministic_for_same_content", "signature": "def test_deterministic_for_same_content(tmp_path)"}, {"kind": "function", "line": 87, "name": "test_private_flag", "signature": "def test_private_flag(tmp_path)"}, {"kind": "function", "line": 94, "name": "test_rejects_invalid_inputs", "signature": "def test_rejects_invalid_inputs(tmp_path)"}, {"kind": "function", "line": 108, "name": "test_symlinks_are_not_shared", "signature": "def test_symlinks_are_not_shared(tmp_path)"}, {"kind": "function", "line": 123, "name": "test_choose_piece_length_scales", "signature": "def test_choose_piece_length_scales()"}, {"kind": "function", "line": 131, "name": "test_build_magnet_validates_hash", "signature": "def test_build_magnet_validates_hash()"}, {"kind": "function", "line": 138, "name": "test_is_local_url", "signature": "def test_is_local_url()"}, {"kind": "function", "line": 157, "name": "test_v1_infohash_matches_create_torrent_oracle", "signature": "def test_v1_infohash_matches_create_torrent_oracle(tmp_path)"}]}, {"id": "cli/tests/test_transport.py", "kind": "module", "label": "test_transport.py", "language": "py", "sha256": "b7fa361b5b308a12", "symbol_count": 9, "symbols": [{"kind": "class", "line": 9, "name": "FakeSam", "signature": "class FakeSam(ThreadingTCPServer)"}, {"kind": "class", "line": 31, "name": "Handler", "signature": "class Handler(StreamRequestHandler)"}, {"kind": "function", "line": 60, "name": "test_sam_transport_dials_through_bridge", "signature": "def test_sam_transport_dials_through_bridge()"}, {"kind": "function", "line": 75, "name": "test_sam_transport_reports_rejection", "signature": "def test_sam_transport_reports_rejection()"}, {"kind": "method", "line": 12, "name": "__init__", "signature": "def __init__(self)"}, {"kind": "method", "line": 19, "name": "port", "signature": "def port(self)"}, {"kind": "method", "line": 22, "name": "__enter__", "signature": "def __enter__(self)"}, {"kind": "method", "line": 26, "name": "__exit__", "signature": "def __exit__(self)"}, {"kind": "method", "line": 32, "name": "handle", "signature": "def handle(self)"}]}, {"id": "cli/tests/test_vectors.py", "kind": "module", "label": "test_vectors.py", "language": "py", "sha256": "462cdab2dd6a54af", "symbol_count": 4, "symbols": [{"kind": "function", "line": 13, "name": "load", "signature": "def load(name)"}, {"kind": "function", "line": 17, "name": "test_hkdf_sha256_rfc5869", "signature": "def test_hkdf_sha256_rfc5869()"}, {"kind": "function", "line": 28, "name": "test_aes_256_gcm_nist", "signature": "def test_aes_256_gcm_nist()"}, {"kind": "function", "line": 39, "name": "test_mlkem768_cctv", "signature": "def test_mlkem768_cctv()"}]}, {"id": "contracts/lib/forge-std/scripts/vm.py", "kind": "module", "label": "vm.py", "language": "py", "sha256": "2f83d7c534df0339", "symbol_count": 75, "symbols": [{"kind": "function", "line": 31, "name": "main", "signature": "def main()"}, {"kind": "function", "line": 112, "name": "update_interface_ids", "signature": "def update_interface_ids(safe, unsafe)"}, {"kind": "class", "line": 128, "name": "CmpCheatcode", "signature": "class CmpCheatcode"}, {"kind": "function", "line": 144, "name": "cmp_cheatcode", "signature": "def cmp_cheatcode(a, b)"}, {"kind": "function", "line": 157, "name": "prefix_with_group_headers", "signature": "def prefix_with_group_headers(cheats)"}, {"kind": "function", "line": 172, "name": "group", "signature": "def group(s)"}, {"kind": "class", "line": 180, "name": "Visibility", "signature": "class Visibility(PyEnum)"}, {"kind": "class", "line": 190, "name": "Mutability", "signature": "class Mutability(PyEnum)"}, {"kind": "class", "line": 199, "name": "Function", "signature": "class Function"}, {"kind": "class", "line": 243, "name": "Cheatcode", "signature": "class Cheatcode"}, {"kind": "class", "line": 265, "name": "Error", "signature": "class Error"}, {"kind": "class", "line": 280, "name": "Event", "signature": "class Event"}, {"kind": "class", "line": 295, "name": "EnumVariant", "signature": "class EnumVariant"}, {"kind": "class", "line": 304, "name": "Enum", "signature": "class Enum"}, {"kind": "class", "line": 323, "name": "StructField", "signature": "class StructField"}, {"kind": "class", "line": 334, "name": "Struct", "signature": "class Struct"}, {"kind": "class", "line": 353, "name": "Cheatcodes", "signature": "class Cheatcodes"}, {"kind": "class", "line": 394, "name": "Item", "signature": "class Item(PyEnum)"}, {"kind": "class", "line": 402, "name": "ItemOrder", "signature": "class ItemOrder"}, {"kind": "class", "line": 427, "name": "CheatcodesPrinter", "signature": "class CheatcodesPrinter"}, {"kind": "function", "line": 97, "name": "memory_to_calldata", "signature": "def memory_to_calldata(m)"}, {"kind": "method", "line": 131, "name": "__init__", "signature": "def __init__(self, cheatcode)"}, {"kind": "method", "line": 134, "name": "__lt__", "signature": "def __lt__(self, other)"}, {"kind": "method", "line": 137, "name": "__eq__", "signature": "def __eq__(self, other)"}, {"kind": "method", "line": 140, "name": "__gt__", "signature": "def __gt__(self, other)"}, {"kind": "method", "line": 186, "name": "__str__", "signature": "def __str__(self)"}, {"kind": "method", "line": 195, "name": "__str__", "signature": "def __str__(self)"}, {"kind": "method", "line": 209, "name": "__init__", "signature": "def __init__(self, id, description, declaration, visibility, mutability, signature, selector, selector_bytes)"}, {"kind": "method", "line": 230, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 249, "name": "__init__", "signature": "def __init__(self, func, group, status, safety)"}, {"kind": "method", "line": 256, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 270, "name": "__init__", "signature": "def __init__(self, name, description, declaration)"}, {"kind": "method", "line": 276, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 285, "name": "__init__", "signature": "def __init__(self, name, description, declaration)"}, {"kind": "method", "line": 291, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 299, "name": "__init__", "signature": "def __init__(self, name, description)"}, {"kind": "method", "line": 309, "name": "__init__", "signature": "def __init__(self, name, description, variants)"}, {"kind": "method", "line": 315, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 328, "name": "__init__", "signature": "def __init__(self, name, ty, description)"}, {"kind": "method", "line": 339, "name": "__init__", "signature": "def __init__(self, name, description, fields)"}, {"kind": "method", "line": 345, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 360, "name": "__init__", "signature": "def __init__(self, errors, events, enums, structs, cheatcodes)"}, {"kind": "method", "line": 375, "name": "from_dict", "signature": "def from_dict(d)"}, {"kind": "method", "line": 385, "name": "from_json", "signature": "def from_json(s)"}, {"kind": "method", "line": 389, "name": "from_json_file", "signature": "def from_json_file(file_path)"}, {"kind": "method", "line": 405, "name": "__init__", "signature": "def __init__(self, list)"}, {"kind": "method", "line": 411, "name": "get_list", "signature": "def get_list(self)"}, {"kind": "method", "line": 415, "name": "default", "signature": "def default()"}, {"kind": "method", "line": 443, "name": "__init__", "signature": "def __init__(self, buffer, prelude, spdx_identifier, solidity_requirement, block_doc_style, indent_level, indent_with, nl_str, items_order)"}, {"kind": "method", "line": 473, "name": "finish", "signature": "def finish(self)"}, {"kind": "method", "line": 478, "name": "p_contract", "signature": "def p_contract(self, contract, name, inherits)"}, {"kind": "method", "line": 497, "name": "_p_items", "signature": "def _p_items(self, contract)"}, {"kind": "method", "line": 512, "name": "p_prelude", "signature": "def p_prelude(self, contract)"}, {"kind": "method", "line": 525, "name": "p_errors", "signature": "def p_errors(self, errors)"}, {"kind": "method", "line": 529, "name": "p_error", "signature": "def p_error(self, error)"}, {"kind": "method", "line": 533, "name": "p_events", "signature": "def p_events(self, events)"}, {"kind": "method", "line": 537, "name": "p_event", "signature": "def p_event(self, event)"}, {"kind": "method", "line": 541, "name": "p_enums", "signature": "def p_enums(self, enums)"}, {"kind": "method", "line": 545, "name": "p_enum", "signature": "def p_enum(self, enum)"}, {"kind": "method", "line": 551, "name": "p_enum_variants", "signature": "def p_enum_variants(self, variants)"}, {"kind": "method", "line": 562, "name": "p_structs", "signature": "def p_structs(self, structs)"}, {"kind": "method", "line": 566, "name": "p_struct", "signature": "def p_struct(self, struct)"}, {"kind": "method", "line": 572, "name": "p_struct_fields", "signature": "def p_struct_fields(self, fields)"}, {"kind": "method", "line": 576, "name": "p_struct_field", "signature": "def p_struct_field(self, field)"}, {"kind": "method", "line": 580, "name": "p_functions", "signature": "def p_functions(self, cheatcodes)"}, {"kind": "method", "line": 584, "name": "p_function", "signature": "def p_function(self, func)"}, {"kind": "method", "line": 588, "name": "_p_comment", "signature": "def _p_comment(self, s, doc)"}, {"kind": "method", "line": 623, "name": "_with_indent", "signature": "def _with_indent(self, f)"}, {"kind": "method", "line": 628, "name": "_p_line", "signature": "def _p_line(self, f)"}, {"kind": "method", "line": 633, "name": "_p_indented", "signature": "def _p_indented(self, f)"}, {"kind": "method", "line": 637, "name": "_p_indent", "signature": "def _p_indent(self)"}, {"kind": "method", "line": 641, "name": "_p_nl", "signature": "def _p_nl(self)"}, {"kind": "method", "line": 644, "name": "_p_str", "signature": "def _p_str(self, txt)"}, {"kind": "method", "line": 647, "name": "_inc_indent", "signature": "def _inc_indent(self)"}, {"kind": "method", "line": 650, "name": "_dec_indent", "signature": "def _dec_indent(self)"}]}, {"id": "deploy/cloudflared_tunnel.sh", "kind": "module", "label": "cloudflared_tunnel.sh", "language": "sh", "sha256": "0089e2b7a07d945d", "symbol_count": 1, "symbols": [{"kind": "function", "line": 21, "name": "cleanup"}]}, {"id": "deploy/install_cloudflared.sh", "kind": "module", "label": "install_cloudflared.sh", "language": "sh", "sha256": "0cb0e13258ef0dbf", "symbol_count": 0, "symbols": []}, {"id": "deploy/install_kubo.sh", "kind": "module", "label": "install_kubo.sh", "language": "sh", "sha256": "0a2d00bd366af738", "symbol_count": 0, "symbols": []}, {"id": "deploy/ipfs_mirror.sh", "kind": "module", "label": "ipfs_mirror.sh", "language": "sh", "sha256": "f29b4d78ca6cb4fd", "symbol_count": 0, "symbols": []}, {"id": "gateway/src/abi.ts", "kind": "module", "label": "abi.ts", "language": "ts", "sha256": "d9fd15b51f90d08f", "symbol_count": 0, "symbols": []}, {"id": "gateway/src/bridge.ts", "kind": "module", "label": "bridge.ts", "language": "ts", "sha256": "ae82c198c70b777e", "symbol_count": 7, "symbols": [{"kind": "function", "line": 15, "name": "normalizeMd5"}, {"kind": "function", "line": 20, "name": "md5FromMetadataCid"}, {"kind": "function", "line": 29, "name": "parseMd5List"}, {"kind": "function", "line": 39, "name": "groupEntriesByMd5"}, {"kind": "function", "line": 49, "name": "availabilityFor"}, {"kind": "function", "line": 60, "name": "registrySnapshot"}, {"kind": "function", "line": 16, "name": "value"}]}, {"id": "gateway/src/catalog.ts", "kind": "module", "label": "catalog.ts", "language": "ts", "sha256": "26fc7f4b03bb12cb", "symbol_count": 9, "symbols": [{"kind": "function", "line": 36, "name": "normalizeCatalogQuery"}, {"kind": "function", "line": 40, "name": "normalizeCatalogLimit"}, {"kind": "function", "line": 46, "name": "normalizeCatalogOffset"}, {"kind": "function", "line": 52, "name": "catalogUrl"}, {"kind": "function", "line": 70, "name": "text"}, {"kind": "function", "line": 74, "name": "integer"}, {"kind": "function", "line": 78, "name": "parseCatalog"}, {"kind": "function", "line": 114, "name": "fetchCatalog"}, {"kind": "function", "line": 128, "name": "catalogTtl"}]}, {"id": "gateway/src/chain.ts", "kind": "module", "label": "chain.ts", "language": "ts", "sha256": "3f58f9fdf730532f", "symbol_count": 2, "symbols": [{"kind": "function", "line": 18, "name": "publicClient"}, {"kind": "function", "line": 22, "name": "cacheTtl"}]}, {"id": "gateway/src/ens.ts", "kind": "module", "label": "ens.ts", "language": "ts", "sha256": "7305b2cca242c437", "symbol_count": 2, "symbols": [{"kind": "function", "line": 8, "name": "normalizeEnsName"}, {"kind": "function", "line": 17, "name": "resolveGatewayUrl"}]}, {"id": "gateway/src/entries.ts", "kind": "module", "label": "entries.ts", "language": "ts", "sha256": "ee869bf2d47ecc19", "symbol_count": 3, "symbols": [{"kind": "function", "line": 17, "name": "normalizeLimit"}, {"kind": "function", "line": 23, "name": "filterEntries"}, {"kind": "function", "line": 33, "name": "fetchEntries"}]}, {"id": "gateway/src/index.ts", "kind": "module", "label": "index.ts", "language": "ts", "sha256": "197f193f4b5522e7", "symbol_count": 0, "symbols": []}, {"id": "gateway/src/tracker-protocol.ts", "kind": "module", "label": "tracker-protocol.ts", "language": "ts", "sha256": "7671adaa4463433a", "symbol_count": 5, "symbols": [{"kind": "function", "line": 30, "name": "text"}, {"kind": "function", "line": 34, "name": "signal"}, {"kind": "function", "line": 49, "name": "parseTrackerMessage"}, {"kind": "function", "line": 88, "name": "chooseTargets"}, {"kind": "function", "line": 103, "name": "isOriginAllowed"}]}, {"id": "gateway/src/tracker.ts", "kind": "module", "label": "tracker.ts", "language": "ts", "sha256": "882d4ba0432677fa", "symbol_count": 9, "symbols": [{"kind": "class", "line": 11, "name": "TrackerRoom"}, {"kind": "method", "line": 12, "name": "constructor"}, {"kind": "method", "line": 17, "name": "fetch"}, {"kind": "method", "line": 30, "name": "webSocketMessage"}, {"kind": "method", "line": 85, "name": "webSocketClose"}, {"kind": "method", "line": 91, "name": "peerIdOf"}, {"kind": "method", "line": 95, "name": "infoHashOf"}, {"kind": "method", "line": 99, "name": "attachmentOf"}, {"kind": "method", "line": 103, "name": "send"}]}, {"id": "gateway/src/ui.ts", "kind": "module", "label": "ui.ts", "language": "ts", "sha256": "9a588e930d8bddde", "symbol_count": 4, "symbols": [{"kind": "function", "line": 104, "name": "cell"}, {"kind": "function", "line": 111, "name": "magnetFor"}, {"kind": "function", "line": 120, "name": "short"}, {"kind": "function", "line": 126, "name": "load"}]}, {"id": "gateway/test/bridge.test.ts", "kind": "module", "label": "bridge.test.ts", "language": "ts", "sha256": "bc38d7a2378b0b54", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/catalog.test.ts", "kind": "module", "label": "catalog.test.ts", "language": "ts", "sha256": "57b98a23fed29018", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/ens.test.ts", "kind": "module", "label": "ens.test.ts", "language": "ts", "sha256": "1882d946d430f3a4", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/entries.test.ts", "kind": "module", "label": "entries.test.ts", "language": "ts", "sha256": "0743cf23b0b9ff68", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/tracker-protocol.test.ts", "kind": "module", "label": "tracker-protocol.test.ts", "language": "ts", "sha256": "a3afbc1fb32c4a2c", "symbol_count": 0, "symbols": []}, {"id": "gateway/test/tracker.test.ts", "kind": "module", "label": "tracker.test.ts", "language": "ts", "sha256": "1164dc9bdd5af254", "symbol_count": 7, "symbols": [{"kind": "function", "line": 25, "name": "makeRoom"}, {"kind": "function", "line": 33, "name": "announce"}, {"kind": "function", "line": 48, "name": "asSocket"}, {"kind": "class", "line": 5, "name": "FakeSocket"}, {"kind": "method", "line": 9, "name": "send"}, {"kind": "method", "line": 13, "name": "serializeAttachment"}, {"kind": "method", "line": 17, "name": "deserializeAttachment"}]}, {"id": "gateway/test/ui.test.ts", "kind": "module", "label": "ui.test.ts", "language": "ts", "sha256": "38e6c234ea59dbe0", "symbol_count": 0, "symbols": []}, {"id": "indexer/src/events.ts", "kind": "module", "label": "events.ts", "language": "ts", "sha256": "eb759964ae301a10", "symbol_count": 8, "symbols": [{"kind": "function", "line": 49, "name": "base"}, {"kind": "function", "line": 58, "name": "decodeRegistryLog"}, {"kind": "function", "line": 110, "name": "decodeCollectionsLog"}, {"kind": "function", "line": 329, "name": "bucket"}, {"kind": "class", "line": 213, "name": "IndexBuilder"}, {"kind": "method", "line": 220, "name": "fromDocument"}, {"kind": "method", "line": 233, "name": "apply"}, {"kind": "method", "line": 325, "name": "toDocument"}]}, {"id": "indexer/src/scan.ts", "kind": "module", "label": "scan.ts", "language": "ts", "sha256": "84dccf2816384693", "symbol_count": 3, "symbols": [{"kind": "function", "line": 26, "name": "viemScanClient"}, {"kind": "function", "line": 42, "name": "scanOnce"}, {"kind": "function", "line": 55, "name": "previous"}]}, {"id": "indexer/src/worker.ts", "kind": "module", "label": "worker.ts", "language": "ts", "sha256": "7367bb3f32ab7696", "symbol_count": 2, "symbols": [{"kind": "method", "line": 6, "name": "scheduled"}, {"kind": "method", "line": 20, "name": "fetch"}]}, {"id": "indexer/test/events.test.ts", "kind": "module", "label": "events.test.ts", "language": "ts", "sha256": "6e368d1b4518fd7b", "symbol_count": 7, "symbols": [{"kind": "function", "line": 15, "name": "log"}, {"kind": "function", "line": 105, "name": "populated"}, {"kind": "function", "line": 10, "name": "INFOHASH"}, {"kind": "function", "line": 11, "name": "COLLECTION"}, {"kind": "function", "line": 12, "name": "ALICE"}, {"kind": "function", "line": 13, "name": "BOB"}, {"kind": "function", "line": 98, "name": "event"}]}, {"id": "indexer/test/scan.test.ts", "kind": "module", "label": "scan.test.ts", "language": "ts", "sha256": "34586a658d533056", "symbol_count": 10, "symbols": [{"kind": "function", "line": 22, "name": "publishedLog"}, {"kind": "function", "line": 52, "name": "fakeClient"}, {"kind": "function", "line": 71, "name": "env"}, {"kind": "function", "line": 5, "name": "REGISTRY"}, {"kind": "function", "line": 6, "name": "COLLECTIONS"}, {"kind": "function", "line": 95, "name": "document"}, {"kind": "function", "line": 120, "name": "document"}, {"kind": "class", "line": 8, "name": "FakeKV"}, {"kind": "method", "line": 11, "name": "get"}, {"kind": "method", "line": 17, "name": "put"}]}, {"id": "indexer/test/worker.test.ts", "kind": "module", "label": "worker.test.ts", "language": "ts", "sha256": "b2283bca318925ba", "symbol_count": 4, "symbols": [{"kind": "function", "line": 16, "name": "makeEnv"}, {"kind": "class", "line": 4, "name": "FakeKV"}, {"kind": "method", "line": 7, "name": "get"}, {"kind": "method", "line": 11, "name": "put"}]}, {"id": "scripts/check_no_rce.py", "kind": "module", "label": "check_no_rce.py", "language": "py", "sha256": "3b0b8af3394476cc", "symbol_count": 1, "symbols": [{"kind": "function", "line": 27, "name": "main", "signature": "def main()"}]}, {"id": "scripts/demo_f0.sh", "kind": "module", "label": "demo_f0.sh", "language": "sh", "sha256": "2d00ae08de1a64b8", "symbol_count": 2, "symbols": [{"kind": "function", "line": 13, "name": "cleanup"}, {"kind": "function", "line": 27, "name": "deploy"}]}, {"doc": "Bootstraps a download from the real on-chain index: publishes an entry with anna publish against a local Registry (bytes32 infohash), reads it back from the gateway and downloads with fetch_private using the 40-hex infohash. No cloudflared: the daemon webseed is addressed locally.", "id": "scripts/e2e_bootstrap_index.sh", "kind": "module", "label": "e2e_bootstrap_index.sh", "language": "sh", "sha256": "6664a8d62fcf6326", "symbol_count": 1, "symbols": [{"kind": "function", "line": 27, "name": "cleanup"}]}, {"id": "scripts/e2e_browser.sh", "kind": "module", "label": "e2e_browser.sh", "language": "sh", "sha256": "aebb299ce66c3ff3", "symbol_count": 3, "symbols": [{"kind": "function", "line": 16, "name": "cleanup"}, {"kind": "function", "line": 21, "name": "wait_rpc"}, {"kind": "function", "line": 30, "name": "deploy"}]}, {"doc": "Prueba: 1) el gateway IPFS sirve como webseed (Range incluido), 2) failover daemon->mirror a mitad de transferencia, 3) solo ciphertext ANN1 toca IPFS.", "id": "scripts/e2e_ipfs_mirror_local.sh", "kind": "module", "label": "e2e_ipfs_mirror_local.sh", "language": "sh", "sha256": "e54f088aa959ae1c", "symbol_count": 2, "symbols": [{"kind": "function", "line": 9, "name": "free_port"}, {"kind": "function", "line": 61, "name": "rewrite"}]}, {"id": "scripts/e2e_local.sh", "kind": "module", "label": "e2e_local.sh", "language": "sh", "sha256": "f9530d0980cba804", "symbol_count": 3, "symbols": [{"kind": "function", "line": 15, "name": "cleanup"}, {"kind": "function", "line": 20, "name": "wait_for_rpc"}, {"kind": "function", "line": 29, "name": "deploy"}]}, {"doc": "Proves webseed failover in fetch_private: the torrent's url-list points at daemon A, --webseed adds daemon B, A dies mid-transfer and B completes.", "id": "scripts/e2e_webseed_retry_local.sh", "kind": "module", "label": "e2e_webseed_retry_local.sh", "language": "sh", "sha256": "c3e9b98b8513afe8", "symbol_count": 1, "symbols": [{"kind": "function", "line": 21, "name": "cleanup"}]}, {"id": "scripts/e2e_webseed_rotation.sh", "kind": "module", "label": "e2e_webseed_rotation.sh", "language": "sh", "sha256": "ddf7ab059e9fb406", "symbol_count": 4, "symbols": [{"kind": "function", "line": 17, "name": "cleanup"}, {"kind": "function", "line": 47, "name": "rpc"}, {"kind": "function", "line": 63, "name": "decode_ws"}, {"kind": "function", "line": 64, "name": "wait_ws"}]}, {"doc": "Proves the client-side webseed hot-swap without cloudflared: aria2 starts downloading from daemon A, A dies, aria2.changeUri points it at daemon B and the download must finish with a matching sha256.", "id": "scripts/e2e_webseed_swap_local.sh", "kind": "module", "label": "e2e_webseed_swap_local.sh", "language": "sh", "sha256": "e3519fef609c6751", "symbol_count": 2, "symbols": [{"kind": "function", "line": 20, "name": "cleanup"}, {"kind": "function", "line": 73, "name": "rpc"}]}, {"id": "scripts/interop_crypto.sh", "kind": "module", "label": "interop_crypto.sh", "language": "sh", "sha256": "8c3a228062a4c7f0", "symbol_count": 0, "symbols": []}, {"id": "scripts/interop_torrent.sh", "kind": "module", "label": "interop_torrent.sh", "language": "sh", "sha256": "0bbab822b1659387", "symbol_count": 0, "symbols": []}, {"id": "scripts/mutants.py", "kind": "module", "label": "mutants.py", "language": "py", "sha256": "daa1e3fa4b8778c7", "symbol_count": 6, "symbols": [{"kind": "function", "line": 36, "name": "mutate", "signature": "def mutate(source)"}, {"kind": "function", "line": 48, "name": "run_python", "signature": "def run_python(project, test_file)"}, {"kind": "function", "line": 66, "name": "run_forge", "signature": "def run_forge(project)"}, {"kind": "function", "line": 80, "name": "python_mutants", "signature": "def python_mutants()"}, {"kind": "function", "line": 111, "name": "solidity_mutants", "signature": "def solidity_mutants()"}, {"kind": "function", "line": 144, "name": "main", "signature": "def main()"}]}, {"doc": "Dedicated tor instance exposing local ports as onion services. usage: onion_up.sh <workdir> <socksPort> <name:localPort> [<name:localPort>...]", "id": "scripts/onion_up.sh", "kind": "module", "label": "onion_up.sh", "language": "sh", "sha256": "cfd352c47d8c738b", "symbol_count": 0, "symbols": []}, {"id": "scripts/resilient_tracker.sh", "kind": "module", "label": "resilient_tracker.sh", "language": "sh", "sha256": "835064933903101a", "symbol_count": 2, "symbols": [{"kind": "function", "line": 18, "name": "cleanup"}, {"kind": "function", "line": 24, "name": "publish"}]}, {"id": "scripts/sandbox.sh", "kind": "module", "label": "sandbox.sh", "language": "sh", "sha256": "f6c94e6bbf1470cd", "symbol_count": 0, "symbols": []}, {"id": "scripts/share_local.sh", "kind": "module", "label": "share_local.sh", "language": "sh", "sha256": "c66d9dc9ae9d3933", "symbol_count": 6, "symbols": [{"kind": "function", "line": 51, "name": "cleanup"}, {"kind": "function", "line": 77, "name": "deploy"}, {"kind": "function", "line": 220, "name": "write_metadata"}, {"kind": "function", "line": 243, "name": "publish_entry"}, {"kind": "function", "line": 254, "name": "write_share_json"}, {"kind": "function", "line": 268, "name": "write_private_artifacts"}]}, {"id": "web/e2e/daemon.spec.ts", "kind": "module", "label": "daemon.spec.ts", "language": "ts", "sha256": "d1dfef91d4a227f9", "symbol_count": 2, "symbols": [{"kind": "function", "line": 13, "name": "freePort"}, {"kind": "function", "line": 30, "name": "run"}]}, {"id": "web/e2e/private.spec.ts", "kind": "module", "label": "private.spec.ts", "language": "ts", "sha256": "f15ccb7a47bc5041", "symbol_count": 2, "symbols": [{"kind": "function", "line": 14, "name": "parseRange"}, {"kind": "function", "line": 114, "name": "walk"}]}, {"id": "web/e2e/transfer.spec.ts", "kind": "module", "label": "transfer.spec.ts", "language": "ts", "sha256": "8c407bd384400557", "symbol_count": 1, "symbols": [{"kind": "function", "line": 10, "name": "sha256"}]}, {"id": "web/playwright.config.ts", "kind": "module", "label": "playwright.config.ts", "language": "ts", "sha256": "9bb4755f5db716ec", "symbol_count": 0, "symbols": []}, {"id": "web/src/App.tsx", "kind": "module", "label": "App.tsx", "language": "tsx", "sha256": "03650a69b03072d7", "symbol_count": 2, "symbols": [{"kind": "function", "line": 15, "name": "App"}, {"kind": "function", "line": 20, "name": "openDownload"}]}, {"id": "web/src/components/CatalogPanel.tsx", "kind": "module", "label": "CatalogPanel.tsx", "language": "tsx", "sha256": "c96eb52e473422df", "symbol_count": 3, "symbols": [{"kind": "function", "line": 8, "name": "sizeLabel"}, {"kind": "function", "line": 15, "name": "CatalogPanel"}, {"kind": "function", "line": 27, "name": "load"}]}, {"id": "web/src/components/CollectionsPanel.tsx", "kind": "module", "label": "CollectionsPanel.tsx", "language": "tsx", "sha256": "fa07d161af327a64", "symbol_count": 5, "symbols": [{"kind": "function", "line": 9, "name": "CollectionsPanel"}, {"kind": "function", "line": 48, "name": "run"}, {"kind": "function", "line": 62, "name": "create"}, {"kind": "function", "line": 72, "name": "grant"}, {"kind": "function", "line": 82, "name": "archive"}]}, {"id": "web/src/components/DownloadPanel.tsx", "kind": "module", "label": "DownloadPanel.tsx", "language": "tsx", "sha256": "64ac5b78b3745521", "symbol_count": 5, "symbols": [{"kind": "function", "line": 9, "name": "DownloadPanel"}, {"kind": "function", "line": 26, "name": "start"}, {"kind": "function", "line": 35, "name": "addTorrentFile"}, {"kind": "function", "line": 46, "name": "save"}, {"kind": "function", "line": 55, "name": "decryptFile"}]}, {"id": "web/src/components/IdentityPanel.tsx", "kind": "module", "label": "IdentityPanel.tsx", "language": "tsx", "sha256": "fad1cc2e9eee090e", "symbol_count": 5, "symbols": [{"kind": "function", "line": 6, "name": "IdentityPanel"}, {"kind": "function", "line": 10, "name": "create"}, {"kind": "function", "line": 17, "name": "remove"}, {"kind": "function", "line": 22, "name": "exportIdentity"}, {"kind": "function", "line": 30, "name": "importIdentity"}]}, {"id": "web/src/components/IndexBrowser.tsx", "kind": "module", "label": "IndexBrowser.tsx", "language": "tsx", "sha256": "c0ca76becf00ac63", "symbol_count": 1, "symbols": [{"kind": "function", "line": 6, "name": "IndexBrowser"}]}, {"id": "web/src/components/PrivatePanel.tsx", "kind": "module", "label": "PrivatePanel.tsx", "language": "tsx", "sha256": "f7298e8108cfaae9", "symbol_count": 4, "symbols": [{"kind": "function", "line": 5, "name": "PrivatePanel"}, {"kind": "function", "line": 13, "name": "append"}, {"kind": "function", "line": 15, "name": "run"}, {"kind": "function", "line": 22, "name": "onProgress"}]}, {"id": "web/src/components/SeedPanel.tsx", "kind": "module", "label": "SeedPanel.tsx", "language": "tsx", "sha256": "b76965075a93472e", "symbol_count": 3, "symbols": [{"kind": "function", "line": 10, "name": "SeedPanel"}, {"kind": "function", "line": 20, "name": "start"}, {"kind": "function", "line": 48, "name": "publish"}]}, {"id": "web/src/components/WalletBar.tsx", "kind": "module", "label": "WalletBar.tsx", "language": "tsx", "sha256": "c1ddd90977b771e4", "symbol_count": 1, "symbols": [{"kind": "function", "line": 5, "name": "WalletBar"}]}, {"id": "web/src/lib/config.ts", "kind": "module", "label": "config.ts", "language": "ts", "sha256": "37de5bb15c0b4cb3", "symbol_count": 5, "symbols": [{"kind": "function", "line": 15, "name": "defaultGateway"}, {"kind": "function", "line": 21, "name": "GATEWAY_URL"}, {"kind": "function", "line": 25, "name": "REGISTRY_ADDRESS"}, {"kind": "function", "line": 28, "name": "COLLECTIONS_ADDRESS"}, {"kind": "function", "line": 42, "name": "ZERO_COLLECTION"}]}, {"id": "web/src/lib/contracts.ts", "kind": "module", "label": "contracts.ts", "language": "ts", "sha256": "f23cdba0dc80875b", "symbol_count": 0, "symbols": []}, {"id": "web/src/lib/crypto.ts", "kind": "module", "label": "crypto.ts", "language": "ts", "sha256": "481f735cd4b86040", "symbol_count": 15, "symbols": [{"kind": "function", "line": 29, "name": "unpackEnvelope"}, {"kind": "function", "line": 47, "name": "toBase64"}, {"kind": "function", "line": 53, "name": "fromBase64"}, {"kind": "function", "line": 60, "name": "generateIdentity"}, {"kind": "function", "line": 70, "name": "toBytes"}, {"kind": "function", "line": 76, "name": "publicKeyOf"}, {"kind": "function", "line": 80, "name": "secretKeyOf"}, {"kind": "function", "line": 84, "name": "parsePublicKeys"}, {"kind": "function", "line": 96, "name": "deriveKey"}, {"kind": "function", "line": 114, "name": "aesEncrypt"}, {"kind": "function", "line": 129, "name": "aesDecrypt"}, {"kind": "function", "line": 144, "name": "aad"}, {"kind": "function", "line": 152, "name": "encrypt"}, {"kind": "function", "line": 189, "name": "decrypt"}, {"kind": "function", "line": 39, "name": "length"}]}, {"id": "web/src/lib/files.ts", "kind": "module", "label": "files.ts", "language": "ts", "sha256": "2267e098ad266310", "symbol_count": 2, "symbols": [{"kind": "function", "line": 1, "name": "safeFileName"}, {"kind": "function", "line": 8, "name": "downloadBlob"}]}, {"id": "web/src/lib/gateway.ts", "kind": "module", "label": "gateway.ts", "language": "ts", "sha256": "4535a1d8f0bb90c5", "symbol_count": 6, "symbols": [{"kind": "function", "line": 55, "name": "getJson"}, {"kind": "function", "line": 61, "name": "getEntries"}, {"kind": "function", "line": 67, "name": "getCollections"}, {"kind": "function", "line": 72, "name": "getMembers"}, {"kind": "function", "line": 77, "name": "searchCatalog"}, {"kind": "function", "line": 90, "name": "checkAvailability"}]}, {"id": "web/src/lib/magnet.ts", "kind": "module", "label": "magnet.ts", "language": "ts", "sha256": "a7e55dea79a56919", "symbol_count": 4, "symbols": [{"kind": "function", "line": 1, "name": "registryInfohash"}, {"kind": "function", "line": 8, "name": "magnetFromInfohash"}, {"kind": "function", "line": 25, "name": "infohashFromMagnet"}, {"kind": "function", "line": 43, "name": "trackerUrlFor"}]}, {"doc": "Node storage adapter for private-fetch core (fs-backed random access). Test/CLI use.", "id": "web/src/lib/private-fetch-node.js", "kind": "module", "label": "private-fetch-node.js", "language": "js", "sha256": "c95bbe1920c9e879", "symbol_count": 13, "symbols": [{"kind": "function", "line": 5, "name": "nodeStorage"}, {"kind": "function", "line": 7, "name": "abs"}, {"kind": "function", "line": 8, "name": "fd"}, {"kind": "method", "line": 10, "name": "ensureDir"}, {"kind": "method", "line": 11, "name": "fileSize"}, {"kind": "method", "line": 12, "name": "writeAt"}, {"kind": "method", "line": 19, "name": "truncate"}, {"kind": "method", "line": 24, "name": "readAt"}, {"kind": "method", "line": 32, "name": "readAll"}, {"kind": "method", "line": 33, "name": "writeAll"}, {"kind": "method", "line": 34, "name": "rename"}, {"kind": "method", "line": 35, "name": "remove"}, {"kind": "method", "line": 36, "name": "close"}]}, {"id": "web/src/lib/private-fetch-opfs.d.ts", "kind": "module", "label": "private-fetch-opfs.d.ts", "language": "ts", "sha256": "262493482c8b8b24", "symbol_count": 1, "symbols": [{"kind": "function", "line": 7, "name": "opfsStorage"}]}, {"doc": "Browser OPFS storage adapter for private-fetch core. Main-thread async OPFS (Chromium; Firefox with OPFS). Random access via createWritable+seek. rename uses move() (O(1), preserves streaming RAM). For heavy use, move to a Worker with createSyncAccessHandle. Verify in a real browser with web/e2e/private.spec.ts.", "id": "web/src/lib/private-fetch-opfs.js", "kind": "module", "label": "private-fetch-opfs.js", "language": "js", "sha256": "33b5994c689de87c", "symbol_count": 13, "symbols": [{"doc": "Browser OPFS storage adapter for private-fetch core. Main-thread async OPFS (Chromium; Firefox with OPFS). Random access via createWritable+seek. rename uses move() (O(1), preserves streaming RAM). For heavy use, move to a Worker with createSyncAccessHandle. Verify in a real browser with web/e2e/private.spec.ts.", "kind": "function", "line": 5, "name": "opfsStorage"}, {"kind": "function", "line": 8, "name": "dirHandle"}, {"kind": "function", "line": 13, "name": "fileHandle"}, {"kind": "method", "line": 19, "name": "ensureDir"}, {"kind": "method", "line": 20, "name": "fileSize"}, {"kind": "method", "line": 21, "name": "writeAt"}, {"kind": "method", "line": 26, "name": "truncate"}, {"kind": "method", "line": 31, "name": "readAt"}, {"kind": "method", "line": 35, "name": "readAll"}, {"kind": "method", "line": 36, "name": "writeAll"}, {"kind": "method", "line": 41, "name": "rename"}, {"kind": "method", "line": 51, "name": "remove"}, {"kind": "method", "line": 56, "name": "exportFile"}]}, {"id": "web/src/lib/private-fetch.d.ts", "kind": "module", "label": "private-fetch.d.ts", "language": "ts", "sha256": "4b2eb67ada57d774", "symbol_count": 4, "symbols": [{"kind": "function", "line": 34, "name": "privateFetch"}, {"kind": "function", "line": 44, "name": "canon"}, {"kind": "function", "line": 45, "name": "safePath"}, {"kind": "function", "line": 46, "name": "normalizeWebseed"}]}, {"doc": "anna private-mode fetch core: platform-agnostic (browser + Node), zero deps. Uses globalThis.crypto.subtle (WebCrypto) + fetch + a storage adapter. Verified HTTP pieces (SHA-1), live webseed rotation, resume, ANN1 capability decrypt.", "id": "web/src/lib/private-fetch.js", "kind": "module", "label": "private-fetch.js", "language": "js", "sha256": "dddaab540b302835", "symbol_count": 23, "symbols": [{"kind": "function", "line": 8, "name": "bdecode"}, {"kind": "function", "line": 21, "name": "bencodeInfo"}, {"kind": "function", "line": 28, "name": "cat"}, {"kind": "function", "line": 31, "name": "canon"}, {"kind": "function", "line": 37, "name": "safePath"}, {"kind": "function", "line": 42, "name": "normalizeWebseed"}, {"kind": "function", "line": 54, "name": "sha1"}, {"kind": "function", "line": 55, "name": "blobKey"}, {"kind": "function", "line": 60, "name": "nonce"}, {"kind": "function", "line": 62, "name": "decryptFile"}, {"kind": "function", "line": 86, "name": "privateFetch"}, {"kind": "function", "line": 10, "name": "val"}, {"kind": "function", "line": 20, "name": "str"}, {"kind": "function", "line": 29, "name": "hex"}, {"kind": "function", "line": 52, "name": "b64urlToBytes"}, {"kind": "function", "line": 100, "name": "getJson"}, {"kind": "function", "line": 101, "name": "entryFromIndex"}, {"kind": "function", "line": 106, "name": "payloadOf"}, {"kind": "function", "line": 145, "name": "refreshIndex"}, {"kind": "function", "line": 155, "name": "fileUrl"}, {"kind": "function", "line": 158, "name": "fetchRange"}, {"kind": "function", "line": 164, "name": "fetchPiece"}, {"kind": "function", "line": 188, "name": "saveResume"}]}, {"id": "web/src/lib/storage.ts", "kind": "module", "label": "storage.ts", "language": "ts", "sha256": "5306fc9c9addf5d9", "symbol_count": 3, "symbols": [{"kind": "function", "line": 5, "name": "loadIdentity"}, {"kind": "function", "line": 15, "name": "saveIdentity"}, {"kind": "function", "line": 19, "name": "clearIdentity"}]}, {"id": "web/src/lib/torrent.ts", "kind": "module", "label": "torrent.ts", "language": "ts", "sha256": "ba93007c5cb6e768", "symbol_count": 5, "symbols": [{"kind": "function", "line": 8, "name": "torrentClient"}, {"kind": "function", "line": 21, "name": "seedFile"}, {"kind": "function", "line": 39, "name": "snapshot"}, {"kind": "function", "line": 50, "name": "addSource"}, {"kind": "function", "line": 64, "name": "saveTorrentFile"}]}, {"id": "web/src/lib/useWallet.ts", "kind": "module", "label": "useWallet.ts", "language": "ts", "sha256": "d7ee2aa38b28b3ee", "symbol_count": 1, "symbols": [{"kind": "function", "line": 12, "name": "useWallet"}]}, {"id": "web/src/lib/wallet.ts", "kind": "module", "label": "wallet.ts", "language": "ts", "sha256": "a8c48c395ab404fd", "symbol_count": 6, "symbols": [{"kind": "function", "line": 12, "name": "injectedProvider"}, {"kind": "function", "line": 18, "name": "connectWallet"}, {"kind": "function", "line": 25, "name": "sendTransaction"}, {"kind": "function", "line": 30, "name": "switchChain"}, {"kind": "function", "line": 13, "name": "provider"}, {"kind": "function", "line": 20, "name": "accounts"}]}, {"id": "web/src/main.tsx", "kind": "module", "label": "main.tsx", "language": "tsx", "sha256": "e6d981f361c60a02", "symbol_count": 0, "symbols": []}, {"id": "web/test/crypto.test.ts", "kind": "module", "label": "crypto.test.ts", "language": "ts", "sha256": "98f1b315fc4f4d9f", "symbol_count": 0, "symbols": []}, {"id": "web/test/files.test.ts", "kind": "module", "label": "files.test.ts", "language": "ts", "sha256": "85447f9817b14273", "symbol_count": 0, "symbols": []}, {"id": "web/test/gateway.test.ts", "kind": "module", "label": "gateway.test.ts", "language": "ts", "sha256": "2bde5a4d34ff1f36", "symbol_count": 0, "symbols": []}, {"id": "web/test/interop.test.ts", "kind": "module", "label": "interop.test.ts", "language": "ts", "sha256": "97a0a42b51ed2a6f", "symbol_count": 0, "symbols": []}, {"id": "web/test/magnet.test.ts", "kind": "module", "label": "magnet.test.ts", "language": "ts", "sha256": "36cb97771b47e4b9", "symbol_count": 1, "symbols": [{"kind": "function", "line": 12, "name": "xtOf"}]}, {"id": "web/vite.config.ts", "kind": "module", "label": "vite.config.ts", "language": "ts", "sha256": "e241b9beb7c97ff7", "symbol_count": 0, "symbols": []}], "type": "CodePropertyGraph", "version": "1.0"}
```

---

## Architecture Reference

### JS (3 files)

#### `private-fetch-node.js`
**Path:** `web/src/lib/private-fetch-node.js`
**File Doc:** *Node storage adapter for private-fetch core (fs-backed random access). Test/CLI use.*

**Functions:**
- `nodeStorage` (line 5)
- `abs` (line 7)
- `fd` (line 8)

**Methods:**
- `ensureDir` (line 10)
- `fileSize` (line 11)
- `writeAt` (line 12)
- `truncate` (line 19)
- `readAt` (line 24)
- `readAll` (line 32)
- `writeAll` (line 33)
- `rename` (line 34)
- `remove` (line 35)
- `close` (line 36)

#### `private-fetch-opfs.js`
**Path:** `web/src/lib/private-fetch-opfs.js`
**File Doc:** *Browser OPFS storage adapter for private-fetch core. Main-thread async OPFS (Chromium; Firefox with OPFS). Random access via createWritable+seek. rename uses move() (O(1), preserves streaming RAM). For heavy use, move to a Worker with createSyncAccessHandle. Verify in a real browser with web/e2e/private.spec.ts.*

**Functions:**
- `opfsStorage` (line 5) - *Browser OPFS storage adapter for private-fetch core. Main-thread async OPFS (Chromium; Firefox with OPFS). Random access via createWritable+seek. rename uses move() (O(1), preserves streaming RAM). For heavy use, move to a Worker with createSyncAccessHandle. Verify in a real browser with web/e2e/private.spec.ts.*
- `dirHandle` (line 8)
- `fileHandle` (line 13)

**Methods:**
- `ensureDir` (line 19)
- `fileSize` (line 20)
- `writeAt` (line 21)
- `truncate` (line 26)
- `readAt` (line 31)
- `readAll` (line 35)
- `writeAll` (line 36)
- `rename` (line 41)
- `remove` (line 51)
- `exportFile` (line 56)

#### `private-fetch.js`
**Path:** `web/src/lib/private-fetch.js`
**File Doc:** *anna private-mode fetch core: platform-agnostic (browser + Node), zero deps. Uses globalThis.crypto.subtle (WebCrypto) + fetch + a storage adapter. Verified HTTP pieces (SHA-1), live webseed rotation, resume, ANN1 capability decrypt.*

**Functions:**
- `bdecode` (line 8)
- `bencodeInfo` (line 21)
- `cat` (line 28)
- `canon` (line 31)
- `safePath` (line 37)
- `normalizeWebseed` (line 42)
- `sha1` (line 54)
- `blobKey` (line 55)
- `nonce` (line 60)
- `decryptFile` (line 62)
- `privateFetch` (line 86)
- `val` (line 10)
- `str` (line 20)
- `hex` (line 29)
- `b64urlToBytes` (line 52)
- `getJson` (line 100)
- `entryFromIndex` (line 101)
- `payloadOf` (line 106)
- `refreshIndex` (line 145)
- `fileUrl` (line 155)
- `fetchRange` (line 158)
- `fetchPiece` (line 164)
- `saveResume` (line 188)

### PY (52 files)

#### `__init__.py`
**Path:** `cli/src/anna_cli/__init__.py`

*No symbols extracted*

#### `aa_torrents.py`
**Path:** `cli/src/anna_cli/aa_torrents.py`

**Classes:**
- `TorrentsError` (line 47) `class TorrentsError(ValueError)`
- `TorrentInfo` (line 52) `class TorrentInfo`
- `TorrentMatch` (line 63) `class TorrentMatch`
- `ExtractedFile` (line 332) `class ExtractedFile`

**Functions:**
- `cache_dir` (line 73) `def cache_dir()`
- `torrents_json_path` (line 86) `def torrents_json_path()`
- `offsets_index_path` (line 90) `def offsets_index_path()`
- `sync_torrents` (line 94) `def sync_torrents()`
- `load_torrents` (line 124) `def load_torrents(path)`
- `_iter_lines` (line 161) `def _iter_lines(source)`
- `parse_record` (line 179) `def parse_record(payload)`
- `build_index` (line 202) `def build_index(source, db_path)`
- `lookup` (line 277) `def lookup(md5)`
- `print_matches` (line 317) `def print_matches(matches, out)`
- `extract_verified` (line 337) `def extract_verified(container, matches, md5, filesize, out)` - *Pull the file at a byte offset out of a container and verify its md5.*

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

#### `ann1.py`
**Path:** `cli/src/anna_cli/ann1.py`
**File Doc:** *ANN1 capability envelopes: chunked AES-256-GCM with a per-blob HKDF key.  Mirror of scripts/anna_crypto.mjs so native-client downloads (KTorrent and friends) can be decrypted with `anna decrypt-cap`:  "ANN1" (4) + baseNonce (8) + chunks of (ciphertext <= 1 MiB + 16-byte tag) chunk i nonce = baseNonce || BE32(i) key = HKDF-SHA256(master, salt="", info="anna-cap-v1/" + label, 32)*

**Classes:**
- `Ann1Error` (line 20) `class Ann1Error(RuntimeError)`

**Functions:**
- `_aesgcm` (line 24) `def _aesgcm()`
- `_hkdf` (line 32) `def _hkdf()`
- `key_from_b64url` (line 41) `def key_from_b64url(value)`
- `derive_key` (line 52) `def derive_key(master, label)`
- `_nonce` (line 57) `def _nonce(base, index)`
- `decrypt_bytes` (line 61) `def decrypt_bytes(data, key)`
- `decrypt_file` (line 83) `def decrypt_file(src, dst, master, label)`
- `_decrypt_file_into` (line 93) `def _decrypt_file_into(src, dst, key)`
- `_safe_component` (line 119) `def _safe_component(part)`
- `decrypt_share` (line 125) `def decrypt_share(in_dir, out_dir, master, keep_blobs)`

#### `bencode.py`
**Path:** `cli/src/anna_cli/bencode.py`

**Classes:**
- `BencodeError` (line 4) `class BencodeError(ValueError)`

**Functions:**
- `encode` (line 8) `def encode(value)`
- `decode` (line 30) `def decode(data)`
- `_decode` (line 37) `def _decode(data, offset)`

#### `bridge.py`
**Path:** `cli/src/anna_cli/bridge.py`

**Classes:**
- `BridgeError` (line 9) `class BridgeError(ValueError)`

**Functions:**
- `normalize_md5` (line 13) `def normalize_md5(value)`
- `with_md5` (line 20) `def with_md5(metadata_cid, md5)` - *Attach the catalog md5 to a metadata URI as a query-style fragment.

The fragment is client-side only, so the on-chain CID keeps resolving the
same document while indexers can read the md5 without fetching it.*
- `md5_from_metadata_cid` (line 36) `def md5_from_metadata_cid(metadata_cid)`

#### `catalog.py`
**Path:** `cli/src/anna_cli/catalog.py`

**Classes:**
- `CatalogError` (line 25) `class CatalogError(Exception)`
- `CatalogRecord` (line 30) `class CatalogRecord`
- `ArchiveMatch` (line 51) `class ArchiveMatch`

**Functions:**
- `normalize_query` (line 61) `def normalize_query(query)`
- `normalize_limit` (line 65) `def normalize_limit(limit)`
- `normalize_offset` (line 69) `def normalize_offset(offset)`
- `_base_params` (line 73) `def _base_params(dataset, config, split)`
- `catalog_url` (line 77) `def catalog_url(query)`
- `md5_filter_url` (line 97) `def md5_filter_url(md5)`
- `_request_json` (line 115) `def _request_json(url)`
- `_text` (line 138) `def _text(row, name)`
- `_integer` (line 143) `def _integer(row, name)`
- `_as_int` (line 148) `def _as_int(value)`
- `_ocaids` (line 155) `def _ocaids(row)`
- `record_from_row` (line 166) `def record_from_row(row)`
- `parse_payload` (line 185) `def parse_payload(payload)`
- `fetch_catalog` (line 200) `def fetch_catalog(query)`
- `lookup_md5` (line 224) `def lookup_md5(md5)`
- `archive_metadata_url` (line 239) `def archive_metadata_url(ocaid)`
- `archive_item_url` (line 243) `def archive_item_url(ocaid)`
- `locate_archive` (line 247) `def locate_archive(record)`
- `format_record` (line 289) `def format_record(record)`
- `format_detail` (line 298) `def format_detail(record)`

**Methods:**
- `to_dict` (line 46) `def to_dict(self)`

#### `chain.py`
**Path:** `cli/src/anna_cli/chain.py`

**Classes:**
- `ChainError` (line 12) `class ChainError(RuntimeError)`

**Functions:**
- `load_key` (line 16) `def load_key(env)`
- `address_of` (line 23) `def address_of(private_key)`
- `wait_receipt` (line 29) `def wait_receipt(rpc, tx_hash, timeout, confirmations, finalized)`
- `build_transaction` (line 56) `def build_transaction(rpc, private_key, to, data, value)`
- `sign_transaction` (line 81) `def sign_transaction(private_key, transaction)`
- `broadcast_raw` (line 91) `def broadcast_raw(rpc, raw, confirm, confirmations, finalized)`
- `_send` (line 104) `def _send(rpc, private_key, to, data, value, confirm, confirmations)`
- `send_call` (line 122) `def send_call(rpc, private_key, to, signature)`
- `sign_call` (line 134) `def sign_call(rpc, private_key, to, signature)`
- `send_value` (line 146) `def send_value(rpc, private_key, to, amount_wei, confirm)`
- `call_uint` (line 150) `def call_uint(rpc, to, signature)`

#### `completions.py`
**Path:** `cli/src/anna_cli/completions.py`

**Functions:**
- `command_tree` (line 8) `def command_tree(parser)`
- `_arms` (line 19) `def _arms(options, children, prefix)`
- `bash_completion` (line 25) `def bash_completion(parser)`
- `zsh_completion` (line 43) `def zsh_completion(parser)`

#### `config.py`
**Path:** `cli/src/anna_cli/config.py`

**Classes:**
- `Config` (line 18) `class Config`

**Functions:**
- `config_path` (line 9) `def config_path()`
- `load_config` (line 25) `def load_config(path)`
- `text` (line 38) `def text(name)`

#### `crypto.py`
**Path:** `cli/src/anna_cli/crypto.py`

**Classes:**
- `CryptoUnavailable` (line 19) `class CryptoUnavailable(RuntimeError)`

**Functions:**
- `_require` (line 23) `def _require()`
- `b64e` (line 34) `def b64e(raw)`
- `b64d` (line 38) `def b64d(text)`
- `generate_identity` (line 42) `def generate_identity()`
- `public_key_of` (line 53) `def public_key_of(identity)`
- `secret_key_of` (line 57) `def secret_key_of(identity)`
- `hkdf_sha256` (line 61) `def hkdf_sha256(ikm, salt, info, length)`
- `aes_gcm_encrypt` (line 66) `def aes_gcm_encrypt(key, nonce, data, aad)`
- `aes_gcm_decrypt` (line 71) `def aes_gcm_decrypt(key, nonce, data, aad)`
- `_derive` (line 76) `def _derive(shared_secret, kem_ciphertext)`
- `_aad` (line 80) `def _aad(alg, recipients)`
- `encrypt` (line 86) `def encrypt(plaintext, public_keys)`
- `decrypt` (line 110) `def decrypt(envelope, secret_key)`
- `pack_envelope` (line 151) `def pack_envelope(envelope)`
- `unpack_envelope` (line 161) `def unpack_envelope(data)` - *Read the versioned binary container, or a legacy bare-JSON envelope.*

#### `doctor.py`
**Path:** `cli/src/anna_cli/doctor.py`

**Classes:**
- `Check` (line 20) `class Check`

**Functions:**
- `check_python` (line 26) `def check_python(minimum)`
- `check_optional` (line 32) `def check_optional(module, extra)`
- `check_secret` (line 38) `def check_secret(path)`
- `check_cache` (line 46) `def check_cache(path)`
- `check_rpc` (line 55) `def check_rpc(url, rpc_factory)`
- `run_checks` (line 63) `def run_checks(rpc_url, rpc_factory)`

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
- `dedupe_events` (line 101) `def dedupe_events(events)` - *Drop repeated logs by (tx, logIndex), keeping the first occurrence.

Events without a transaction hash are never deduped: they cannot be told
apart safely.*
- `merge_events` (line 120) `def merge_events(events)`
- `reputation` (line 128) `def reputation(index)`
- `to_json` (line 144) `def to_json(index)`
- `bucket` (line 131) `def bucket(address)`

#### `ipfs.py`
**Path:** `cli/src/anna_cli/ipfs.py`

**Classes:**
- `IpfsError` (line 16) `class IpfsError(RuntimeError)`

**Functions:**
- `expected_raw_cid_v1` (line 20) `def expected_raw_cid_v1(data)` - *CIDv1 for a single raw block (files up to the default chunk size).*
- `_post` (line 29) `def _post(url, body, headers, timeout)`
- `cat_file` (line 38) `def cat_file(api, cid, timeout)`
- `cat_from_apis` (line 43) `def cat_from_apis(apis, cid, timeout)`
- `add_file` (line 53) `def add_file(api, path, timeout, pin, verify)`
- `add_to_apis` (line 97) `def add_to_apis(apis, path, timeout, pin, verify)` - *Pin the same file on every API and require them to agree on the CID.*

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
- `_write_secret` (line 108) `def _write_secret(path, text)`
- `_require_address` (line 113) `def _require_address(value, env_name, label)`
- `cmd_magnet` (line 120) `def cmd_magnet(args)`
- `cmd_publish` (line 141) `def cmd_publish(args)`
- `_load_checkpoint` (line 262) `def _load_checkpoint(path, registry, collections)`
- `cmd_index` (line 273) `def cmd_index(args)`
- `cmd_catalog_search` (line 329) `def cmd_catalog_search(args)`
- `cmd_catalog_show` (line 354) `def cmd_catalog_show(args)`
- `cmd_catalog_locate` (line 371) `def cmd_catalog_locate(args)`
- `cmd_broadcast` (line 434) `def cmd_broadcast(args)`
- `cmd_doctor` (line 447) `def cmd_doctor(args)`
- `cmd_node_init` (line 464) `def cmd_node_init(args)`
- `cmd_node_assign` (line 483) `def cmd_node_assign(args)`
- `cmd_completions` (line 517) `def cmd_completions(args)`
- `cmd_node_run` (line 525) `def cmd_node_run(args)`
- `cmd_node_status` (line 532) `def cmd_node_status(args)`
- `cmd_catalog_extract` (line 556) `def cmd_catalog_extract(args)`
- `cmd_catalog_torrents_sync` (line 585) `def cmd_catalog_torrents_sync(args)`
- `cmd_catalog_torrents_index` (line 592) `def cmd_catalog_torrents_index(args)`
- `cmd_keys_generate` (line 607) `def cmd_keys_generate(args)`
- `cmd_encrypt` (line 617) `def cmd_encrypt(args)`
- `cmd_decrypt` (line 628) `def cmd_decrypt(args)`
- `cmd_decrypt_cap` (line 636) `def cmd_decrypt_cap(args)`
- `cmd_ipfs_add` (line 648) `def cmd_ipfs_add(args)`
- `cmd_ipfs_cat` (line 654) `def cmd_ipfs_cat(args)`
- `cmd_torrent_create` (line 665) `def cmd_torrent_create(args)`
- `cmd_seed` (line 710) `def cmd_seed(args)`
- `_submit` (line 722) `def _submit(args, rpc, key, address, fn)`
- `cmd_collections_create` (line 731) `def cmd_collections_create(args)`
- `cmd_collections_grant` (line 749) `def cmd_collections_grant(args)`
- `cmd_collections_archive` (line 759) `def cmd_collections_archive(args)`
- `cmd_moderate_withdraw` (line 766) `def cmd_moderate_withdraw(args)`
- `cmd_moderate_restore` (line 773) `def cmd_moderate_restore(args)`
- `build_parser` (line 780) `def build_parser()`
- `main` (line 1026) `def main(argv)`
- `progress` (line 593) `def progress(count)`

#### `node.py`
**Path:** `cli/src/anna_cli/node.py`

**Classes:**
- `NodeError` (line 39) `class NodeError(ValueError)`
- `NodeIdentity` (line 76) `class NodeIdentity`
- `NodeSpec` (line 83) `class NodeSpec`
- `Assignment` (line 89) `class Assignment`
- `NodeRequestHandler` (line 297) `class NodeRequestHandler(BaseHTTPRequestHandler)`

**Functions:**
- `parse_size` (line 43) `def parse_size(value)`
- `format_size` (line 62) `def format_size(value)`
- `default_dir` (line 70) `def default_dir()`
- `_validate_node_id` (line 97) `def _validate_node_id(value)`
- `identity_path` (line 104) `def identity_path(directory)`
- `manifest_path` (line 108) `def manifest_path(directory)`
- `init_node` (line 112) `def init_node(directory, quota)`
- `load_identity` (line 131) `def load_identity(directory)`
- `load_nodes` (line 152) `def load_nodes(path)`
- `_unit` (line 172) `def _unit(node_id, key)`
- `rendezvous_score` (line 181) `def rendezvous_score(node_id, key, weight)`
- `rank_nodes` (line 187) `def rank_nodes(key, nodes, replication)`
- `plan` (line 195) `def plan(torrents, nodes, replication)`
- `_rarity_key` (line 217) `def _rarity_key(assignment)`
- `fill` (line 221) `def fill(assignments, node_id, quota)`
- `write_manifest` (line 238) `def write_manifest(directory, identity, selected, used)`
- `load_manifest` (line 273) `def load_manifest(directory)`
- `load_universe` (line 286) `def load_universe(path, limit)`
- `make_node_server` (line 369) `def make_node_server(directory, host, port, storage)`
- `run_node` (line 384) `def run_node(directory, host, port, storage)`

**Methods:**
- `log_message` (line 301) `def log_message(self, fmt)`
- `_json` (line 304) `def _json(self, payload)`
- `_target` (line 312) `def _target(self)`
- `do_GET` (line 319) `def do_GET(self)`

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
- `make_seed_session` (line 53) `def make_seed_session(settings)` - *Session with DHT, LSD and port mapping on, so a seeder is discoverable.*
- `resume_file` (line 65) `def resume_file(resume_dir, info_hash)`
- `seed_persistent` (line 69) `def seed_persistent(torrent_bytes, save_path, resume_dir, settings, poll, iterations)` - *Seed and keep fastresume data, reloading it on the next start.*

#### `torrent.py`
**Path:** `cli/src/anna_cli/torrent.py`

**Classes:**
- `TorrentError` (line 15) `class TorrentError(ValueError)`
- `TorrentFile` (line 20) `class TorrentFile`
- `CreatedTorrent` (line 26) `class CreatedTorrent`

**Functions:**
- `is_local_url` (line 36) `def is_local_url(url)`
- `build_magnet` (line 55) `def build_magnet(info_hash, name, trackers, webseeds)`
- `choose_piece_length` (line 73) `def choose_piece_length(total)`
- `collect_files` (line 82) `def collect_files(root)`
- `_hash_pieces` (line 106) `def _hash_pieces(root, files, piece_length)`
- `create_torrent` (line 128) `def create_torrent(path)`

#### `transport.py`
**Path:** `cli/src/anna_cli/transport.py`

**Classes:**
- `TransportError` (line 6) `class TransportError(RuntimeError)`
- `Transport` (line 10) `class Transport`
- `ClearnetTransport` (line 15) `class ClearnetTransport(Transport)`
- `SamTransport` (line 23) `class SamTransport(Transport)` - *I2P SAM v3 STREAM client (HELLO, SESSION CREATE, STREAM CONNECT).*

**Methods:**
- `dial` (line 11) `def dial(self, host, port)`
- `__init__` (line 16) `def __init__(self, timeout)`
- `dial` (line 19) `def dial(self, host, port)`
- `__init__` (line 28) `def __init__(self, sam_host, sam_port, session_id, destination, timeout)`
- `_exchange` (line 43) `def _exchange(self, sock, line)`
- `_connect` (line 56) `def _connect(self)`
- `_ensure_session` (line 59) `def _ensure_session(self)`
- `dial` (line 76) `def dial(self, host, port)`

#### `test_aa_torrents.py`
**Path:** `cli/tests/test_aa_torrents.py`

**Functions:**
- `write_jsonl` (line 51) `def write_jsonl(path)`
- `write_torrents` (line 55) `def write_torrents(path)`
- `test_parse_record_wrapped_and_raw` (line 59) `def test_parse_record_wrapped_and_raw()`
- `test_load_torrents_keys_by_url_basename` (line 66) `def test_load_torrents_keys_by_url_basename(tmp_path)`
- `test_load_torrents_reads_gzip` (line 74) `def test_load_torrents_reads_gzip(tmp_path)`
- `test_load_torrents_missing_file` (line 80) `def test_load_torrents_missing_file(tmp_path)`
- `test_build_and_lookup` (line 85) `def test_build_and_lookup(tmp_path)`
- `test_build_refuses_existing_without_force` (line 100) `def test_build_refuses_existing_without_force(tmp_path)`
- `test_lookup_without_index` (line 110) `def test_lookup_without_index(tmp_path)`
- `test_lookup_unresolved_torrent_has_no_magnet` (line 114) `def test_lookup_unresolved_torrent_has_no_magnet(tmp_path)`
- `test_sync_torrents` (line 124) `def test_sync_torrents(tmp_path)`
- `test_extract_verified` (line 136) `def test_extract_verified(tmp_path)`
- `test_extract_skips_non_matching_offsets` (line 161) `def test_extract_skips_non_matching_offsets(tmp_path)`
- `test_extract_fails_without_match` (line 177) `def test_extract_fails_without_match(tmp_path)`
- `test_extract_verified_compressed` (line 200) `def test_extract_verified_compressed(tmp_path)`
- `opener` (line 127) `def opener(request, timeout)`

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

#### `test_ann1.py`
**Path:** `cli/tests/test_ann1.py`

**Functions:**
- `_aesgcm` (line 22) `def _aesgcm()`
- `encrypt_bytes` (line 28) `def encrypt_bytes(data, master, label, base)`
- `test_decrypts_the_node_vector` (line 37) `def test_decrypts_the_node_vector()`
- `test_roundtrips_multi_chunk` (line 41) `def test_roundtrips_multi_chunk()`
- `test_rejects_a_wrong_key` (line 47) `def test_rejects_a_wrong_key()`
- `test_rejects_a_bad_header` (line 52) `def test_rejects_a_bad_header()`
- `_build_share` (line 57) `def _build_share(root)`
- `test_decrypt_share_rebuilds_the_tree` (line 69) `def test_decrypt_share_rebuilds_the_tree(tmp_path)`
- `test_decrypt_share_keeps_blobs_when_asked` (line 79) `def test_decrypt_share_keeps_blobs_when_asked(tmp_path)`
- `test_decrypt_share_rejects_a_wrong_key` (line 86) `def test_decrypt_share_rejects_a_wrong_key(tmp_path)`
- `test_cli_decrypt_cap` (line 92) `def test_cli_decrypt_cap(tmp_path, capsys)`
- `test_truncated_envelope_leaves_no_partial_file` (line 100) `def test_truncated_envelope_leaves_no_partial_file(tmp_path)`
- `test_exact_chunk_boundary_and_empty_file` (line 111) `def test_exact_chunk_boundary_and_empty_file(tmp_path)`
- `test_decrypt_share_rejects_an_ambiguous_blob` (line 121) `def test_decrypt_share_rejects_an_ambiguous_blob(tmp_path)`

#### `test_bencode.py`
**Path:** `cli/tests/test_bencode.py`

**Functions:**
- `test_known_vectors` (line 8) `def test_known_vectors()`
- `test_roundtrip` (line 17) `def test_roundtrip()`
- `test_rejects_unsupported_types` (line 23) `def test_rejects_unsupported_types()`
- `test_decode_reports_truncated_input` (line 29) `def test_decode_reports_truncated_input()`
- `test_decode_rejects_malformed_input` (line 34) `def test_decode_rejects_malformed_input()`
- `_random_value` (line 42) `def _random_value(rng, depth)`
- `test_roundtrip_deterministic_fuzz` (line 59) `def test_roundtrip_deterministic_fuzz()`
- `test_decode_only_raises_bencode_error_on_garbage` (line 66) `def test_decode_only_raises_bencode_error_on_garbage()`

#### `test_bridge.py`
**Path:** `cli/tests/test_bridge.py`

**Functions:**
- `test_normalize_md5` (line 8) `def test_normalize_md5()`
- `test_with_md5_appends_fragment` (line 14) `def test_with_md5_appends_fragment()`
- `test_with_md5_keeps_other_fragment_params` (line 18) `def test_with_md5_keeps_other_fragment_params()`
- `test_with_md5_replaces_existing_value` (line 22) `def test_with_md5_replaces_existing_value()`
- `test_with_md5_rejects_empty_cid` (line 27) `def test_with_md5_rejects_empty_cid()`
- `test_md5_from_metadata_cid` (line 32) `def test_md5_from_metadata_cid()`

#### `test_catalog.py`
**Path:** `cli/tests/test_catalog.py`

**Functions:**
- `fake_opener` (line 43) `def fake_opener(payload, captured)`
- `test_catalog_url_search_encodes_query` (line 54) `def test_catalog_url_search_encodes_query()`
- `test_catalog_url_uses_rows_without_query` (line 63) `def test_catalog_url_uses_rows_without_query()`
- `test_limits_are_clamped` (line 67) `def test_limits_are_clamped()`
- `test_md5_filter_url` (line 73) `def test_md5_filter_url()`
- `test_md5_filter_rejects_bad_value` (line 79) `def test_md5_filter_rejects_bad_value()`
- `test_fetch_catalog_parses_rows` (line 84) `def test_fetch_catalog_parses_rows()`
- `test_fetch_catalog_http_error` (line 95) `def test_fetch_catalog_http_error()`
- `test_fetch_catalog_invalid_json` (line 103) `def test_fetch_catalog_invalid_json()`
- `test_lookup_md5_uses_filter` (line 108) `def test_lookup_md5_uses_filter()`
- `test_format_record` (line 115) `def test_format_record()`
- `test_record_includes_bridge_fields` (line 122) `def test_record_includes_bridge_fields()`
- `test_locate_archive_ranks_exact_and_flags_private` (line 141) `def test_locate_archive_ranks_exact_and_flags_private()`
- `test_locate_archive_without_ocaid_skips_network` (line 168) `def test_locate_archive_without_ocaid_skips_network()`
- `opener` (line 46) `def opener(request, timeout)`
- `opener` (line 96) `def opener(request, timeout)`
- `opener` (line 169) `def opener(request, timeout)`

#### `test_chain.py`
**Path:** `cli/tests/test_chain.py`

**Classes:**
- `ReceiptRpc` (line 16) `class ReceiptRpc`
- `RevertedRpc` (line 28) `class RevertedRpc`
- `TxRpc` (line 33) `class TxRpc`
- `BroadcastRpc` (line 49) `class BroadcastRpc`
- `FinalizedRpc` (line 107) `class FinalizedRpc`

**Functions:**
- `test_wait_receipt_with_confirmations` (line 59) `def test_wait_receipt_with_confirmations()`
- `test_wait_receipt_reverted` (line 64) `def test_wait_receipt_reverted()`
- `test_build_transaction_eip1559` (line 69) `def test_build_transaction_eip1559()`
- `test_build_transaction_legacy` (line 78) `def test_build_transaction_legacy()`
- `test_sign_transaction_binds_chain_id` (line 84) `def test_sign_transaction_binds_chain_id()`
- `test_broadcast_raw_without_confirm` (line 101) `def test_broadcast_raw_without_confirm()`
- `test_wait_receipt_waits_for_finalized` (line 119) `def test_wait_receipt_waits_for_finalized()`

**Methods:**
- `__init__` (line 17) `def __init__(self, head)`
- `call` (line 20) `def call(self, method, params)`
- `block_number` (line 24) `def block_number(self)`
- `call` (line 29) `def call(self, method, params)`
- `__init__` (line 34) `def __init__(self, base_fee)`
- `call` (line 37) `def call(self, method, params)`
- `chain_id` (line 45) `def chain_id(self)`
- `__init__` (line 50) `def __init__(self)`
- `call` (line 53) `def call(self, method, params)`
- `__init__` (line 108) `def __init__(self, finalized_block)`
- `call` (line 111) `def call(self, method, params)`

#### `test_cli.py`
**Path:** `cli/tests/test_cli.py`

**Classes:**
- `FakeRpc` (line 234) `class FakeRpc`
- `FakeRpc` (line 288) `class FakeRpc`
- `FakeRpc` (line 307) `class FakeRpc`

**Functions:**
- `test_magnet_command` (line 9) `def test_magnet_command(capsys)`
- `test_magnet_json` (line 15) `def test_magnet_json(capsys)`
- `test_invalid_magnet_returns_error` (line 22) `def test_invalid_magnet_returns_error(capsys)`
- `test_publish_dry_run_prints_calldata` (line 27) `def test_publish_dry_run_prints_calldata(capsys)`
- `test_index_without_addresses_fails` (line 45) `def test_index_without_addresses_fails(capsys)`
- `test_keys_encrypt_decrypt_roundtrip` (line 50) `def test_keys_encrypt_decrypt_roundtrip(tmp_path)`
- `test_keys_generate_refuses_overwrite` (line 68) `def test_keys_generate_refuses_overwrite(tmp_path)`
- `test_torrent_create_writes_outputs` (line 74) `def test_torrent_create_writes_outputs(tmp_path, capsys)`
- `test_torrent_create_warns_on_local_tracker` (line 102) `def test_torrent_create_warns_on_local_tracker(tmp_path, capsys)`
- `test_publish_update_dry_run_uses_update_metadata` (line 121) `def test_publish_update_dry_run_uses_update_metadata(capsys)`
- `test_catalog_search_prints_records` (line 135) `def test_catalog_search_prints_records(capsys, monkeypatch)`
- `test_publish_dry_run_embeds_md5` (line 165) `def test_publish_dry_run_embeds_md5(capsys)`
- `test_catalog_torrents_sync` (line 196) `def test_catalog_torrents_sync(capsys, monkeypatch, tmp_path)`
- `test_version_flag` (line 221) `def test_version_flag(capsys)`
- `test_index_checkpoint_resumes` (line 228) `def test_index_checkpoint_resumes(monkeypatch, tmp_path, capsys)`
- `test_exit_codes` (line 263) `def test_exit_codes(monkeypatch)`
- `test_broadcast_cli` (line 283) `def test_broadcast_cli(monkeypatch, capsys)`
- `test_publish_sign_only` (line 302) `def test_publish_sign_only(monkeypatch, capsys)`
- `handler` (line 276) `def handler(args, error)`

**Methods:**
- `__init__` (line 235) `def __init__(self, url)`
- `block_number` (line 238) `def block_number(self)`
- `get_logs` (line 241) `def get_logs(self, address, topics, start, end)`
- `chain_id` (line 245) `def chain_id(self)`
- `__init__` (line 289) `def __init__(self, url)`
- `call` (line 292) `def call(self, method, params)`
- `__init__` (line 308) `def __init__(self, url)`
- `call` (line 311) `def call(self, method, params)`
- `chain_id` (line 321) `def chain_id(self)`

#### `test_completions.py`
**Path:** `cli/tests/test_completions.py`

**Functions:**
- `test_bash_completion_covers_commands_and_flags` (line 5) `def test_bash_completion_covers_commands_and_flags()`
- `test_zsh_completion_covers_commands` (line 16) `def test_zsh_completion_covers_commands()`
- `test_completions_command_parses` (line 24) `def test_completions_command_parses()`

#### `test_config.py`
**Path:** `cli/tests/test_config.py`

**Functions:**
- `write` (line 8) `def write(tmp_path, text)`
- `test_missing_config` (line 14) `def test_missing_config(tmp_path, monkeypatch)`
- `test_xdg_path` (line 20) `def test_xdg_path(tmp_path, monkeypatch)`
- `test_parse_table` (line 26) `def test_parse_table(tmp_path)`
- `test_top_level_keys` (line 38) `def test_top_level_keys(tmp_path)`
- `test_invalid_toml` (line 42) `def test_invalid_toml(tmp_path)`
- `test_cli_defaults_from_config` (line 47) `def test_cli_defaults_from_config(tmp_path, monkeypatch)`
- `test_env_wins_over_config` (line 63) `def test_env_wins_over_config(tmp_path, monkeypatch)`
- `test_cache_dir_from_config` (line 70) `def test_cache_dir_from_config(tmp_path, monkeypatch)`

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
- `test_envelope_is_self_describing` (line 63) `def test_envelope_is_self_describing(identity)`
- `test_rejects_unknown_kem_or_suite` (line 69) `def test_rejects_unknown_kem_or_suite(identity)`
- `test_old_envelopes_without_kem_fields_still_decrypt` (line 80) `def test_old_envelopes_without_kem_fields_still_decrypt(identity)`
- `_drop_recipients` (line 90) `def _drop_recipients(envelope)`
- `_empty_recipients` (line 94) `def _empty_recipients(envelope)`
- `_null_payload` (line 98) `def _null_payload(envelope)`
- `_payload_without_data` (line 102) `def _payload_without_data(envelope)`
- `_recipient_without_kem_ct` (line 106) `def _recipient_without_kem_ct(envelope)`
- `_bad_version` (line 110) `def _bad_version(envelope)`
- `_bad_alg` (line 114) `def _bad_alg(envelope)`
- `test_malformed_envelopes_fail_cleanly` (line 130) `def test_malformed_envelopes_fail_cleanly(identity, mutate)`
- `test_non_object_envelope_rejected` (line 139) `def test_non_object_envelope_rejected(identity)`
- `test_flipping_any_sealed_byte_is_rejected` (line 145) `def test_flipping_any_sealed_byte_is_rejected(identity, target)`
- `test_container_roundtrip_and_legacy_fallback` (line 173) `def test_container_roundtrip_and_legacy_fallback(identity)`
- `test_container_rejects_bad_header` (line 185) `def test_container_rejects_bad_header(identity)`

#### `test_doctor.py`
**Path:** `cli/tests/test_doctor.py`

**Classes:**
- `Good` (line 40) `class Good`
- `Bad` (line 44) `class Bad`

**Functions:**
- `test_python_check` (line 13) `def test_python_check()`
- `test_secret_permissions` (line 17) `def test_secret_permissions(tmp_path)`
- `test_cache_check` (line 27) `def test_cache_check(tmp_path, monkeypatch)`
- `test_rpc_check` (line 39) `def test_rpc_check()`
- `test_run_checks_with_rpc` (line 52) `def test_run_checks_with_rpc(tmp_path, monkeypatch)`

**Methods:**
- `block_number` (line 41) `def block_number(self)`
- `block_number` (line 45) `def block_number(self)`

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
- `test_dedupe_events_by_tx_and_log_index` (line 124) `def test_dedupe_events_by_tx_and_log_index()`

#### `test_ipfs.py`
**Path:** `cli/tests/test_ipfs.py`

**Classes:**
- `_Handler` (line 10) `class _Handler(BaseHTTPRequestHandler)`

**Functions:**
- `ipfs_server` (line 39) `def ipfs_server()`
- `api` (line 53) `def api(server)`
- `test_expected_raw_cid_v1_structure` (line 57) `def test_expected_raw_cid_v1_structure()`
- `test_add_file_verifies_cid` (line 69) `def test_add_file_verifies_cid(tmp_path, ipfs_server)`
- `test_add_file_rejects_wrong_cid` (line 78) `def test_add_file_rejects_wrong_cid(tmp_path, ipfs_server)`
- `test_add_file_can_skip_verification` (line 85) `def test_add_file_can_skip_verification(tmp_path, ipfs_server)`
- `test_cat_from_apis_falls_back` (line 91) `def test_cat_from_apis_falls_back(ipfs_server)`
- `test_cat_from_apis_reports_failures` (line 97) `def test_cat_from_apis_reports_failures(ipfs_server)`
- `test_add_to_apis_requires_agreement` (line 102) `def test_add_to_apis_requires_agreement(tmp_path, ipfs_server)`
- `test_add_to_apis_rejects_disagreement` (line 112) `def test_add_to_apis_rejects_disagreement(tmp_path, ipfs_server)`
- `test_add_to_apis_rejects_wrong_cid` (line 124) `def test_add_to_apis_rejects_wrong_cid(tmp_path, ipfs_server)`

**Methods:**
- `do_POST` (line 11) `def do_POST(self)`
- `log_message` (line 34) `def log_message(self)`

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

#### `test_node.py`
**Path:** `cli/tests/test_node.py`

**Functions:**
- `universe` (line 29) `def universe(count)`
- `test_parse_size` (line 44) `def test_parse_size()`
- `test_format_size` (line 55) `def test_format_size()`
- `test_init_and_load_identity` (line 60) `def test_init_and_load_identity(tmp_path)`
- `test_load_identity_missing` (line 71) `def test_load_identity_missing(tmp_path)`
- `test_load_nodes` (line 76) `def test_load_nodes(tmp_path)`
- `test_rank_nodes_is_deterministic_and_distinct` (line 92) `def test_rank_nodes_is_deterministic_and_distinct()`
- `test_weight_influences_top_choice` (line 100) `def test_weight_influences_top_choice()`
- `test_plan_assigns_replicas` (line 107) `def test_plan_assigns_replicas()`
- `test_plan_replication_clamped_to_nodes` (line 113) `def test_plan_replication_clamped_to_nodes()`
- `test_fill_respects_quota_and_rarity` (line 118) `def test_fill_respects_quota_and_rarity()`
- `test_fill_skips_items_that_do_not_fit` (line 127) `def test_fill_skips_items_that_do_not_fit()`
- `test_manifest_roundtrip` (line 134) `def test_manifest_roundtrip(tmp_path)`
- `test_cli_init_assign_status` (line 153) `def test_cli_init_assign_status(tmp_path, capsys)`
- `test_node_server_serves_manifest_and_ranges` (line 179) `def test_node_server_serves_manifest_and_ranges(tmp_path)`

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

#### `test_seed.py`
**Path:** `cli/tests/test_seed.py`

**Classes:**
- `SaveAlert` (line 11) `class SaveAlert`
- `Session` (line 22) `class Session`
- `Handle` (line 33) `class Handle`

**Functions:**
- `fake_lt` (line 7) `def fake_lt()`
- `test_seed_persistent_writes_resume` (line 50) `def test_seed_persistent_writes_resume(tmp_path, monkeypatch)`
- `test_seed_persistent_reloads_resume` (line 61) `def test_seed_persistent_reloads_resume(tmp_path, monkeypatch)`

**Methods:**
- `__init__` (line 12) `def __init__(self, params)`
- `__init__` (line 23) `def __init__(self, settings)`
- `add_torrent` (line 29) `def add_torrent(self, params)`
- `pop_alerts` (line 39) `def pop_alerts(self)`
- `pause` (line 43) `def pause(self)`
- `save_resume_data` (line 34) `def save_resume_data(self)`

#### `test_torrent.py`
**Path:** `cli/tests/test_torrent.py`

**Functions:**
- `test_single_file_torrent` (line 18) `def test_single_file_torrent(tmp_path)`
- `encode_info` (line 38) `def encode_info(info)`
- `test_folder_torrent_sorts_and_spans_files` (line 44) `def test_folder_torrent_sorts_and_spans_files(tmp_path)`
- `test_magnet_roundtrips_through_registry_parser` (line 59) `def test_magnet_roundtrips_through_registry_parser(tmp_path)`
- `test_webseeds_land_in_metainfo_and_magnet` (line 68) `def test_webseeds_land_in_metainfo_and_magnet(tmp_path)`
- `test_deterministic_for_same_content` (line 78) `def test_deterministic_for_same_content(tmp_path)`
- `test_private_flag` (line 87) `def test_private_flag(tmp_path)`
- `test_rejects_invalid_inputs` (line 94) `def test_rejects_invalid_inputs(tmp_path)`
- `test_symlinks_are_not_shared` (line 108) `def test_symlinks_are_not_shared(tmp_path)`
- `test_choose_piece_length_scales` (line 123) `def test_choose_piece_length_scales()`
- `test_build_magnet_validates_hash` (line 131) `def test_build_magnet_validates_hash()`
- `test_is_local_url` (line 138) `def test_is_local_url()`
- `test_v1_infohash_matches_create_torrent_oracle` (line 157) `def test_v1_infohash_matches_create_torrent_oracle(tmp_path)`

#### `test_transport.py`
**Path:** `cli/tests/test_transport.py`

**Classes:**
- `FakeSam` (line 9) `class FakeSam(ThreadingTCPServer)`
- `Handler` (line 31) `class Handler(StreamRequestHandler)`

**Functions:**
- `test_sam_transport_dials_through_bridge` (line 60) `def test_sam_transport_dials_through_bridge()`
- `test_sam_transport_reports_rejection` (line 75) `def test_sam_transport_reports_rejection()`

**Methods:**
- `__init__` (line 12) `def __init__(self)`
- `port` (line 19) `def port(self)`
- `__enter__` (line 22) `def __enter__(self)`
- `__exit__` (line 26) `def __exit__(self)`
- `handle` (line 32) `def handle(self)`

#### `test_vectors.py`
**Path:** `cli/tests/test_vectors.py`

**Functions:**
- `load` (line 13) `def load(name)`
- `test_hkdf_sha256_rfc5869` (line 17) `def test_hkdf_sha256_rfc5869()`
- `test_aes_256_gcm_nist` (line 28) `def test_aes_256_gcm_nist()`
- `test_mlkem768_cctv` (line 39) `def test_mlkem768_cctv()`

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

### SH (18 files)

#### `cloudflared_tunnel.sh`
**Path:** `deploy/cloudflared_tunnel.sh`

**Functions:**
- `cleanup` (line 21)

#### `install_cloudflared.sh`
**Path:** `deploy/install_cloudflared.sh`

*No symbols extracted*

#### `install_kubo.sh`
**Path:** `deploy/install_kubo.sh`

*No symbols extracted*

#### `ipfs_mirror.sh`
**Path:** `deploy/ipfs_mirror.sh`

*No symbols extracted*

#### `demo_f0.sh`
**Path:** `scripts/demo_f0.sh`

**Functions:**
- `cleanup` (line 13)
- `deploy` (line 27)

#### `e2e_bootstrap_index.sh`
**Path:** `scripts/e2e_bootstrap_index.sh`
**File Doc:** *Bootstraps a download from the real on-chain index: publishes an entry with anna publish against a local Registry (bytes32 infohash), reads it back from the gateway and downloads with fetch_private using the 40-hex infohash. No cloudflared: the daemon webseed is addressed locally.*

**Functions:**
- `cleanup` (line 27)

#### `e2e_browser.sh`
**Path:** `scripts/e2e_browser.sh`

**Functions:**
- `cleanup` (line 16)
- `wait_rpc` (line 21)
- `deploy` (line 30)

#### `e2e_ipfs_mirror_local.sh`
**Path:** `scripts/e2e_ipfs_mirror_local.sh`
**File Doc:** *Prueba: 1) el gateway IPFS sirve como webseed (Range incluido), 2) failover daemon->mirror a mitad de transferencia, 3) solo ciphertext ANN1 toca IPFS.*

**Functions:**
- `free_port` (line 9)
- `rewrite` (line 61)

#### `e2e_local.sh`
**Path:** `scripts/e2e_local.sh`

**Functions:**
- `cleanup` (line 15)
- `wait_for_rpc` (line 20)
- `deploy` (line 29)

#### `e2e_webseed_retry_local.sh`
**Path:** `scripts/e2e_webseed_retry_local.sh`
**File Doc:** *Proves webseed failover in fetch_private: the torrent's url-list points at daemon A, --webseed adds daemon B, A dies mid-transfer and B completes.*

**Functions:**
- `cleanup` (line 21)

#### `e2e_webseed_rotation.sh`
**Path:** `scripts/e2e_webseed_rotation.sh`

**Functions:**
- `cleanup` (line 17)
- `rpc` (line 47)
- `decode_ws` (line 63)
- `wait_ws` (line 64)

#### `e2e_webseed_swap_local.sh`
**Path:** `scripts/e2e_webseed_swap_local.sh`
**File Doc:** *Proves the client-side webseed hot-swap without cloudflared: aria2 starts downloading from daemon A, A dies, aria2.changeUri points it at daemon B and the download must finish with a matching sha256.*

**Functions:**
- `cleanup` (line 20)
- `rpc` (line 73)

#### `interop_crypto.sh`
**Path:** `scripts/interop_crypto.sh`

*No symbols extracted*

#### `interop_torrent.sh`
**Path:** `scripts/interop_torrent.sh`

*No symbols extracted*

#### `onion_up.sh`
**Path:** `scripts/onion_up.sh`
**File Doc:** *Dedicated tor instance exposing local ports as onion services. usage: onion_up.sh <workdir> <socksPort> <name:localPort> [<name:localPort>...]*

*No symbols extracted*

#### `resilient_tracker.sh`
**Path:** `scripts/resilient_tracker.sh`

**Functions:**
- `cleanup` (line 18)
- `publish` (line 24)

#### `sandbox.sh`
**Path:** `scripts/sandbox.sh`

*No symbols extracted*

#### `share_local.sh`
**Path:** `scripts/share_local.sh`

**Functions:**
- `cleanup` (line 51)
- `deploy` (line 77)
- `write_metadata` (line 220)
- `publish_entry` (line 243)
- `write_share_json` (line 254)
- `write_private_artifacts` (line 268)

### TS (45 files)

#### `abi.ts`
**Path:** `gateway/src/abi.ts`

*No symbols extracted*

#### `bridge.ts`
**Path:** `gateway/src/bridge.ts`

**Functions:**
- `normalizeMd5` (line 15)
- `md5FromMetadataCid` (line 20)
- `parseMd5List` (line 29)
- `groupEntriesByMd5` (line 39)
- `availabilityFor` (line 49)
- `registrySnapshot` (line 60)
- `value` (line 16)

#### `catalog.ts`
**Path:** `gateway/src/catalog.ts`

**Functions:**
- `normalizeCatalogQuery` (line 36)
- `normalizeCatalogLimit` (line 40)
- `normalizeCatalogOffset` (line 46)
- `catalogUrl` (line 52)
- `text` (line 70)
- `integer` (line 74)
- `parseCatalog` (line 78)
- `fetchCatalog` (line 114)
- `catalogTtl` (line 128)

#### `chain.ts`
**Path:** `gateway/src/chain.ts`

**Functions:**
- `publicClient` (line 18)
- `cacheTtl` (line 22)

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
- `isOriginAllowed` (line 103)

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
- `magnetFor` (line 111)
- `short` (line 120)
- `load` (line 126)

#### `bridge.test.ts`
**Path:** `gateway/test/bridge.test.ts`

*No symbols extracted*

#### `catalog.test.ts`
**Path:** `gateway/test/catalog.test.ts`

*No symbols extracted*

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

#### `daemon.spec.ts`
**Path:** `web/e2e/daemon.spec.ts`

**Functions:**
- `freePort` (line 13)
- `run` (line 30)

#### `private.spec.ts`
**Path:** `web/e2e/private.spec.ts`

**Functions:**
- `parseRange` (line 14)
- `walk` (line 114)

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
- `defaultGateway` (line 15)
- `GATEWAY_URL` (line 21)
- `REGISTRY_ADDRESS` (line 25)
- `COLLECTIONS_ADDRESS` (line 28)
- `ZERO_COLLECTION` (line 42)

#### `contracts.ts`
**Path:** `web/src/lib/contracts.ts`

*No symbols extracted*

#### `crypto.ts`
**Path:** `web/src/lib/crypto.ts`

**Functions:**
- `unpackEnvelope` (line 29)
- `toBase64` (line 47)
- `fromBase64` (line 53)
- `generateIdentity` (line 60)
- `toBytes` (line 70)
- `publicKeyOf` (line 76)
- `secretKeyOf` (line 80)
- `parsePublicKeys` (line 84)
- `deriveKey` (line 96)
- `aesEncrypt` (line 114)
- `aesDecrypt` (line 129)
- `aad` (line 144)
- `encrypt` (line 152)
- `decrypt` (line 189)
- `length` (line 39)

#### `files.ts`
**Path:** `web/src/lib/files.ts`

**Functions:**
- `safeFileName` (line 1)
- `downloadBlob` (line 8)

#### `gateway.ts`
**Path:** `web/src/lib/gateway.ts`

**Functions:**
- `getJson` (line 55)
- `getEntries` (line 61)
- `getCollections` (line 67)
- `getMembers` (line 72)
- `searchCatalog` (line 77)
- `checkAvailability` (line 90)

#### `magnet.ts`
**Path:** `web/src/lib/magnet.ts`

**Functions:**
- `registryInfohash` (line 1)
- `magnetFromInfohash` (line 8)
- `infohashFromMagnet` (line 25)
- `trackerUrlFor` (line 43)

#### `private-fetch-opfs.d.ts`
**Path:** `web/src/lib/private-fetch-opfs.d.ts`

**Functions:**
- `opfsStorage` (line 7)

#### `private-fetch.d.ts`
**Path:** `web/src/lib/private-fetch.d.ts`

**Functions:**
- `privateFetch` (line 34)
- `canon` (line 44)
- `safePath` (line 45)
- `normalizeWebseed` (line 46)

#### `storage.ts`
**Path:** `web/src/lib/storage.ts`

**Functions:**
- `loadIdentity` (line 5)
- `saveIdentity` (line 15)
- `clearIdentity` (line 19)

#### `torrent.ts`
**Path:** `web/src/lib/torrent.ts`

**Functions:**
- `torrentClient` (line 8)
- `seedFile` (line 21)
- `snapshot` (line 39)
- `addSource` (line 50)
- `saveTorrentFile` (line 64)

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

### TSX (10 files)

#### `App.tsx`
**Path:** `web/src/App.tsx`

**Functions:**
- `App` (line 15)
- `openDownload` (line 20)

#### `CatalogPanel.tsx`
**Path:** `web/src/components/CatalogPanel.tsx`

**Functions:**
- `sizeLabel` (line 8)
- `CatalogPanel` (line 15)
- `load` (line 27)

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
- `DownloadPanel` (line 9)
- `start` (line 26)
- `addTorrentFile` (line 35)
- `save` (line 46)
- `decryptFile` (line 55)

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

#### `PrivatePanel.tsx`
**Path:** `web/src/components/PrivatePanel.tsx`

**Functions:**
- `PrivatePanel` (line 5)
- `append` (line 13)
- `run` (line 15)
- `onProgress` (line 22)

#### `SeedPanel.tsx`
**Path:** `web/src/components/SeedPanel.tsx`

**Functions:**
- `SeedPanel` (line 10)
- `start` (line 20)
- `publish` (line 48)

#### `WalletBar.tsx`
**Path:** `web/src/components/WalletBar.tsx`

**Functions:**
- `WalletBar` (line 5)

#### `main.tsx`
**Path:** `web/src/main.tsx`

*No symbols extracted*
