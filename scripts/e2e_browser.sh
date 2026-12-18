#!/usr/bin/env bash
set -euo pipefail
export PATH="$PATH:$HOME/.foundry/bin"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RPC="${RPC:-http://127.0.0.1:8545}"
PORT="${PORT:-8787}"
WEB_PORT="${WEB_PORT:-4173}"
KEY="${ANVIL_KEY:-0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80}"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
WRANGLER="${WRANGLER_BIN:-$ROOT/node_modules/.bin/wrangler}"
PLAYWRIGHT="${PLAYWRIGHT_BIN:-$ROOT/node_modules/.bin/playwright}"
WORK="$(mktemp -d)"
PIDS=()

cleanup() {
  for pid in "${PIDS[@]:-}"; do kill "$pid" 2>/dev/null || true; done
}
trap cleanup EXIT

wait_rpc() {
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
  wait_rpc
fi

REGISTRY="$(deploy "$ROOT/contracts/src/Registry.sol:Registry")"
COLLECTIONS="$(deploy "$ROOT/contracts/src/Collections.sol:Collections")"

export ANNA_PRIVATE_KEY="$KEY"
"$ANNA" publish \
  "magnet:?xt=urn:btih:$(printf '11%.0s' $(seq 1 20))&dn=browser-e2e" \
  --registry "$REGISTRY" \
  --rpc "$RPC" \
  --metadata-cid "ipfs://browser-e2e" >/dev/null

VITE_GATEWAY_URL="http://127.0.0.1:$PORT" \
  VITE_REGISTRY_ADDRESS="$REGISTRY" \
  VITE_COLLECTIONS_ADDRESS="$COLLECTIONS" \
  npm run build -w web >/dev/null

(
  cd "$ROOT/gateway"
  "$WRANGLER" dev \
    --port "$PORT" \
    --var "RPC_URL:$RPC" \
    --var "REGISTRY_ADDRESS:$REGISTRY" \
    --var "COLLECTIONS_ADDRESS:$COLLECTIONS" \
    --var "ALLOWED_ORIGIN:http://localhost:$WEB_PORT"
) >"$WORK/gateway.log" 2>&1 &
PIDS+=("$!")

for _ in $(seq 1 120); do
  if curl -fsS "http://127.0.0.1:$PORT/api/health" >/dev/null 2>&1; then break; fi
  sleep 0.5
done

if [ "${NODE_SEED:-0}" = "1" ]; then
  node "$ROOT/scripts/seed_node.mjs" "$ROOT/README.md" \
    --tracker "ws://127.0.0.1:$PORT/tracker" --out-dir "$WORK/seed" \
    >"$WORK/seeder.log" 2>&1 &
  PIDS+=("$!")
  for _ in $(seq 1 60); do
    if [ -f "$WORK/seed/README.md.magnet" ]; then break; fi
    sleep 0.5
  done
  if [ ! -f "$WORK/seed/README.md.magnet" ]; then
    echo "node seeder did not start" >&2
    tail -n 20 "$WORK/seeder.log" >&2
    exit 1
  fi
  export EXTERNAL_MAGNET
  EXTERNAL_MAGNET="$(cat "$WORK/seed/README.md.magnet")"
fi

npm run preview -w web -- --port "$WEB_PORT" --strictPort >"$WORK/preview.log" 2>&1 &
PIDS+=("$!")

for _ in $(seq 1 60); do
  if curl -fsS "http://localhost:$WEB_PORT" >/dev/null 2>&1; then break; fi
  sleep 0.5
done

PLAYWRIGHT_BASE_URL="http://localhost:$WEB_PORT" "$PLAYWRIGHT" test \
  -c "$ROOT/web/playwright.config.ts"
