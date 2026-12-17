#!/usr/bin/env bash
set -euo pipefail

TARGET="${1:-web/dist}"
API="${IPFS_API_URL:-http://127.0.0.1:5001}"
PYTHON="${PYTHON_BIN:-python3}"

if [ ! -d "$TARGET" ]; then
  echo "missing directory: $TARGET" >&2
  exit 1
fi

CID="$(tar -C "$TARGET" -cf - . |
  curl -fsS -X POST "$API/api/v0/add?pin=true&wrap-with-directory=true" \
    -H "Content-Type: application/octet-stream" \
    --data-binary @- |
  tail -n 1 |
  "$PYTHON" -c 'import json,sys; print(json.load(sys.stdin)["Hash"])')"

printf '%s\n' "$CID" >"$TARGET.ipfs.cid"
echo "pinned $TARGET to IPFS: $CID"
echo "mirror: https://$CID.ipfs.w3s.link/"
