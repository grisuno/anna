#!/usr/bin/env bash
# Dedicated tor instance exposing local ports as onion services.
# usage: onion_up.sh <workdir> <socksPort> <name:localPort> [<name:localPort>...]
set -euo pipefail
command -v tor >/dev/null || { echo "tor not installed" >&2; exit 1; }
WORK="$1"; SOCKS="$2"; shift 2
mkdir -p "$WORK/tor-data"
TORRC="$WORK/torrc"
{
  echo "SocksPort 127.0.0.1:$SOCKS"
  echo "DataDirectory $WORK/tor-data"
  echo "Log notice file $WORK/tor.log"
  for spec in "$@"; do
    name="${spec%%:*}"; lport="${spec##*:}"; hs="$WORK/hs-$name"
    mkdir -p "$hs"; chmod 700 "$hs"
    echo "HiddenServiceDir $hs"
    echo "HiddenServicePort 80 127.0.0.1:$lport"
  done
} > "$TORRC"
tor -f "$TORRC" >"$WORK/tor.stdout" 2>&1 &
TOR_PID=$!
trap 'kill $TOR_PID 2>/dev/null || true' EXIT INT TERM
for spec in "$@"; do
  name="${spec%%:*}"; hs="$WORK/hs-$name"
  for _ in $(seq 1 180); do [ -f "$hs/hostname" ] && break; sleep 1; done
  [ -f "$hs/hostname" ] || { echo "no hostname for $name (see $WORK/tor.log)" >&2; exit 1; }
  echo "$name=http://$(cat "$hs/hostname")"
done
echo "SOCKS=127.0.0.1:$SOCKS TOR_PID=$TOR_PID"
wait $TOR_PID
