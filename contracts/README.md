# anna contracts

Solidity 0.8.24 contracts for the anna registry and collections, tested with
Foundry.

- `src/Registry.sol` publishes content entries keyed by a bytes32 infohash,
  dedupes by infohash, supports metadata updates, owner/moderator delisting
  (`withdraw` / `restore`) and paginated reads for indexers.
- `src/Collections.sol` manages workspaces and roles (`None`, `Viewer`, `Editor`,
  `Owner`), including EIP-712 signed collection creation so a relayer can submit
  a user's signed intent. Signatures are malleability-checked.
- `script/Deploy.s.sol` deploys both contracts.
- `script/PublishMagnet.s.sol` publishes an entry from environment variables
  (`REGISTRY_ADDRESS`, `INFOHASH`, `METADATA_CID`, `LICENSE`, `COLLECTION_ID`).

```bash
forge test
forge script script/Deploy.s.sol:Deploy --rpc-url $RPC_URL --broadcast --private-key $PRIVATE_KEY
```

License codes in the registry are `0 unknown, 1 cc0, 2 cc-by, 3 cc-by-sa,
4 mit, 5 apache-2.0, 6 proprietary`.
