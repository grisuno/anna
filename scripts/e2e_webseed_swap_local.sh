#!/usr/bin/env bash
# Proves the client-side webseed hot-swap without cloudflared:
# aria2 starts downloading from daemon A, A dies, aria2.changeUri points it at
# daemon B and the download must finish with a matching sha256.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
SIZE="${1:-20000000}"
OUT="${2:-$PWD/anna-swap}"
PORT_A=6886
PORT_B=6889
RPC_PORT=6801

rm -rf "$OUT"
mkdir -p "$OUT/download"
head -c "$SIZE" /dev/urandom >"$OUT/swapfile.bin"

SEED_PID="" DA_PID="" DB_PID="" ARIA_PID=""
cleanup() {
  for pid in "$SEED_PID" "$DA_PID" "$DB_PID" "$ARIA_PID"; do
    [ -n "$pid" ] && kill "$pid" 2>/dev/null || true
  done
}
trap cleanup EXIT INT TERM

node "$ROOT/scripts/seed_node.mjs" "$OUT/swapfile.bin" --out-dir "$OUT/seed" --private >"$OUT/seed.log" 2>&1 &
SEED_PID=$!
for _ in $(seq 1 60); do [ -f "$OUT/seed/swapfile.bin.magnet" ] && break; sleep 0.5; done
MAGNET="$(cat "$OUT/seed/swapfile.bin.magnet")"
INFO_HASH="$("$PYTHON" -c 'import json,sys; print(json.load(open(sys.argv[1]))["infoHash"])' "$OUT/seed/swapfile.bin.seed.json")"

mkdir -p "$OUT/a" "$OUT/b"
( cd "$OUT/a" && exec env PORT=$PORT_A ANNA_DAEMON_TOKEN=test-token node "$ROOT/scripts/anna_daemon.mjs" ) >"$OUT/daemon-a.log" 2>&1 &
DA_PID=$!
( cd "$OUT/b" && exec env PORT=$PORT_B ANNA_DAEMON_TOKEN=test-token node "$ROOT/scripts/anna_daemon.mjs" ) >"$OUT/daemon-b.log" 2>&1 &
DB_PID=$!
sleep 2

curl -s -X POST -H "Authorization: Bearer test-token" --data "$MAGNET" "http://127.0.0.1:$PORT_A/api/add" >/dev/null
curl -s -X POST -H "Authorization: Bearer test-token" --data "$MAGNET" "http://127.0.0.1:$PORT_B/api/add" >/dev/null
DONE=0
for _ in $(seq 1 120); do
  DONE=$({ curl -s -H "Authorization: Bearer test-token" "http://127.0.0.1:$PORT_A/api/torrents"; curl -s -H "Authorization: Bearer test-token" "http://127.0.0.1:$PORT_B/api/torrents"; } | grep -o '"done":true' | wc -l || true)
  if [ "$DONE" -ge 2 ]; then break; fi
  sleep 1
done
if [ "$DONE" -lt 2 ]; then
  echo "daemons did not finish downloading" >&2
  exit 1
fi

"$PYTHON" - "$INFO_HASH" "$OUT/seed/swapfile.bin.torrent" "$PORT_A" "$OUT/swap.torrent" <<'PY'
import sys
from anna_cli.bencode import decode, encode

info_hash, src, port, dst = sys.argv[1:]
meta = decode(open(src, "rb").read())
meta.pop(b"announce", None)
meta.pop(b"announce-list", None)
meta[b"url-list"] = [f"http://127.0.0.1:{port}/webseed/{info_hash}/".encode()]
open(dst, "wb").write(encode(meta))
PY

aria2c --enable-rpc --rpc-listen-port="$RPC_PORT" --rpc-secret=secret \
  --enable-dht=false --bt-enable-lpd=false --seed-time=0 --file-allocation=none \
  --max-overall-download-limit="${E2E_MAX_DL:-2M}" \
  --summary-interval=0 --console-log-level=warn -d "$OUT/download" \
  >"$OUT/aria2.log" 2>&1 &
ARIA_PID=$!
sleep 1

rpc() {
  "$PYTHON" - "$RPC_PORT" "$@" <<'PY'
import json
import sys
import urllib.request

port, method, *params = sys.argv[1:]
payload = json.dumps({"jsonrpc": "2.0", "id": "anna", "method": method, "params": ["token:secret", *json.loads(params[0])] if params else ["token:secret"]}).encode()
request = urllib.request.Request(f"http://127.0.0.1:{port}/jsonrpc", payload, {"content-type": "application/json"})
result = json.load(urllib.request.urlopen(request))
if "error" in result:
    raise SystemExit(result["error"])
print(result["result"])
PY
}

GID="$(rpc aria2.addTorrent "[\"$(base64 -w0 "$OUT/swap.torrent")\", []]")"
echo "aria2 gid: $GID"
sleep 2
kill "$DA_PID"
DA_PID=""
DOWNLOADED=$(stat -c %s "$OUT/download/swapfile.bin" 2>/dev/null || echo 0)
echo "daemon A killed after $DOWNLOADED bytes"
rpc aria2.changeUri "[\"$GID\", 1, [], [\"http://127.0.0.1:$PORT_B/webseed/$INFO_HASH/\"]]" >/dev/null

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

sha256sum "$OUT/swapfile.bin" "$OUT/download/swapfile.bin" | awk '{print $1}' | uniq -c
if [ "$(sha256sum "$OUT/swapfile.bin" | cut -d' ' -f1)" = "$(sha256sum "$OUT/download/swapfile.bin" | cut -d' ' -f1)" ]; then
  echo "SWAP_OK"
else
  echo "checksum mismatch" >&2
  exit 1
fi
