#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${PORT:-8787}"
GATEWAY_URL="${GATEWAY_URL:-http://127.0.0.1:$PORT}"
CLOUDFLARED="${CLOUDFLARED_BIN:-$(command -v cloudflared || true)}"

if [ -z "$CLOUDFLARED" ]; then
  echo "cloudflared not found; downloading the official binary..." >&2
  CLOUDFLARED="$("$ROOT/deploy/install_cloudflared.sh" | tail -n 1)"
fi

if ! curl -fsS "$GATEWAY_URL/api/health" >/dev/null 2>&1; then
  echo "gateway is not running on $GATEWAY_URL (start it with: cd gateway && npx wrangler dev)" >&2
  exit 1
fi

LOG="$(mktemp)"
TUNNEL_PID=""
cleanup() {
  if [ -n "$TUNNEL_PID" ]; then kill "$TUNNEL_PID" 2>/dev/null || true; fi
  rm -f "$LOG"
}
trap cleanup EXIT

"$CLOUDFLARED" tunnel --no-autoupdate --url "$GATEWAY_URL" >"$LOG" 2>&1 &
TUNNEL_PID=$!

PUBLIC_URL=""
for _ in $(seq 1 120); do
  PUBLIC_URL="$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' "$LOG" | head -1 || true)"
  if [ -n "$PUBLIC_URL" ]; then break; fi
  if ! kill -0 "$TUNNEL_PID" 2>/dev/null; then
    echo "cloudflared exited:" >&2
    cat "$LOG" >&2
    exit 1
  fi
  sleep 0.5
done

if [ -z "$PUBLIC_URL" ]; then
  echo "could not get a public URL from cloudflared" >&2
  exit 1
fi

echo "Public gateway: $PUBLIC_URL"
echo "Tracker:        wss://${PUBLIC_URL#https://}/tracker"
echo "Press Ctrl+C to stop the tunnel."
wait "$TUNNEL_PID"
