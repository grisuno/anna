# ENS gateway discovery

The gateway is disposable: any deployment of `gateway/` against the same
contracts serves the same index. Clients find the current gateway through an ENS
text record instead of a hardcoded domain.

1. Own an ENS name, for example `anna.eth`.
2. Open https://app.ens.domains and edit the name's records.
3. Add a text record:
   - key: `anna.gateway`
   - value: `https://anna-gateway-a.<account>.workers.dev`
4. Anyone can resolve it:

```bash
cast call <namewrapper-or-resolver> ... # or simply:
curl https://anna-gateway-a.<account>.workers.dev/api/resolve/anna.eth
```

The gateway resolves the name through `getEnsText` on mainnet (requires
`MAINNET_RPC_URL` in its configuration) and caches the result for five minutes.

## Zero-trust note

ENS gives you a URL, not trust. A gateway can lie. Clients should:

- verify that a magnet's infohash matches the downloaded content (BitTorrent
  does this on every piece),
- treat gateway index responses as hints and optionally rebuild the index from
  chain events (`anna index` or the `indexer/` Worker),
- pin the frontend CID / Arweave transaction they audited instead of always
  loading whatever the name points at.

Rotate the record whenever a gateway is redeployed or retired.
