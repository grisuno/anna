#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BIN_DIR="${KUBO_DIR:-$ROOT/.tools/bin}"; BIN="$BIN_DIR/ipfs"
VERSION="${KUBO_VERSION:-v0.32.1}"
if [ -x "$BIN" ]; then echo "$BIN"; exit 0; fi
os="$(uname -s | tr '[:upper:]' '[:lower:]')"; arch="$(uname -m)"
case "$arch" in x86_64|amd64) arch=amd64;; aarch64|arm64) arch=arm64;; *) echo "unsupported arch: $arch" >&2; exit 1;; esac
case "$os" in linux|darwin) ;; *) echo "unsupported OS: $os" >&2; exit 1;; esac
name="kubo_${VERSION}_${os}-${arch}"; url="https://dist.ipfs.tech/go-ipfs/${VERSION}/${name}.tar.gz"
echo "downloading $url" >&2; mkdir -p "$BIN_DIR"
tmp="$(mktemp -d "$BIN_DIR/kubo.XXXXXX")"; trap 'rm -rf "$tmp"' EXIT
curl -fsSL "$url" -o "$tmp/kubo.tar.gz"; curl -fsSL "$url.sha512" -o "$tmp/kubo.sha512"
expected="$(awk '{print $1}' "$tmp/kubo.sha512")"
if command -v sha512sum >/dev/null 2>&1; then actual="$(sha512sum "$tmp/kubo.tar.gz" | awk '{print $1}')"; else actual="$(shasum -a 512 "$tmp/kubo.tar.gz" | awk '{print $1}')"; fi
[ "$expected" = "$actual" ] || { echo "kubo sha512 mismatch" >&2; exit 1; }
tar -xzf "$tmp/kubo.tar.gz" -C "$tmp"; "$tmp/kubo/ipfs" --version >/dev/null
mv "$tmp/kubo/ipfs" "$BIN"; trap - EXIT; rm -rf "$tmp"; echo "$BIN"
