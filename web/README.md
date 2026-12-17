# @anna/web

React frontend: on-chain index browser, WebTorrent seeding/downloading, ML-KEM
end-to-end encryption, collection and role management. All keys stay in the browser.

```bash
npm install
npm run dev -w web        # http://localhost:5173 (gateway expected on :8787)
npm run test -w web
npm run typecheck -w web
npm run build -w web
```

## Configuration

Vite env variables (see `src/lib/config.ts`):

- `VITE_GATEWAY_URL` gateway base URL, defaults to the current origin (or `:8787` in dev).
- `VITE_REGISTRY_ADDRESS`, `VITE_COLLECTIONS_ADDRESS` deployed contract addresses.
- `VITE_CHAIN_ID` expected chain, default `84532` (Base Sepolia).

For local development run the gateway with `ALLOWED_ORIGIN=http://localhost:5173`
so the browser can call its API.

Expose the local gateway without any Cloudflare secret with a quick tunnel:

```bash
deploy/cloudflared_tunnel.sh   # cloudflared tunnel --url http://127.0.0.1:8787
```

Only `wrangler deploy` to workers.dev needs `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID`.

## Privacy defaults

- No accounts, no cookies, no analytics, no third-party scripts.
- Wallet connection is optional and only needed for writes.
- ML-KEM-768 identities are generated locally and stored in `localStorage`.
- Files can be encrypted before seeding; metadata CIDs can point to encrypted envelopes.
