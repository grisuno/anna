#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
DIR="$(mktemp -d)"
export ANNA_INTEROP_DIR="$DIR"

"$ANNA" keys generate --out "$DIR/python-identity.json" >/dev/null
printf 'interop from python' >"$DIR/plain.txt"
"$ANNA" encrypt \
  --recipient "$DIR/python-identity.json" \
  --in "$DIR/plain.txt" \
  --out "$DIR/python-envelope.json" >/dev/null

npm run test -w web -- test/interop.test.ts >/dev/null

"$ANNA" decrypt \
  --identity "$DIR/python-identity.json" \
  --in "$DIR/typescript-envelope.json" \
  --out "$DIR/plain.out" >/dev/null

test "$(cat "$DIR/plain.out")" = "interop from typescript"
echo "crypto interop OK (python -> typescript -> python)"
