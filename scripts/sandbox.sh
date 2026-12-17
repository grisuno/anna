#!/usr/bin/env bash
set -euo pipefail

if ! command -v bwrap >/dev/null 2>&1; then
  echo "bwrap (bubblewrap) not found; refusing to run unsandboxed" >&2
  exit 1
fi

if [ "$#" -eq 0 ]; then
  echo "usage: OUT=/writable/dir scripts/sandbox.sh command [args...]" >&2
  exit 2
fi

OUT="${OUT:-$PWD/.sandbox-out}"
mkdir -p "$OUT"

ARGS=(
  --ro-bind / /
  --dev /dev
  --proc /proc
  --tmpfs /tmp
  --bind "$OUT" "$OUT"
  --unshare-pid
  --unshare-ipc
  --unshare-uts
  --unshare-cgroup-try
  --die-with-parent
  --new-session
)

if [ "${SANDBOX_NET:-0}" != "1" ]; then
  ARGS+=(--unshare-net)
fi

exec bwrap "${ARGS[@]}" "$@"
