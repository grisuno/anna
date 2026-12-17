# Second Brain

*Last synthesized: 2026-12-17 | 84 files | 8 concept pages | offline, zero tokens*

> Raw sources -> readmenator wiki -> links (Karpathy LLM Wiki Pattern, deterministic).
> Start here, then open one community page. Prefer grep over full reads.

## Vault Overview

The codebase centres on `main.py`, `SeedPanel.tsx`, `App.tsx`. Architecturally it is 5 layers, dominant utility (40 files) across 8 import-based communities. Recorded risk surface: 0 security findings and 0 dependency cycles.

Surprising tissue lives between cli/src/anna_cli: main, web/src/lib: wallet, web/src/lib: crypto: 3 extracted cross-community imports and 17 inferred bridges. Follow `connections.json` sorted by strength before refactoring.

Open work clusters around documentation (0% file coverage), 0 security findings, 4 taint paths, and 5 suggested exploration questions in `queries.md`.

## Stats

| Metric | Value |
|--------|-------|
| Files | 84 |
| Symbols | 406 |
| Resolved imports | 80 |
| Languages | py, sh, ts, tsx |
| Communities | 8 |
| Doc coverage | 0% (0/84 files) |
| Security findings | 0 |
| Estimated read cost | ~2903 tokens (chars/4, offline so $0) |

## Reading Order

1. Skim Stats and God Nodes below for blast radius.
2. Open the largest community page first, then follow Connections.
3. Use `queries.md` for the next question; log the answer there.

```
grep -rn '<keyword>' index.md community_*.md
readmenator query "<question>" --target anna
```

## Concept Wiki

- [cli/src/anna_cli: main (13 files, cohesion 0.90)](./community_0_cli_src_anna_cli_main.md)
- [web/src/lib: wallet (13 files, cohesion 0.72)](./community_1_web_src_lib_wallet.md)
- [web/src/lib: crypto (11 files, cohesion 0.64)](./community_2_web_src_lib_crypto.md)
- [gateway/src (9 files, cohesion 1.00)](./community_3_gateway_src.md)
- [indexer/src (5 files, cohesion 1.00)](./community_4_indexer_src.md)
- [cli/src/anna_cli: torrent (4 files, cohesion 0.75)](./community_5_cli_src_anna_cli_torrent.md)
- [gateway/test (4 files, cohesion 1.00)](./community_6_gateway_test.md)
- [orphans (25 files, cohesion 0.00)](./community_7_orphans.md)

## God Nodes

| File | Score |
|------|-------|
| `cli/src/anna_cli/main.py` | 25.8 |
| `web/src/components/SeedPanel.tsx` | 14.3 |
| `web/src/App.tsx` | 14.2 |
| `web/src/lib/config.ts` | 12.5 |
| `web/src/lib/crypto.ts` | 11.3 |

## Strongest Connections

- 0 -> 2: depends_on (strength 0.9, EXTRACTED)
- 0 -> 5: depends_on (strength 0.9, EXTRACTED)
- 1 -> 2: depends_on (strength 0.9, EXTRACTED)
- 0 -> 3: shares_context (strength 0.5, INFERRED)
- 0 -> 6: shares_context (strength 0.5, INFERRED)
- 0 -> 7: shares_context (strength 0.5, INFERRED)
- 1 -> 3: shares_context (strength 0.5, INFERRED)
- 1 -> 4: shares_context (strength 0.5, INFERRED)
- 1 -> 6: shares_context (strength 0.5, INFERRED)
- 2 -> 3: shares_context (strength 0.5, INFERRED)

## Navigation Tips

- Obsidian Graph View works: every community page links back here.
- `connections.json` is machine-readable for GraphRAG pipelines.
- `REPORT.md` states what was extracted vs inferred and current limits.
- Regenerate offline: `readmenator . --rebuild` (no network, no tokens).
