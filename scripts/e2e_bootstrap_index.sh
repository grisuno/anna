#!/usr/bin/env bash
# Bootstraps a download from the real on-chain index: publishes an entry with
# anna publish against a local Registry (bytes32 infohash), reads it back from
# the gateway and downloads with fetch_private using the 40-hex infohash.
# No cloudflared: the daemon webseed is addressed locally.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$PATH:$HOME/.foundry/bin"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
WRANGLER="${WRANGLER_BIN:-$ROOT/node_modules/.bin/wrangler}"
RPC="${RPC:-http://127.0.0.1:8545}"
PORT="${PORT:-$("$PYTHON" -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()')}"
GATEWAY="http://127.0.0.1:$PORT"
DAEMON_PORT="${DAEMON_PORT:-6880}"
ANVIL_KEY="${ANVIL_KEY:-0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80}"
OUT="${1:-$PWD/anna-bootstrap}"
ANNA_MIRRORS="${ANNA_MIRRORS:-ipfs://bafybeitest}"
export ANNA_MIRRORS

rm -rf "$OUT"
mkdir -p "$OUT/dl" "$OUT/daemon"
head -c 5000000 /dev/urandom >"$OUT/big.bin"

PIDS=()
cleanup() {
  for pid in "${PIDS[@]}"; do kill "$pid" 2>/dev/null || true; done
}
trap cleanup EXIT INT TERM

if ! cast chain-id --rpc-url "$RPC" >/dev/null 2>&1; then
  anvil --silent >"$OUT/anvil.log" 2>&1 &
  PIDS+=($!)
  for _ in $(seq 1 60); do
    cast chain-id --rpc-url "$RPC" >/dev/null 2>&1 && break
    sleep 0.25
  done
fi

REGISTRY="$(forge create "$ROOT/contracts/src/Registry.sol:Registry" --rpc-url "$RPC" \
  --private-key "$ANVIL_KEY" --broadcast 2>/dev/null | awk '/Deployed to:/ {print $3}')"
[ -n "$REGISTRY" ] || { echo "could not deploy the registry" >&2; exit 1; }
echo "registry: $REGISTRY"

(
  cd "$ROOT/gateway"
  "$WRANGLER" dev --port "$PORT" \
    --var "RPC_URL:$RPC" \
    --var "REGISTRY_ADDRESS:$REGISTRY" \
    --var "COLLECTIONS_ADDRESS:0x0000000000000000000000000000000000000000" \
    --var "ALLOWED_ORIGIN:*" \
    --var "CACHE_TTL_SECONDS:5"
) >"$OUT/gateway.log" 2>&1 &
PIDS+=($!)
for _ in $(seq 1 120); do
  curl -fsS "$GATEWAY/api/health" >/dev/null 2>&1 && break
  sleep 0.5
done
curl -fsS "$GATEWAY/api/health" >/dev/null || { echo "gateway did not start" >&2; tail -n 20 "$OUT/gateway.log" >&2; exit 1; }

ENC_JSON="$(node "$ROOT/scripts/encrypt_share.mjs" "$OUT/big.bin" --out "$OUT/enc")"
ENC_STAGING="$("$PYTHON" -c 'import json,sys; print(json.loads(sys.argv[1])["staging"])' "$ENC_JSON")"
CAP_KEY="$("$PYTHON" -c 'import json,sys; print(json.loads(sys.argv[1])["key"])' "$ENC_JSON")"
ENC_NAME="$(basename "$ENC_STAGING")"
node "$ROOT/scripts/seed_node.mjs" "$ENC_STAGING" --out-dir "$OUT/seed" --private >"$OUT/seed.log" 2>&1 &
PIDS+=($!)
for _ in $(seq 1 60); do [ -f "$OUT/seed/$ENC_NAME.magnet" ] && break; sleep 0.5; done
MAGNET="$(cat "$OUT/seed/$ENC_NAME.magnet")"
H="$("$PYTHON" -c 'import json,sys; print(json.load(open(sys.argv[1]))["infoHash"])' "$OUT/seed/$ENC_NAME.seed.json")"
echo "infohash: $H (${#H} hex)"

( cd "$OUT/daemon" && exec env PORT="$DAEMON_PORT" ANNA_DAEMON_TOKEN=test-token node "$ROOT/scripts/anna_daemon.mjs" ) >"$OUT/daemon.log" 2>&1 &
PIDS+=($!)
sleep 1.5
curl -s -X POST -H "Authorization: Bearer test-token" --data "$MAGNET" "http://127.0.0.1:$DAEMON_PORT/api/add" >/dev/null
DONE=0
for _ in $(seq 1 90); do
  DONE=$(curl -s -H "Authorization: Bearer test-token" "http://127.0.0.1:$DAEMON_PORT/api/torrents" | grep -o '"done":true' | wc -l || true)
  if [ "$DONE" -ge 1 ]; then break; fi
  sleep 1
done
[ "$DONE" -ge 1 ] || { echo "daemon did not fetch the torrent" >&2; exit 1; }

"$PYTHON" - "$H" "$OUT/seed/$ENC_NAME.torrent" "$DAEMON_PORT" "$OUT/meta_uri.txt" <<'PY'
import base64
import json
import os
import sys
import urllib.parse

from anna_cli.bencode import decode, encode

h, src, port, dst = sys.argv[1:]
ws = f"http://127.0.0.1:{port}/webseed/{h}/"
meta = decode(open(src, "rb").read())
meta.pop(b"announce", None)
meta.pop(b"announce-list", None)
meta[b"url-list"] = [ws.encode()]
magnet = f"magnet:?xt=urn:btih:{h}&ws={urllib.parse.quote(ws, safe='')}"
payload = {
    "name": "big.bin",
    "magnet": magnet,
    "torrentData": base64.b64encode(encode(meta)).decode(),
}
mirrors = [item.strip() for item in os.environ.get("ANNA_MIRRORS", "").split(",") if item.strip()]
if mirrors:
    payload["mirrors"] = [{"kind": item.split("://", 1)[0], "cid": item.split("://", 1)[1]} for item in mirrors]
raw = json.dumps(payload, separators=(",", ":")).encode()
open(dst, "w").write("data:application/json;base64," + base64.b64encode(raw).decode())
open(dst + ".magnet", "w").write(magnet)
PY
META_URI="$(cat "$OUT/meta_uri.txt")"
MAGNET_WS="$(cat "$OUT/meta_uri.txt.magnet")"
ANNA_PRIVATE_KEY="$ANVIL_KEY" "$ANNA" publish "$MAGNET_WS" \
  --registry "$REGISTRY" --rpc "$RPC" --metadata-cid "$META_URI" --license cc-by \
  >"$OUT/publish.log" 2>&1 || { echo "anna publish failed" >&2; tail -n 20 "$OUT/publish.log" >&2; exit 1; }

ENTRY_HEX=""
for _ in $(seq 1 60); do
  ENTRY_HEX="$(curl -s "$GATEWAY/api/entries" | "$PYTHON" -c 'import json,sys; h = sys.argv[1].lower(); entries = json.load(sys.stdin)["entries"]; print(next((e["infohash"] for e in entries if e["infohash"].lower().endswith(h)), ""))' "$H")"
  [ -n "$ENTRY_HEX" ] && break
  sleep 1
done
[ -n "$ENTRY_HEX" ] || { echo "no entry in the index" >&2; exit 1; }
echo "index infohash: $ENTRY_HEX (${#ENTRY_HEX} chars)"
case "$ENTRY_HEX" in
  *"$H") ;;
  *) echo "index entry does not match $H" >&2; exit 1 ;;
esac

node "$ROOT/scripts/fetch_private.mjs" "$H" "$OUT/dl" --index "$GATEWAY"

"$ANNA" decrypt-cap --key "$CAP_KEY" --in "$OUT/dl" --out "$OUT/real"
( cd "$OUT" && sha256sum big.bin ) >"$OUT/orig.sha"
if ( cd "$OUT/real/big.bin" && sha256sum -c "$OUT/orig.sha" ); then
  MIRROR_SEEN="$(curl -s "$GATEWAY/api/entries" | "$PYTHON" -c '
import base64, json, sys
h = sys.argv[1].lower()
for entry in json.load(sys.stdin)["entries"]:
    if entry["infohash"].lower().endswith(h):
        cid = entry["metadataCID"]
        payload = json.loads(base64.b64decode(cid.split(",", 1)[1])) if cid.startswith("data:") else {}
        print((payload.get("mirrors") or [{}])[0].get("cid", ""))
        break
' "$H")"
  [ "$MIRROR_SEEN" = "${ANNA_MIRRORS#ipfs://}" ] || { echo "mirror not in metadata: $MIRROR_SEEN" >&2; exit 1; }
  echo "mirror in metadata: $MIRROR_SEEN"
  "$PYTHON" - "$OUT/meta_uri.txt" "$OUT/meta_uri2.txt" "ipfs://bafybeiupdated" <<'PY2'
import base64, json, sys
src, dst, mirror = sys.argv[1:]
cid = open(src).read()
payload = json.loads(base64.b64decode(cid.split(",", 1)[1]))
payload["mirrors"] = [{"kind": mirror.split("://", 1)[0], "cid": mirror.split("://", 1)[1]}]
open(dst, "w").write("data:application/json;base64," + base64.b64encode(json.dumps(payload, separators=(",", ":")).encode()).decode())
PY2
  ANNA_PRIVATE_KEY="$ANVIL_KEY" "$ANNA" publish "$MAGNET_WS" \
    --registry "$REGISTRY" --rpc "$RPC" --metadata-cid "$(cat "$OUT/meta_uri2.txt")" --license cc-by --update \
    >"$OUT/update.log" 2>&1 || { echo "publish --update failed" >&2; tail -n 20 "$OUT/update.log" >&2; exit 1; }
  UPDATED=""
  for _ in $(seq 1 90); do
    UPDATED="$(curl -s "$GATEWAY/api/entries" | "$PYTHON" -c '
import base64, json, sys
h = sys.argv[1].lower()
for entry in json.load(sys.stdin)["entries"]:
    if entry["infohash"].lower().endswith(h):
        cid = entry["metadataCID"]
        payload = json.loads(base64.b64decode(cid.split(",", 1)[1])) if cid.startswith("data:") else {}
        print((payload.get("mirrors") or [{}])[0].get("cid", ""))
        break
' "$H")"
    [ "$UPDATED" = "bafybeiupdated" ] && break
    sleep 1
  done
  [ "$UPDATED" = "bafybeiupdated" ] || { echo "update not reflected: $UPDATED" >&2; exit 1; }
  echo "update reflected: $UPDATED"
  echo "BOOTSTRAP_OK"
else
  echo "checksum mismatch" >&2
  exit 1
fi
