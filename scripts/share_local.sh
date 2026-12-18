#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$PATH:$HOME/.foundry/bin"
TARGET="${1:-}"
if [ -z "$TARGET" ]; then
  echo "usage: scripts/share_local.sh <file-or-folder> [output-dir]" >&2
  exit 2
fi
OUT="${2:-$PWD/anna-share}"
mkdir -p "$OUT"

PORT="${PORT:-8787}"
GATEWAY_URL="http://127.0.0.1:$PORT"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
WRANGLER="${WRANGLER_BIN:-$ROOT/node_modules/.bin/wrangler}"
RPC="${RPC:-http://127.0.0.1:8545}"
ANVIL_KEY="${ANVIL_KEY:-0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80}"
CLOUDFLARED="${CLOUDFLARED_BIN:-$(command -v cloudflared || true)}"

if [ -z "$CLOUDFLARED" ]; then
  echo "cloudflared not found; downloading the official binary..." >&2
  CLOUDFLARED="$("$ROOT/deploy/install_cloudflared.sh" | tail -n 1)"
fi

GATEWAY_PID=""
TUNNEL_PID=""
ANVIL_PID=""
SEED_PID=""
cleanup() {
  if [ -n "$TUNNEL_PID" ]; then kill "$TUNNEL_PID" 2>/dev/null || true; fi
  if [ -n "$GATEWAY_PID" ]; then kill "$GATEWAY_PID" 2>/dev/null || true; fi
  if [ -n "$ANVIL_PID" ]; then kill "$ANVIL_PID" 2>/dev/null || true; fi
  if [ -n "$SEED_PID" ]; then kill "$SEED_PID" 2>/dev/null || true; fi
}
trap cleanup EXIT INT TERM

if ! cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then
  if command -v anvil >/dev/null 2>&1; then
    echo "starting anvil on $RPC..."
    anvil --silent >"$OUT/anvil.log" 2>&1 &
    ANVIL_PID=$!
    for _ in $(seq 1 60); do
      if cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then break; fi
      sleep 0.25
    done
  fi
fi

deploy() {
  forge create "$1" --rpc-url "$RPC" --private-key "$ANVIL_KEY" --broadcast 2>/dev/null |
    awk '/Deployed to:/ {print $3}'
}

case "${REGISTRY_ADDRESS:-}" in ""|0x0000000000000000000000000000000000000000) REGISTRY_ADDRESS="" ;; esac
case "${COLLECTIONS_ADDRESS:-}" in ""|0x0000000000000000000000000000000000000000) COLLECTIONS_ADDRESS="" ;; esac

if cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then
  if [ -z "${REGISTRY_ADDRESS:-}" ]; then
    REGISTRY_ADDRESS="$(deploy "$ROOT/contracts/src/Registry.sol:Registry")"
  fi
  if [ -z "${COLLECTIONS_ADDRESS:-}" ]; then
    COLLECTIONS_ADDRESS="$(deploy "$ROOT/contracts/src/Collections.sol:Collections")"
  fi
fi

if curl -fsS "$GATEWAY_URL/api/health" >/dev/null 2>&1; then
  STATUS="$(curl -s -o /dev/null -w '%{http_code}' "$GATEWAY_URL/api/entries" || true)"
  if [ "${STATUS#5}" != "$STATUS" ]; then
    echo "gateway on port $PORT is stale (index answers $STATUS)." >&2
    echo "Stop it (Ctrl+C in its terminal) or rerun with PORT=<free port>." >&2
    exit 1
  fi
  echo "gateway already running on $GATEWAY_URL, reusing it"
else
  echo "starting gateway on $GATEWAY_URL..."
  (
    cd "$ROOT/gateway"
    "$WRANGLER" dev \
      --port "$PORT" \
      --var "RPC_URL:$RPC" \
      --var "REGISTRY_ADDRESS:${REGISTRY_ADDRESS:-0x0000000000000000000000000000000000000000}" \
      --var "COLLECTIONS_ADDRESS:${COLLECTIONS_ADDRESS:-0x0000000000000000000000000000000000000000}" \
      --var "ALLOWED_ORIGIN:${ALLOWED_ORIGIN:-https://grisuno.github.io}"
  ) >"$OUT/gateway.log" 2>&1 &
  GATEWAY_PID=$!
  for _ in $(seq 1 120); do
    if curl -fsS "$GATEWAY_URL/api/health" >/dev/null 2>&1; then break; fi
    sleep 0.5
  done
  if ! curl -fsS "$GATEWAY_URL/api/health" >/dev/null 2>&1; then
    echo "gateway did not start:" >&2
    tail -n 30 "$OUT/gateway.log" >&2
    exit 1
  fi
fi

"$CLOUDFLARED" tunnel --no-autoupdate --url "$GATEWAY_URL" >"$OUT/cloudflared.log" 2>&1 &
TUNNEL_PID=$!

PUBLIC_URL=""
for _ in $(seq 1 120); do
  PUBLIC_URL="$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' "$OUT/cloudflared.log" | head -1 || true)"
  if [ -n "$PUBLIC_URL" ]; then break; fi
  if ! kill -0 "$TUNNEL_PID" 2>/dev/null; then
    echo "cloudflared exited:" >&2
    tail -n 30 "$OUT/cloudflared.log" >&2
    exit 1
  fi
  sleep 0.5
done

if [ -z "$PUBLIC_URL" ]; then
  echo "could not get a public URL from cloudflared" >&2
  exit 1
fi

TRACKER="wss://${PUBLIC_URL#https://}/tracker"

echo "waiting for the tunnel to answer..."
for _ in $(seq 1 60); do
  if curl -fsS "$PUBLIC_URL/api/health" >/dev/null 2>&1; then break; fi
  sleep 1
done
if ! curl -fsS "$PUBLIC_URL/api/health" >/dev/null 2>&1; then
  echo "warning: $PUBLIC_URL is not answering yet" >&2
fi

NAME="$(basename "$TARGET")"
SEED_DIR="$OUT/seed"
NODE="${NODE_BIN:-node}"
"$NODE" "$ROOT/scripts/seed_node.mjs" "$TARGET" --tracker "$TRACKER" --out-dir "$SEED_DIR" \
  >"$OUT/seeder.log" 2>&1 &
SEED_PID=$!
MAGNET_OUT="$SEED_DIR/$NAME.magnet"
TORRENT_OUT="$SEED_DIR/$NAME.torrent"
for _ in $(seq 1 120); do
  if [ -f "$MAGNET_OUT" ]; then break; fi
  if ! kill -0 "$SEED_PID" 2>/dev/null; then
    echo "seeder exited:" >&2
    tail -n 30 "$OUT/seeder.log" >&2
    exit 1
  fi
  sleep 0.5
done
if [ ! -f "$MAGNET_OUT" ]; then
  echo "seeder did not produce a magnet:" >&2
  tail -n 30 "$OUT/seeder.log" >&2
  exit 1
fi
MAGNET="$(cat "$MAGNET_OUT")"

META_URI="$("$PYTHON" - "$SEED_DIR/$NAME.metadata.json" "$NAME" "$MAGNET" "$TORRENT_OUT" <<'PY2'
import base64
import json
import sys

path, name, magnet, torrent = sys.argv[1:]
metadata = {"name": name, "magnet": magnet, "torrent": torrent}
with open(path, "w") as handle:
    json.dump(metadata, handle, indent=2)
    handle.write("\n")
raw = json.dumps(metadata, separators=(",", ":")).encode()
print("data:application/json;base64," + base64.b64encode(raw).decode())
PY2
)"

export ANNA_PRIVATE_KEY="${ANNA_PRIVATE_KEY:-$ANVIL_KEY}"
if [ "${PUBLISH:-1}" = "1" ] && [ -n "${REGISTRY_ADDRESS:-}" ] && "$ANNA" publish "$MAGNET" \
  --registry "$REGISTRY_ADDRESS" --rpc "$RPC" \
  --metadata-cid "$META_URI" --license cc-by >/dev/null 2>"$OUT/publish.log"; then
  echo "published to the local index"
else
  echo "warning: could not publish to the local index (see $OUT/publish.log)" >&2
fi

"$PYTHON" - "$OUT/share.json" "$PUBLIC_URL" "$TRACKER" "$MAGNET" "$TORRENT_OUT" <<'PY'
import json
import sys

path, url, tracker, magnet, torrent = sys.argv[1:]
with open(path, "w") as handle:
    json.dump({"gateway": url, "tracker": tracker, "magnet": magnet, "torrent": torrent}, handle, indent=2)
    handle.write("\n")
PY

cat <<EOF

Public gateway: $PUBLIC_URL
Tracker:        $TRACKER
Magnet:         $MAGNET
Torrent:        $TORRENT_OUT
Share file:     $OUT/share.json

Index UI: $PUBLIC_URL

This script keeps the gateway, the tunnel and a WebTorrent seeder alive.
Browser peers connect over WebRTC through the tracker; desktop clients can use
DHT/LSD or the .torrent directly. Ctrl+C stops everything.
EOF

wait "$TUNNEL_PID"
