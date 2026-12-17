# @anna/gateway

Cloudflare Worker that reads the on-chain index and serves a zero-JS-framework
search UI. It holds no keys and stores no user data: the cache only contains
public registry entries.

```bash
npm install
npm run dev -w gateway
npm run test -w gateway
npm run typecheck -w gateway
```

## Routes

- `GET /` static search UI (strict CSP, external assets).
- `GET /api/entries?q=&offset=&limit=` paginated registry entries, KV-cached.
- `GET /api/entries/:infohash` single entry.
- `GET /api/collections` and `GET /api/collections/:id` signed collections.
- `GET /api/health` liveness.

## Deploy

Set `RPC_URL`, `REGISTRY_ADDRESS`, `COLLECTIONS_ADDRESS` and the KV namespace id in
`wrangler.toml`, then:

```bash
npx wrangler deploy -c gateway/wrangler.toml
```

Rotate gateways freely: any deployment of this code against the same contracts
rebuilds the same index. The ENS text record `anna.gateway` (see `deploy/ens.md`)
can point clients at the current one.
