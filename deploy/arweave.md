# Arweave mirror

The frontend and index snapshots can be mirrored permanently on Arweave in
addition to IPFS.

```bash
npm run build -w web
# with ardrive-cli and a wallet:
ardrive upload-file \
  --wallet-file "$ARWEAVE_WALLET" \
  --parent-folder-id "$ARWEAVE_PARENT_FOLDER" \
  --local-path web/dist/index.html \
  --dest-file-name index.html
```

Or use the `arweave` CLI:

```bash
arweave deploy web/dist --key-file "$ARWEAVE_WALLET" --package
```

Record the returned transaction id in `deploy/arweave.lock` and point ENS /
README links at `https://arweave.net/<txid>`. Verify the content hash locally
before trusting a mirror: `sha256sum` of the downloaded bundle must match the
built `web/dist`.
