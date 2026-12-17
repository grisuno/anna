#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BIN_DIR="${CLOUDFLARED_DIR:-$ROOT/.tools/bin}"
BIN="$BIN_DIR/cloudflared"

if [ -x "$BIN" ]; then
  echo "$BIN"
  exit 0
fi

os="$(uname -s | tr '[:upper:]' '[:lower:]')"
arch="$(uname -m)"
case "$arch" in
  x86_64 | amd64) arch="amd64" ;;
  aarch64 | arm64) arch="arm64" ;;
  *)
    echo "unsupported architecture: $arch" >&2
    exit 1
    ;;
esac
case "$os" in
  linux | darwin) ;;
  *)
    echo "unsupported OS: $os" >&2
    exit 1
    ;;
esac

url="https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-$os-$arch"
echo "downloading $url" >&2
mkdir -p "$BIN_DIR"
tmp="$(mktemp "$BIN_DIR/cloudflared.XXXXXX")"
trap 'rm -f "$tmp"' EXIT
curl -fsSL "$url" -o "$tmp"
chmod +x "$tmp"
"$tmp" --version >/dev/null
mv "$tmp" "$BIN"
trap - EXIT
echo "$BIN"
