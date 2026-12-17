#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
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
CLOUDFLARED="${CLOUDFLARED_BIN:-$(command -v cloudflared || true)}"

if [ -z "$CLOUDFLARED" ]; then
  echo "cloudflared not found; downloading the official binary..." >&2
  CLOUDFLARED="$("$ROOT/deploy/install_cloudflared.sh" | tail -n 1)"
fi

GATEWAY_PID=""
TUNNEL_PID=""
cleanup() {
  if [ -n "$TUNNEL_PID" ]; then kill "$TUNNEL_PID" 2>/dev/null || true; fi
  if [ -n "$GATEWAY_PID" ]; then kill "$GATEWAY_PID" 2>/dev/null || true; fi
}
trap cleanup EXIT INT TERM

if ! curl -fsS "$GATEWAY_URL/api/health" >/dev/null 2>&1; then
  echo "starting gateway on $GATEWAY_URL..."
  (
    cd "$ROOT/gateway"
    "$WRANGLER" dev \
      --port "$PORT" \
      --var "RPC_URL:$RPC" \
      --var "REGISTRY_ADDRESS:${REGISTRY_ADDRESS:-0x0000000000000000000000000000000000000000}" \
      --var "COLLECTIONS_ADDRESS:${COLLECTIONS_ADDRESS:-0x0000000000000000000000000000000000000000}"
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
TORRENT_OUT="$OUT/$NAME.torrent"
MAGNET_OUT="$OUT/$NAME.magnet"
MAGNET="$("$ANNA" torrent create "$TARGET" --tracker "$TRACKER" --out "$TORRENT_OUT" --magnet-out "$MAGNET_OUT")"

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

Add the .torrent to qBittorrent/Transmission (or seed a single file from the
browser Seed tab) and share the magnet. Keep this running: Ctrl+C stops the
tunnel and the gateway it started.
EOF

wait "$TUNNEL_PID"
