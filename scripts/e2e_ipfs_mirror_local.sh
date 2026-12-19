#!/usr/bin/env bash
# Prueba: 1) el gateway IPFS sirve como webseed (Range incluido), 2) failover
# daemon->mirror a mitad de transferencia, 3) solo ciphertext ANN1 toca IPFS.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"; ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"; NODE="${NODE_BIN:-node}"
OUT="${1:-$PWD/anna-mirror}"; TOKEN=test-token
rm -rf "$OUT"; mkdir -p "$OUT"
free_port() { "$PYTHON" -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()'; }
DAEMON_PORT="$(free_port)"; IPFS_API_PORT="$(free_port)"; IPFS_GW_PORT="$(free_port)"
GATEWAY="http://127.0.0.1:$IPFS_GW_PORT"
IPFS="${KUBO_BIN:-$("$ROOT/deploy/install_kubo.sh" | tail -n 1)}"
export IPFS_PATH="$OUT/ipfs"
PIDS=(); cleanup() { for pid in "${PIDS[@]:-}"; do kill "$pid" 2>/dev/null || true; done; }
trap cleanup EXIT INT TERM

SRC="$OUT/mirror-src"; mkdir -p "$SRC/sub"
MARKER="anna-canary-$(head -c 8 /dev/urandom | od -An -tx1 | tr -d ' \n')"
head -c 5000000 /dev/urandom >"$SRC/big.bin"
printf 'hello %s\n' "$MARKER" >"$SRC/sub/nested.txt"; : >"$SRC/empty.bin"
( cd "$SRC" && find . -type f -print0 | sort -z | xargs -0 sha256sum ) >"$OUT/orig.sha"

ENC_JSON="$("$NODE" "$ROOT/scripts/encrypt_share.mjs" "$SRC" --out "$OUT/enc")"
STAGING="$("$PYTHON" -c 'import json,sys; print(json.loads(sys.argv[1])["staging"])' "$ENC_JSON")"
CAP_KEY="$("$PYTHON" -c 'import json,sys; print(json.loads(sys.argv[1])["key"])' "$ENC_JSON")"
ENC_NAME="$(basename "$STAGING")"

"$IPFS" init --profile=test >/dev/null 2>&1
"$IPFS" config Addresses.API "/ip4/127.0.0.1/tcp/$IPFS_API_PORT"
"$IPFS" config Addresses.Gateway "/ip4/127.0.0.1/tcp/$IPFS_GW_PORT"
"$IPFS" config --json Bootstrap '[]'; "$IPFS" config --json Discovery.MDNS.Enabled false
"$IPFS" daemon --offline >"$OUT/ipfs.log" 2>&1 & PIDS+=($!)
for _ in $(seq 1 60); do "$IPFS" id >/dev/null 2>&1 && break; sleep 0.5; done
"$IPFS" id >/dev/null || { echo "kubo did not start" >&2; tail -20 "$OUT/ipfs.log" >&2; exit 1; }

# pinear el PADRE: los paths del torrent son "<ENC_NAME>/<blob>"
ROOT_CID="$("$IPFS" add -r -Q --cid-version=1 "$OUT/enc")"
MIRROR_BASE="$GATEWAY/ipfs/$ROOT_CID/"; echo "mirror root: $ROOT_CID"

for f in "$STAGING"/*; do
  name="$(basename "$f")"
  curl -fsS "$MIRROR_BASE$ENC_NAME/$name" -o "$OUT/got.bin"
  cmp "$f" "$OUT/got.bin"
  [ "$(head -c 4 "$OUT/got.bin")" = "ANN1" ] || { echo "not ANN1 on IPFS: $name" >&2; exit 1; }
  LC_ALL=C grep -aq "$MARKER" "$OUT/got.bin" && { echo "PLAINTEXT LEAK: $name" >&2; exit 1; }
  LC_ALL=C grep -aq "$CAP_KEY" "$OUT/got.bin" && { echo "KEY LEAK: $name" >&2; exit 1; }
done; echo "ciphertext-only: OK"

"$NODE" "$ROOT/scripts/seed_node.mjs" "$STAGING" --out-dir "$OUT/seed" --private >"$OUT/seed.log" 2>&1 & PIDS+=($!)
for _ in $(seq 1 60); do [ -f "$OUT/seed/$ENC_NAME.magnet" ] && break; sleep 0.5; done
MAGNET="$(cat "$OUT/seed/$ENC_NAME.magnet")"
H="$("$PYTHON" -c 'import json,sys; print(json.load(open(sys.argv[1]))["infoHash"])' "$OUT/seed/$ENC_NAME.seed.json")"
( cd "$OUT" && exec env PORT="$DAEMON_PORT" ANNA_DAEMON_TOKEN="$TOKEN" ANNA_DAEMON_DOWNLOAD_DIR="$OUT/daemon-dl" "$NODE" "$ROOT/scripts/anna_daemon.mjs" ) >"$OUT/daemon.log" 2>&1 &
DA_PID=$!; PIDS+=("$DA_PID"); sleep 1.5
curl -s -X POST -H "Authorization: Bearer $TOKEN" --data "$MAGNET" "http://127.0.0.1:$DAEMON_PORT/api/add" >/dev/null
DONE=0; for _ in $(seq 1 90); do
  DONE=$(curl -s -H "Authorization: Bearer $TOKEN" "http://127.0.0.1:$DAEMON_PORT/api/torrents" | grep -o '"done":true' | wc -l || true)
  [ "$DONE" -ge 1 ] && break; sleep 1
done; [ "$DONE" -ge 1 ] || { echo "daemon did not fetch" >&2; exit 1; }

rewrite() { "$PYTHON" - "$OUT/seed/$ENC_NAME.torrent" "$1" "$2" <<'PY'
import sys
from anna_cli.bencode import decode, encode
src, dst, ws = sys.argv[1:]
m = decode(open(src, "rb").read())
m.pop(b"announce", None); m.pop(b"announce-list", None)
m[b"url-list"] = [ws.encode()]
open(dst, "wb").write(encode(m))
PY
}

# fase 1: mirror puro (url-list = gateway; ejercita Range del gateway)
rewrite "$OUT/mirror.torrent" "$MIRROR_BASE"
"$NODE" "$ROOT/scripts/fetch_private.mjs" "$OUT/mirror.torrent" "$OUT/dl1" >"$OUT/mirror.log" 2>&1
"$ANNA" decrypt-cap --key "$CAP_KEY" --in "$OUT/dl1" --out "$OUT/real1"
( cd "$OUT/real1/mirror-src" && sha256sum -c "$OUT/orig.sha" ); echo "mirror-only: OK"

# fase 2: A muere a mitad, el mirror completa
rewrite "$OUT/retry.torrent" "http://127.0.0.1:$DAEMON_PORT/webseed/$H/"
"$NODE" "$ROOT/scripts/fetch_private.mjs" "$OUT/retry.torrent" "$OUT/dl2" --webseed "$MIRROR_BASE" >"$OUT/failover.log" 2>&1 &
CLIENT=$!; FORCE_KILLED=0
for _ in $(seq 1 600); do
  if grep -qE '[0-9]+\.[0-9]%' "$OUT/failover.log" 2>/dev/null; then kill "$DA_PID" 2>/dev/null || true; FORCE_KILLED=1; break; fi
  kill -0 "$CLIENT" 2>/dev/null || break; sleep 0.05
done
[ "$FORCE_KILLED" = "1" ] || { echo "client finished before A could be killed" >&2; exit 1; }
wait "$CLIENT"
grep -q "failing over to webseed: $MIRROR_BASE" "$OUT/failover.log" || { echo "no failover to mirror" >&2; tail -5 "$OUT/failover.log" >&2; exit 1; }
"$ANNA" decrypt-cap --key "$CAP_KEY" --in "$OUT/dl2" --out "$OUT/real2"
( cd "$OUT/real2/mirror-src" && sha256sum -c "$OUT/orig.sha" )
echo "MIRROR_OK"
