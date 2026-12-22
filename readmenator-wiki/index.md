# Second Brain

*Last synthesized: 2026-12-22 | 116 files | 9 concept pages | offline, zero tokens*

> Raw sources -> readmenator wiki -> links (Karpathy LLM Wiki Pattern, deterministic).
> Start here, then open one community page. Prefer grep over full reads.

## Vault Overview

The codebase centres on `main.py`, `config.ts`, `App.tsx`. Architecturally it is 5 layers, dominant utility (60 files) across 9 import-based communities. Recorded risk surface: 0 security findings and 0 dependency cycles.

Surprising tissue lives between cli/src/anna_cli: main, web/src/lib: gateway, gateway/src: 5 extracted cross-community imports and 15 inferred bridges. Follow `connections.json` sorted by strength before refactoring.

Open work clusters around documentation (8% file coverage), 0 security findings, 7 taint paths, and 5 suggested exploration questions in `queries.md`.

## Stats

| Metric | Value |
|--------|-------|
| Files | 116 |
| Symbols | 635 |
| Resolved imports | 103 |
| Languages | js, py, sh, ts, tsx |
| Communities | 9 |
| Doc coverage | 8% (9/116 files) |
| Security findings | 0 |
| Estimated read cost | ~4597 tokens (chars/4, offline so $0) |

## Reading Order

1. Skim Stats and God Nodes below for blast radius.
2. Open the largest community page first, then follow Connections.
3. Use `queries.md` for the next question; log the answer there.

```
grep -rn '<keyword>' index.md community_*.md
readmenator query "<question>" --target anna
```

## Concept Wiki

- [cli/src/anna_cli: main (19 files, cohesion 0.93)](./community_0_cli_src_anna_cli_main.md)
- [web/src/lib: gateway (15 files, cohesion 0.79)](./community_1_web_src_lib_gateway.md)
- [gateway/src (13 files, cohesion 0.94)](./community_2_gateway_src.md)
- [web/src/lib: crypto (10 files, cohesion 0.63)](./community_3_web_src_lib_crypto.md)
- [indexer/src (5 files, cohesion 1.00)](./community_4_indexer_src.md)
- [cli/src/anna_cli: torrent (4 files, cohesion 0.75)](./community_5_cli_src_anna_cli_torrent.md)
- [gateway/test (4 files, cohesion 0.75)](./community_6_gateway_test.md)
- [web/src/lib: private-fetch (3 files, cohesion 0.67)](./community_7_web_src_lib_private_fetch.md)
- [orphans (43 files, cohesion 0.00)](./community_8_orphans.md)

## God Nodes

| File | Score |
|------|-------|
| `cli/src/anna_cli/main.py` | 34.5 |
| `web/src/lib/config.ts` | 18.5 |
| `web/src/App.tsx` | 18.2 |
| `gateway/src/index.ts` | 16.0 |
| `web/src/components/DownloadPanel.tsx` | 12.5 |

## Strongest Connections

- 0 -> 3: depends_on (strength 0.9, EXTRACTED)
- 0 -> 5: depends_on (strength 0.9, EXTRACTED)
- 2 -> 6: depends_on (strength 0.9, EXTRACTED)
- 1 -> 3: depends_on (strength 0.9, EXTRACTED)
- 1 -> 7: depends_on (strength 0.9, EXTRACTED)
- 0 -> 2: shares_context (strength 0.5, INFERRED)
- 0 -> 4: shares_context (strength 0.5, INFERRED)
- 0 -> 6: shares_context (strength 0.5, INFERRED)
- 0 -> 7: shares_context (strength 0.5, INFERRED)
- 0 -> 8: shares_context (strength 0.5, INFERRED)

## Navigation Tips

- Obsidian Graph View works: every community page links back here.
- `connections.json` is machine-readable for GraphRAG pipelines.
- `REPORT.md` states what was extracted vs inferred and current limits.
- Regenerate offline: `readmenator . --rebuild` (no network, no tokens).
