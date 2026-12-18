#!/usr/bin/env bash
set -uo pipefail

GATEWAY_URL="${GATEWAY_URL:-http://127.0.0.1:8787}"
CLOUDFLARED="${CLOUDFLARED:-.tools/bin/cloudflared}"
POINTER="${POINTER:-anna-share/tracker.json}"
PUBLISH_CMD="${PUBLISH_CMD:-}"
INTERVAL="${INTERVAL:-10}"
LOG="${LOG:-/tmp/anna-cloudflared.log}"

if ! command -v "$CLOUDFLARED" >/dev/null 2>&1; then
  echo "cloudflared not found: $CLOUDFLARED (run deploy/install_cloudflared.sh)" >&2
  exit 1
fi

mkdir -p "$(dirname "$POINTER")"
TUNNEL_PID=""
cleanup() {
  if [ -n "$TUNNEL_PID" ]; then kill "$TUNNEL_PID" 2>/dev/null; fi
}
trap cleanup EXIT
trap 'exit 143' INT TERM

publish() {
  local url="${1%/}"
  python3 - "$POINTER" "$url" <<'PY2'
import json
import os
import sys
import tempfile
import time

path, url = sys.argv[1:]
data = {"gateway": url, "tracker": url + "/tracker", "updated": int(time.time())}
fd, tmp = tempfile.mkstemp(dir=os.path.dirname(path) or ".")
with os.fdopen(fd, "w") as handle:
    json.dump(data, handle, indent=2)
    handle.write("\n")
os.replace(tmp, path)
PY2
  echo "tracker -> $url/tracker"
  if [ -n "$PUBLISH_CMD" ]; then
    "$PUBLISH_CMD" "$url" || echo "publish command failed" >&2
  fi
}

while true; do
  : >"$LOG"
  "$CLOUDFLARED" tunnel --no-autoupdate --url "$GATEWAY_URL" >"$LOG" 2>&1 &
  TUNNEL_PID=$!
  URL=""
  for _ in $(seq 1 120); do
    URL="$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' "$LOG" | head -1 || true)"
    if [ -n "$URL" ]; then break; fi
    if ! kill -0 "$TUNNEL_PID" 2>/dev/null; then break; fi
    sleep 1
  done
  if [ -n "$URL" ]; then publish "$URL"; fi

  while kill -0 "$TUNNEL_PID" 2>/dev/null; do
    sleep "$INTERVAL"
    CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$URL" || true)"
    if [ -z "$CODE" ] || [ "$CODE" = "000" ]; then
      echo "tunnel stopped answering, restarting" >&2
      kill "$TUNNEL_PID" 2>/dev/null
      break
    fi
  done
  wait "$TUNNEL_PID" 2>/dev/null
  TUNNEL_PID=""
  echo "tunnel exited, relaunching" >&2
  sleep 1
done
