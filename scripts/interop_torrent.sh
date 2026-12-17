#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANNA="${ANNA_BIN:-$ROOT/.venv/bin/anna}"
PYTHON="${PYTHON_BIN:-$ROOT/.venv/bin/python}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

mkdir -p "$WORK/bundle/sub"
printf 'hello torrent interop\n' >"$WORK/bundle/a.txt"
"$PYTHON" - "$WORK/bundle/sub/b.bin" <<'PY'
import os
import sys

with open(sys.argv[1], "wb") as handle:
    handle.write(os.urandom(5000))
PY

PY_JSON="$("$ANNA" torrent create "$WORK/bundle" --piece-length 1024 --json)"
NODE_JSON="$(node "$ROOT/scripts/torrent_compare.mjs" "$WORK/bundle" 1024)"

"$PYTHON" - "$PY_JSON" "$NODE_JSON" <<'PY'
import json
import sys

py = json.loads(sys.argv[1])
node = json.loads(sys.argv[2])
assert py["info_hash"] == "0x" + node["infoHash"], (py["info_hash"], node["infoHash"])
assert py["piece_length"] == node["pieceLength"], (py["piece_length"], node["pieceLength"])
name = py["name"]


def normalize(path: str) -> str:
    parts = path.split("/")
    return "/".join(parts[1:]) if parts and parts[0] == name else path


py_files = sorted((f["path"], f["length"]) for f in py["files"])
node_files = sorted((normalize(f["path"]), f["length"]) for f in node["files"])
assert py_files == node_files, (py_files, node_files)
assert py["total_length"] == node["length"], (py["total_length"], node["length"])
print("torrent interop OK:", py["info_hash"])
PY
