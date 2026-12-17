#!/usr/bin/env bash
set -euo pipefail
export PATH="$PATH:$HOME/.foundry/bin"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RPC="${RPC:-http://127.0.0.1:8545}"
PORT="${PORT:-8787}"
KEY="${ANVIL_KEY:-0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80}"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
WRANGLER="${WRANGLER_BIN:-$ROOT/node_modules/.bin/wrangler}"
WORK="$(mktemp -d)"
PIDS=()

cleanup() {
  for pid in "${PIDS[@]:-}"; do kill "$pid" 2>/dev/null || true; done
}
trap cleanup EXIT

wait_for_rpc() {
  for _ in $(seq 1 60); do
    if cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then return 0; fi
    sleep 0.25
  done
  echo "anvil did not start" >&2
  exit 1
}

deploy() {
  forge create "$1" --rpc-url "$RPC" --private-key "$KEY" --broadcast 2>/dev/null |
    awk '/Deployed to:/ {print $3}'
}

if ! cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then
  anvil --silent >"$WORK/anvil.log" 2>&1 &
  PIDS+=("$!")
  wait_for_rpc
fi

REGISTRY="$(deploy "$ROOT/contracts/src/Registry.sol:Registry")"
COLLECTIONS="$(deploy "$ROOT/contracts/src/Collections.sol:Collections")"

export ANNA_PRIVATE_KEY="$KEY"
COLLECTION_JSON="$("$ANNA" collections create \
  --name "e2e collection" \
  --metadata-cid "ipfs://collection-metadata" \
  --collections "$COLLECTIONS" \
  --rpc "$RPC")"
COLLECTION_ID="$(printf '%s' "$COLLECTION_JSON" |
  "$PYTHON" -c 'import json,sys; print(json.load(sys.stdin)["collection_id"])')"
"$ANNA" collections grant \
  "$COLLECTION_ID" \
  0x70997970C51812dc3A010C7d01b50e0d17dc79C8 \
  viewer \
  --collections "$COLLECTIONS" \
  --rpc "$RPC" >/dev/null

"$ANNA" publish \
  "magnet:?xt=urn:btih:$(printf '11%.0s' $(seq 1 20))&dn=e2e" \
  --registry "$REGISTRY" \
  --rpc "$RPC" \
  --metadata-cid "ipfs://e2e-metadata" \
  --license mit >/dev/null
"$ANNA" publish \
  "magnet:?xt=urn:btih:$(printf '22%.0s' $(seq 1 20))&dn=e2e-collection" \
  --registry "$REGISTRY" \
  --rpc "$RPC" \
  --metadata-cid "ipfs://e2e-collection-metadata" \
  --license cc-by \
  --collection "$COLLECTION_ID" >/dev/null
"$ANNA" moderate withdraw \
  0x0000000000000000000000002222222222222222222222222222222222222222 \
  --registry "$REGISTRY" \
  --rpc "$RPC" >/dev/null

(
  cd "$ROOT/gateway"
  "$WRANGLER" dev \
    --port "$PORT" \
    --var "RPC_URL:$RPC" \
    --var "REGISTRY_ADDRESS:$REGISTRY" \
    --var "COLLECTIONS_ADDRESS:$COLLECTIONS"
) >"$WORK/gateway.log" 2>&1 &
PIDS+=("$!")

for _ in $(seq 1 120); do
  if curl -fsS "http://127.0.0.1:$PORT/api/health" >/dev/null 2>&1; then break; fi
  sleep 0.5
done

curl -fsS "http://127.0.0.1:$PORT/api/health" >/dev/null
curl -fsS "http://127.0.0.1:$PORT/" | grep -q "anna index"
curl -fsS "http://127.0.0.1:$PORT/api/entries" |
  "$PYTHON" -c 'import json,sys; data=json.load(sys.stdin); assert len(data["entries"]) == 2, data; assert data["entries"][0]["metadataCID"] == "ipfs://e2e-metadata"; assert data["entries"][0]["withdrawn"] is False; assert data["entries"][1]["withdrawn"] is True; print("gateway index + moderation OK")'
curl -fsS "http://127.0.0.1:$PORT/api/collections/$COLLECTION_ID/members" |
  "$PYTHON" -c 'import json,sys; members=json.load(sys.stdin)["members"]; roles={m["address"].lower(): m["role"] for m in members}; assert len(roles) == 2, roles; assert sorted(roles.values()) == [1,3], roles; print("collection roles OK")'
node "$ROOT/scripts/tracker_smoke.mjs" "ws://127.0.0.1:$PORT/tracker"
echo "E2E local OK"
