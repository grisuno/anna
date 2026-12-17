#!/usr/bin/env bash
set -euo pipefail
export PATH="$PATH:$HOME/.foundry/bin"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RPC="${RPC:-http://127.0.0.1:8545}"
ANVIL_KEY="${ANVIL_KEY:-0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80}"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
WORKDIR="$(mktemp -d)"
ANVIL_PID=""

cleanup() {
  if [ -n "$ANVIL_PID" ]; then kill "$ANVIL_PID" 2>/dev/null || true; fi
}
trap cleanup EXIT

if ! cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then
  anvil --silent >"$WORKDIR/anvil.log" 2>&1 &
  ANVIL_PID=$!
  for _ in $(seq 1 50); do
    if cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then break; fi
    sleep 0.2
  done
fi

deploy() {
  forge create "$1" --rpc-url "$RPC" --private-key "$ANVIL_KEY" --broadcast 2>/dev/null |
    awk '/Deployed to:/ {print $3}'
}

REGISTRY="$(deploy "$ROOT/contracts/src/Registry.sol:Registry")"
COLLECTIONS="$(deploy "$ROOT/contracts/src/Collections.sol:Collections")"
echo "Registry:    $REGISTRY"
echo "Collections: $COLLECTIONS"

MAGNET="magnet:?xt=urn:btmh:1220$(printf 'ab%.0s' $(seq 1 32))&dn=demo.txt&tr=wss%3A%2F%2Ftracker.local"
ANON_MAGNET="magnet:?xt=urn:btmh:1220$(printf 'cd%.0s' $(seq 1 32))&dn=anon.txt"

export ANNA_PRIVATE_KEY="$ANVIL_KEY"
"$ANNA" publish "$MAGNET" \
  --registry "$REGISTRY" \
  --rpc "$RPC" \
  --metadata-cid "ipfs://demo-metadata" \
  --license cc-by

"$ANNA" publish "$ANON_MAGNET" \
  --registry "$REGISTRY" \
  --rpc "$RPC" \
  --metadata-cid "ipfs://anonymous-metadata" \
  --anonymous \
  --fund 1 \
  --anon-key-out "$WORKDIR/anon-key.json"

"$ANNA" collections create \
  --name "demo collection" \
  --metadata-cid "ipfs://collection-metadata" \
  --collections "$COLLECTIONS" \
  --rpc "$RPC" >"$WORKDIR/collection.json"

"$ANNA" index \
  --registry "$REGISTRY" \
  --collections "$COLLECTIONS" \
  --rpc "$RPC" \
  --out "$WORKDIR/index.json" \
  --print

"$PYTHON" - "$WORKDIR/index.json" <<'PY'
import json
import sys

data = json.load(open(sys.argv[1]))
assert len(data["entries"]) == 2, data["entries"]
assert all(entry["withdrawn"] is False for entry in data["entries"])
assert len(data["collections"]) == 1, data["collections"]
assert len(data["reputation"]) == 2, data["reputation"]
print(f"F0 demo OK: {len(data['entries'])} entries, {len(data['collections'])} collection")
PY
