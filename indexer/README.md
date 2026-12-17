# @anna/indexer

Cron Worker that reconstructs the registry index from chain events and stores it
in KV. It is one of many possible indexers: anyone can run it, and the gateway can
verify the same data against the chain.

```bash
npm run dev -w indexer
npm run test -w indexer
npm run typecheck -w indexer
```

## Design

- `src/events.ts` decodes `Registry` and `Collections` logs, dedupes by infohash,
  folds metadata updates/withdrawals and computes submitter reputation.
- `src/scan.ts` walks block windows, resumes from a KV cursor and only advances
  the cursor after the whole run succeeds.
- `src/worker.ts` runs on a cron trigger, exposes `/health` and `/index.json`.

Configuration lives in `wrangler.toml`: `RPC_URL`, `REGISTRY_ADDRESS`,
`COLLECTIONS_ADDRESS`, `START_BLOCK`, `LOG_WINDOW`, `MAX_BLOCKS_PER_RUN` and the
`INDEX_KV` namespace.
