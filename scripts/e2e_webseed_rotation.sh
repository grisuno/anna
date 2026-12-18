#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
TARGET="${1:-}"
if [ ! -f "$TARGET" ]; then
  echo "usage: scripts/e2e_webseed_rotation.sh <file>" >&2
  exit 2
fi
OUT="${2:-$PWD/anna-rotate}"
rm -rf "$OUT"
mkdir -p "$OUT"

SHARE_PID=""
ARIA2_PID=""
cleanup() {
  if [ -n "$SHARE_PID" ]; then kill "$SHARE_PID" 2>/dev/null || true; fi
  if [ -n "$ARIA2_PID" ]; then kill "$ARIA2_PID" 2>/dev/null || true; fi
}
trap cleanup EXIT INT TERM

"$ROOT/scripts/share_local.sh" "$TARGET" "$OUT/share" --private >"$OUT/share.log" 2>&1 &
SHARE_PID=$!
NAME="$(basename "$TARGET")"
for _ in $(seq 1 300); do
  if [ -f "$OUT/share/seed/$NAME.private.torrent" ] && [ -f "$OUT/share/daemon-tunnel.pid" ]; then break; fi
  if ! kill -0 "$SHARE_PID" 2>/dev/null; then
    echo "share_local exited:" >&2
    tail -n 20 "$OUT/share.log" >&2
    exit 1
  fi
  sleep 1
done
TORRENT="$OUT/share/seed/$NAME.private.torrent"
MAGNET_FILE="$OUT/share/seed/$NAME.private.magnet"
[ -f "$TORRENT" ] || { echo "no private torrent produced" >&2; exit 1; }

aria2c --enable-rpc --rpc-listen-port=6800 --rpc-secret=secret \
  --enable-dht=false --bt-enable-lpd=false --seed-time=0 --file-allocation=none \
  --summary-interval=0 --console-log-level=warn -d "$OUT/download" \
  >"$OUT/aria2.log" 2>&1 &
ARIA2_PID=$!
sleep 1

rpc() {
  "$PYTHON" - "$@" <<'PY'
import json
import sys
import urllib.request

method, *params = sys.argv[1:]
payload = json.dumps({"jsonrpc": "2.0", "id": "anna", "method": method, "params": ["token:secret", *json.loads(params[0])] if params else ["token:secret"]}).encode()
request = urllib.request.Request("http://127.0.0.1:6800/jsonrpc", payload, {"content-type": "application/json"})
result = json.load(urllib.request.urlopen(request))
if "error" in result:
    raise SystemExit(result["error"])
print(result["result"])
PY
}

GID="$(rpc aria2.addTorrent "[\"$(base64 -w0 "$TORRENT")\", []]")"
echo "aria2 gid: $GID"
sleep 3

WS_BEFORE="$(sed -E 's/.*ws=([^&]+).*/\1/' "$MAGNET_FILE")"
echo "killing the webseed tunnel..."
kill "$(cat "$OUT/share/daemon-tunnel.pid")"
for _ in $(seq 1 180); do
  WS_AFTER="$(sed -E 's/.*ws=([^&]+).*/\1/' "$MAGNET_FILE")"
  if [ "$WS_AFTER" != "$WS_BEFORE" ]; then break; fi
  sleep 1
done
if [ "$WS_AFTER" = "$WS_BEFORE" ]; then
  echo "webseed did not rotate" >&2
  exit 1
fi
NEW_WS="$("$PYTHON" -c 'import sys,urllib.parse; print(urllib.parse.unquote(sys.argv[1]))' "$WS_AFTER")"
echo "rotated to $NEW_WS"
for _ in $(seq 1 120); do
  if curl -fsS -r 0-0 "$NEW_WS" >/dev/null 2>&1; then break; fi
  sleep 1
done
rpc aria2.changeUri "[\"$GID\", 1, [], [\"$NEW_WS\"]]" >/dev/null

for _ in $(seq 1 300); do
  STATUS="$(rpc aria2.tellStatus "[\"$GID\", [\"status\"]]")"
  case "$STATUS" in
    *complete*) break ;;
    *error*) echo "aria2 failed: $STATUS" >&2; exit 1 ;;
  esac
  sleep 1
done
STATUS="$(rpc aria2.tellStatus "[\"$GID\", [\"status\"]]")"
if ! echo "$STATUS" | grep -q complete; then
  echo "download did not finish: $STATUS" >&2
  exit 1
fi

sha256sum "$TARGET" "$OUT/download/$NAME" | awk '{print $1}' | uniq -c
if [ "$(sha256sum "$TARGET" | cut -d' ' -f1)" = "$(sha256sum "$OUT/download/$NAME" | cut -d' ' -f1)" ]; then
  echo "ROTATION_OK"
else
  echo "checksum mismatch" >&2
  exit 1
fi
