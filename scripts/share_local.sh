#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$PATH:$HOME/.foundry/bin"
PRIVATE="${PRIVATE:-0}"
ONION="${ONION:-0}"
TARGET=""
OUT=""
for arg in "$@"; do
  case "$arg" in
    --private) PRIVATE=1 ;;
    --onion) ONION=1; PRIVATE=1 ;;
    *)
      if [ -z "$TARGET" ]; then TARGET="$arg"
      elif [ -z "$OUT" ]; then OUT="$arg"
      fi
      ;;
  esac
done
if [ -z "$TARGET" ]; then
  echo "usage: scripts/share_local.sh <file-or-folder> [output-dir] [--private] [--onion]" >&2
  exit 2
fi
OUT="${OUT:-$PWD/anna-share}"
mkdir -p "$OUT"

PORT="${PORT:-8787}"
GATEWAY_URL="http://127.0.0.1:$PORT"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
WRANGLER="${WRANGLER_BIN:-$ROOT/node_modules/.bin/wrangler}"
RPC="${RPC:-http://127.0.0.1:8545}"
ANVIL_KEY="${ANVIL_KEY:-0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80}"
CLOUDFLARED="${CLOUDFLARED_BIN:-$(command -v cloudflared || true)}"

if [ "$ONION" != "1" ] && [ -z "$CLOUDFLARED" ]; then
  echo "cloudflared not found; downloading the official binary..." >&2
  CLOUDFLARED="$("$ROOT/deploy/install_cloudflared.sh" | tail -n 1)"
fi

GATEWAY_PID=""
TUNNEL_PID=""
ANVIL_PID=""
SEED_PID=""
DAEMON_PID=""
DAEMON_TUNNEL_PID=""
WATCH_PID=""
ONION_PID=""
WEBSEED_PID=""
cleanup() {
  if [ -n "$TUNNEL_PID" ]; then kill "$TUNNEL_PID" 2>/dev/null || true; fi
  if [ -n "$WATCH_PID" ]; then kill "$WATCH_PID" 2>/dev/null || true; fi
  if [ -f "$OUT/daemon-tunnel.pid" ]; then kill "$(cat "$OUT/daemon-tunnel.pid")" 2>/dev/null || true; fi
  if [ -n "$DAEMON_TUNNEL_PID" ]; then kill "$DAEMON_TUNNEL_PID" 2>/dev/null || true; fi
  if [ -n "$GATEWAY_PID" ]; then kill "$GATEWAY_PID" 2>/dev/null || true; fi
  if [ -n "$ANVIL_PID" ]; then kill "$ANVIL_PID" 2>/dev/null || true; fi
  if [ -n "$SEED_PID" ]; then kill "$SEED_PID" 2>/dev/null || true; fi
  if [ -n "$DAEMON_PID" ]; then kill "$DAEMON_PID" 2>/dev/null || true; fi
  if [ -n "$WEBSEED_PID" ]; then kill "$WEBSEED_PID" 2>/dev/null || true; fi
  if [ -n "$ONION_PID" ]; then kill "$ONION_PID" 2>/dev/null || true; fi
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

if [ "$ONION" = "1" ]; then
  ONION_SOCKS="${ONION_SOCKS_PORT:-9070}"
  ONION_WEBSEED_PORT="${ONION_WEBSEED_PORT:-6882}"
  "$ROOT/scripts/onion_up.sh" "$OUT/onion" "$ONION_SOCKS" "webseed:$ONION_WEBSEED_PORT" "gateway:$PORT" >"$OUT/onion.log" 2>&1 &
  ONION_PID=$!
  WS_ONION=""
  GW_ONION=""
  for _ in $(seq 1 180); do
    WS_ONION="$(sed -n 's/^webseed=//p' "$OUT/onion.log" | head -1 || true)"
    GW_ONION="$(sed -n 's/^gateway=//p' "$OUT/onion.log" | head -1 || true)"
    if [ -n "$WS_ONION" ] && [ -n "$GW_ONION" ]; then break; fi
    if ! kill -0 "$ONION_PID" 2>/dev/null; then
      echo "tor exited while creating the onion services:" >&2
      tail -n 20 "$OUT/onion.log" >&2
      exit 1
    fi
    sleep 1
  done
  if [ -z "$WS_ONION" ] || [ -z "$GW_ONION" ]; then
    echo "could not create the onion services" >&2
    exit 1
  fi
  PUBLIC_URL="$GW_ONION"
  TRACKER=""
  echo "onion gateway: $GW_ONION"
  echo "onion webseed: $WS_ONION (socks 127.0.0.1:$ONION_SOCKS)"
else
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
fi

NAME="$(basename "$TARGET")"
SEED_DIR="$OUT/seed"
NODE="${NODE_BIN:-node}"
SEED_FLAGS=""
CAPABILITY_KEY=""
CAP_MAGNET=""
if [ "$PRIVATE" = "1" ]; then
  SEED_FLAGS="--private"
  ENC_JSON="$("$NODE" "$ROOT/scripts/encrypt_share.mjs" "$TARGET" --out "$OUT/enc")"
  TARGET="$("$PYTHON" -c 'import json,sys; print(json.loads(sys.argv[1])["staging"])' "$ENC_JSON")"
  CAPABILITY_KEY="$("$PYTHON" -c 'import json,sys; print(json.loads(sys.argv[1])["key"])' "$ENC_JSON")"
  NAME="$(basename "$TARGET")"
  echo "encrypted share: $TARGET (capability key in the magnet fragment)"
fi
"$NODE" "$ROOT/scripts/seed_node.mjs" "$TARGET" --tracker "$TRACKER" --out-dir "$SEED_DIR" $SEED_FLAGS \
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
INFOHASH="$("$PYTHON" -c 'import json,sys; print(json.load(open(sys.argv[1]))["infoHash"])' "$SEED_DIR/$NAME.seed.json")"

write_metadata() {
  META_URI="$("$PYTHON" - "$SEED_DIR/$NAME.metadata.json" "$NAME" "$MAGNET" "$TORRENT_OUT" <<'PY2'
import base64
import json
import os
import sys

path, name, magnet, torrent = sys.argv[1:]
with open(torrent, "rb") as handle:
    torrent_data = base64.b64encode(handle.read()).decode()
metadata = {"name": name, "magnet": magnet, "torrentData": torrent_data}
mirrors = [item.strip() for item in os.environ.get("ANNA_MIRRORS", "").split(",") if item.strip()]
if mirrors:
    metadata["mirrors"] = [{"kind": item.split("://", 1)[0], "cid": item.split("://", 1)[1]} for item in mirrors]
with open(path, "w") as handle:
    json.dump(metadata, handle, indent=2)
    handle.write("\n")
raw = json.dumps(metadata, separators=(",", ":")).encode()
print("data:application/json;base64," + base64.b64encode(raw).decode())
PY2
)"
}

publish_entry() {
  if [ "${PUBLISH:-1}" != "1" ] || [ -z "${REGISTRY_ADDRESS:-}" ]; then return 0; fi
  if "$ANNA" publish "$MAGNET" \
    --registry "$REGISTRY_ADDRESS" --rpc "$RPC" \
    --metadata-cid "$META_URI" --license cc-by "$@" >/dev/null 2>"$OUT/publish.log"; then
    echo "published to the local index"
  else
    echo "warning: could not publish to the local index (see $OUT/publish.log)" >&2
  fi
}

write_share_json() {
  "$PYTHON" - "$OUT/share.json" "$PUBLIC_URL" "$TRACKER" "${CAP_MAGNET:-$MAGNET}" "$TORRENT_OUT" <<'PY'
import json
import sys

path, url, tracker, magnet, torrent = sys.argv[1:]
with open(path, "w") as handle:
    json.dump({"gateway": url, "tracker": tracker, "magnet": magnet, "torrent": torrent}, handle, indent=2)
    handle.write("\n")
PY
}

export ANNA_PRIVATE_KEY="${ANNA_PRIVATE_KEY:-$ANVIL_KEY}"

write_private_artifacts() {
  WS_MAGNET="$WEBSEED$("$PYTHON" - "$SEED_DIR/$NAME.torrent" <<'PY2'
import sys
from urllib.parse import quote
from anna_cli.bencode import decode
info = decode(open(sys.argv[1], "rb").read())[b"info"]
if b"length" in info:
    print(quote(info[b"name"].decode()))
PY2
)"
  MAGNET="$("$PYTHON" - "$BASE_MAGNET" "$WS_MAGNET" <<'PY2'
import sys
from urllib.parse import quote
magnet, webseed = sys.argv[1:]
print(magnet + "&ws=" + quote(webseed, safe=""))
PY2
)"
  "$PYTHON" - "$SEED_DIR/$NAME.torrent" "$TORRENT_OUT" "$WEBSEED" <<'PY2'
import sys
from anna_cli.bencode import decode, encode
source, target, webseed = sys.argv[1:]
with open(source, "rb") as handle:
    metainfo = decode(handle.read())
metainfo.pop(b"announce", None)
metainfo.pop(b"announce-list", None)
metainfo[b"url-list"] = [webseed.encode()]
with open(target, "wb") as handle:
    handle.write(encode(metainfo))
PY2
  if [ -n "$CAPABILITY_KEY" ]; then CAP_MAGNET="$MAGNET#k=$CAPABILITY_KEY"; else CAP_MAGNET="$MAGNET"; fi
  printf '%s\n' "$CAP_MAGNET" >"$SEED_DIR/$NAME.private.magnet"
  write_metadata
}

if [ "$PRIVATE" = "1" ]; then
  if [ "$ONION" = "1" ]; then
    BASE_MAGNET="$MAGNET"
    TORRENT_OUT="$SEED_DIR/$NAME.private.torrent"
    WEBSEED="$WS_ONION/webseed/$INFOHASH/"
    "$NODE" "$ROOT/scripts/webseed_onion.mjs" "$TARGET" "$INFOHASH" "$ONION_WEBSEED_PORT" >"$OUT/webseed-onion.log" 2>&1 &
    WEBSEED_PID=$!
    for _ in $(seq 1 30); do
      if grep -q "webseed onion backend" "$OUT/webseed-onion.log" 2>/dev/null; then break; fi
      sleep 0.5
    done
    write_private_artifacts
    publish_entry
  else
  DAEMON_PORT="${DAEMON_PORT:-6880}"
  DAEMON_TOKEN="${ANNA_DAEMON_TOKEN:-$("$PYTHON" -c 'import secrets; print(secrets.token_hex(16))')}"
  PORT="$DAEMON_PORT" ANNA_DAEMON_TOKEN="$DAEMON_TOKEN" "$NODE" "$ROOT/scripts/anna_daemon.mjs" \
    >"$OUT/daemon.log" 2>&1 &
  DAEMON_PID=$!
  DAEMON_LOCAL="http://127.0.0.1:$DAEMON_PORT"
  for _ in $(seq 1 60); do
    if curl -fsS -H "Authorization: Bearer $DAEMON_TOKEN" "$DAEMON_LOCAL/api/torrents" >/dev/null 2>&1; then break; fi
    sleep 0.25
  done
  curl -fsS -X POST -H "Authorization: Bearer $DAEMON_TOKEN" --data "$MAGNET" "$DAEMON_LOCAL/api/add" >/dev/null
  echo "waiting for the daemon to fetch the torrent..."
  for _ in $(seq 1 600); do
    if "$PYTHON" - "$DAEMON_LOCAL" "$INFOHASH" "$DAEMON_TOKEN" <<'PY2'
import json, sys, urllib.request
local, infohash, token = sys.argv[1:]
request = urllib.request.Request(local + "/api/torrents", headers={"Authorization": "Bearer " + token})
data = json.load(urllib.request.urlopen(request))
done = any(t["done"] and t["infoHash"] == infohash for t in data["torrents"])
sys.exit(0 if done else 1)
PY2
    then break; fi
    sleep 1
  done
  BASE_MAGNET="$MAGNET"
  TORRENT_OUT="$SEED_DIR/$NAME.private.torrent"

  start_daemon_tunnel() {
    "$CLOUDFLARED" tunnel --no-autoupdate --url "$DAEMON_LOCAL" >"$OUT/daemon-cloudflared.log" 2>&1 &
    DAEMON_TUNNEL_PID=$!
    echo "$DAEMON_TUNNEL_PID" >"$OUT/daemon-tunnel.pid"
    DAEMON_URL=""
    for _ in $(seq 1 120); do
      DAEMON_URL="$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' "$OUT/daemon-cloudflared.log" | head -1 || true)"
      if [ -n "$DAEMON_URL" ]; then break; fi
      if ! kill -0 "$DAEMON_TUNNEL_PID" 2>/dev/null; then return 1; fi
      sleep 0.5
    done
    if [ -z "$DAEMON_URL" ]; then return 1; fi
    for _ in $(seq 1 60); do
      if curl -fsS -H "Authorization: Bearer $DAEMON_TOKEN" "$DAEMON_URL/api/torrents" >/dev/null 2>&1; then
        WEBSEED="$DAEMON_URL/webseed/$INFOHASH/"
        write_private_artifacts
        return 0
      fi
      sleep 1
    done
    kill "$DAEMON_TUNNEL_PID" 2>/dev/null || true
    return 1
  }

  if ! start_daemon_tunnel; then
    echo "could not get a public URL for the daemon" >&2
    exit 1
  fi
  publish_entry

  watch_daemon_tunnel() {
    while true; do
      sleep 5
      if ! kill -0 "$DAEMON_TUNNEL_PID" 2>/dev/null; then
        echo "daemon tunnel is down, rotating the webseed domain..." >&2
        if start_daemon_tunnel; then
          publish_entry --update
          write_share_json
          echo "webseed rotated to $WEBSEED" >&2
        else
          echo "could not rotate the webseed tunnel" >&2
          sleep 10
        fi
      fi
    done
  }
  watch_daemon_tunnel &
  WATCH_PID=$!
  fi
fi

if [ "$PRIVATE" != "1" ]; then
  write_metadata
  publish_entry
fi
write_share_json

cat <<EOF

Public gateway: $PUBLIC_URL
Tracker:        $TRACKER
Magnet:         ${CAP_MAGNET:-$MAGNET}
Torrent:        $TORRENT_OUT
Share file:     $OUT/share.json

Index UI: $PUBLIC_URL

This script keeps the gateway, the tunnel and a WebTorrent seeder alive.
Browser peers connect over WebRTC through the tracker; desktop clients can use
DHT/LSD or the .torrent directly. Ctrl+C stops everything.
EOF

if [ "$ONION" = "1" ]; then wait "$ONION_PID"; else wait "$TUNNEL_PID"; fi
