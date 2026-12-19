#!/usr/bin/env bash
# Proves webseed failover in fetch_private: the torrent's url-list points at
# daemon A, --webseed adds daemon B, A dies mid-transfer and B completes.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
TARGET="${1:-}"
if [ ! -f "$TARGET" ]; then
  echo "usage: scripts/e2e_webseed_retry_local.sh <file>" >&2
  exit 2
fi
OUT="${2:-$PWD/anna-retry}"
PORT_A=6886
PORT_B=6889
TOKEN=test-token
rm -rf "$OUT"
mkdir -p "$OUT/a" "$OUT/b" "$OUT/dl"

SEED_PID="" DA_PID="" DB_PID=""
cleanup() {
  for pid in "$SEED_PID" "$DA_PID" "$DB_PID"; do
    [ -n "$pid" ] && kill "$pid" 2>/dev/null || true
  done
}
trap cleanup EXIT INT TERM

node "$ROOT/scripts/seed_node.mjs" "$TARGET" --out-dir "$OUT/seed" --private >"$OUT/seed.log" 2>&1 &
SEED_PID=$!
for _ in $(seq 1 60); do [ -f "$OUT/seed/$(basename "$TARGET").magnet" ] && break; sleep 0.5; done
NAME="$(basename "$TARGET")"
MAGNET="$(cat "$OUT/seed/$NAME.magnet")"
INFO_HASH="$("$PYTHON" -c 'import json,sys; print(json.load(open(sys.argv[1]))["infoHash"])' "$OUT/seed/$NAME.seed.json")"

( cd "$OUT/a" && exec env PORT=$PORT_A ANNA_DAEMON_TOKEN=$TOKEN node "$ROOT/scripts/anna_daemon.mjs" ) >"$OUT/a.log" 2>&1 &
DA_PID=$!
( cd "$OUT/b" && exec env PORT=$PORT_B ANNA_DAEMON_TOKEN=$TOKEN node "$ROOT/scripts/anna_daemon.mjs" ) >"$OUT/b.log" 2>&1 &
DB_PID=$!
sleep 2
for port in $PORT_A $PORT_B; do
  curl -s -X POST -H "Authorization: Bearer $TOKEN" --data "$MAGNET" "http://127.0.0.1:$port/api/add" >/dev/null
done
DONE=0
for _ in $(seq 1 120); do
  DONE=$({ curl -s -H "Authorization: Bearer $TOKEN" "http://127.0.0.1:$PORT_A/api/torrents"; curl -s -H "Authorization: Bearer $TOKEN" "http://127.0.0.1:$PORT_B/api/torrents"; } | grep -o '"done":true' | wc -l || true)
  if [ "$DONE" -ge 2 ]; then break; fi
  sleep 1
done
[ "$DONE" -ge 2 ] || { echo "daemons did not fetch the file" >&2; exit 1; }

"$PYTHON" - "$INFO_HASH" "$OUT/seed/$NAME.torrent" "$PORT_A" "$OUT/retry.torrent" <<'PY'
import sys
from anna_cli.bencode import decode, encode
h, src, port, dst = sys.argv[1:]
m = decode(open(src, "rb").read())
m.pop(b"announce", None); m.pop(b"announce-list", None)
m[b"url-list"] = [f"http://127.0.0.1:{port}/webseed/{h}/".encode()]
open(dst, "wb").write(encode(m))
PY

node "$ROOT/scripts/fetch_private.mjs" "$OUT/retry.torrent" "$OUT/dl" \
  --webseed "http://127.0.0.1:$PORT_B/webseed/$INFO_HASH/" >"$OUT/client.log" 2>&1 &
CLIENT=$!
FORCE_KILLED=0
for _ in $(seq 1 600); do
  if grep -qE '[0-9]+\.[0-9]%' "$OUT/client.log" 2>/dev/null; then
    kill "$DA_PID" 2>/dev/null || true
    DA_PID=""
    FORCE_KILLED=1
    break
  fi
  kill -0 "$CLIENT" 2>/dev/null || break
  sleep 0.05
done
[ "$FORCE_KILLED" = "1" ] || { echo "the client finished before daemon A could be killed" >&2; exit 1; }
wait "$CLIENT"; RC=$?
echo "client rc: $RC"
if ! grep -q "failing over to webseed" "$OUT/client.log"; then
  echo "no failover happened" >&2
  tail -5 "$OUT/client.log" >&2
  exit 1
fi
if [ "$(sha256sum "$TARGET" | cut -d' ' -f1)" = "$(sha256sum "$OUT/dl/$NAME" | cut -d' ' -f1)" ]; then
  echo "RETRY_OK"
else
  echo "checksum mismatch" >&2
  exit 1
fi
