# Second Brain

*Last synthesized: 2026-12-23 | 128 files | 10 concept pages | offline, zero tokens*

> Raw sources -> readmenator wiki -> links (Karpathy LLM Wiki Pattern, deterministic).
> Start here, then open one community page. Prefer grep over full reads.

## Vault Overview

The codebase centres on `main.py`, `App.tsx`, `aa_torrents.py`. Architecturally it is 5 layers, dominant utility (64 files) across 10 import-based communities. Recorded risk surface: 0 security findings and 0 dependency cycles.

Surprising tissue lives between cli/src/anna_cli: main, gateway/src, web/src/lib: gateway: 5 extracted cross-community imports and 15 inferred bridges. Follow `connections.json` sorted by strength before refactoring.

Open work clusters around documentation (7% file coverage), 0 security findings, 13 taint paths, and 5 suggested exploration questions in `queries.md`.

## Stats

| Metric | Value |
|--------|-------|
| Files | 128 |
| Symbols | 851 |
| Resolved imports | 131 |
| Languages | js, py, sh, ts, tsx |
| Communities | 10 |
| Doc coverage | 7% (9/128 files) |
| Security findings | 0 |
| Estimated read cost | ~5725 tokens (chars/4, offline so $0) |

## Reading Order

1. Skim Stats and God Nodes below for blast radius.
2. Open the largest community page first, then follow Connections.
3. Use `queries.md` for the next question; log the answer there.

```
grep -rn '<keyword>' index.md community_*.md
readmenator query "<question>" --target anna
```

## Concept Wiki

- [cli/src/anna_cli: main (19 files, cohesion 0.77)](./community_0_cli_src_anna_cli_main.md)
- [gateway/src (17 files, cohesion 1.00)](./community_1_gateway_src.md)
- [web/src/lib: gateway (14 files, cohesion 0.79)](./community_2_web_src_lib_gateway.md)
- [web/src/lib: crypto (11 files, cohesion 0.65)](./community_3_web_src_lib_crypto.md)
- [cli/src/anna_cli: node (9 files, cohesion 0.67)](./community_4_cli_src_anna_cli_node.md)
- [indexer/src (5 files, cohesion 1.00)](./community_5_indexer_src.md)
- [cli/src/anna_cli: torrent (4 files, cohesion 0.75)](./community_6_cli_src_anna_cli_torrent.md)
- [web/src/lib: private-fetch (3 files, cohesion 0.67)](./community_7_web_src_lib_private_fetch.md)
- [cli/src/anna_cli: transport (2 files, cohesion 1.00)](./community_8_cli_src_anna_cli_transport.md)
- [orphans (44 files, cohesion 0.00)](./community_9_orphans.md)

## God Nodes

| File | Score |
|------|-------|
| `cli/src/anna_cli/main.py` | 43.6 |
| `web/src/App.tsx` | 18.2 |
| `cli/src/anna_cli/aa_torrents.py` | 17.5 |
| `web/src/lib/config.ts` | 16.5 |
| `gateway/src/index.ts` | 16.0 |

## Strongest Connections

- 0 -> 4: depends_on (strength 0.9, EXTRACTED)
- 0 -> 3: depends_on (strength 0.9, EXTRACTED)
- 0 -> 6: depends_on (strength 0.9, EXTRACTED)
- 2 -> 3: depends_on (strength 0.9, EXTRACTED)
- 2 -> 7: depends_on (strength 0.9, EXTRACTED)
- 0 -> 1: shares_context (strength 0.5, INFERRED)
- 0 -> 7: shares_context (strength 0.5, INFERRED)
- 0 -> 8: shares_context (strength 0.5, INFERRED)
- 0 -> 9: shares_context (strength 0.5, INFERRED)
- 1 -> 2: shares_context (strength 0.5, INFERRED)

## Navigation Tips

- Obsidian Graph View works: every community page links back here.
- `connections.json` is machine-readable for GraphRAG pipelines.
- `REPORT.md` states what was extracted vs inferred and current limits.
- Regenerate offline: `readmenator . --rebuild` (no network, no tokens).
