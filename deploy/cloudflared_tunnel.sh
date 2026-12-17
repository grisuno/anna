#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-8787}"

if ! command -v cloudflared >/dev/null 2>&1; then
  echo "cloudflared not found: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/" >&2
  exit 1
fi

if ! curl -fsS "http://127.0.0.1:$PORT/api/health" >/dev/null 2>&1; then
  echo "gateway is not running on http://127.0.0.1:$PORT (start it with: cd gateway && npx wrangler dev)" >&2
  exit 1
fi

exec cloudflared tunnel --url "http://127.0.0.1:$PORT"
