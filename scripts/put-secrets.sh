#!/usr/bin/env bash
# Paste the three form-backend secrets into the sonla-site Worker, one prompt each.
# Nothing is echoed or stored locally; wrangler uploads each value straight to Cloudflare.
set -e
cd "$(dirname "$0")/.."
for name in RESEND_API_KEY TURNSTILE_SECRET_KEY NOTION_TOKEN; do
  echo
  echo "→ $name : paste the value, then press Enter"
  npx wrangler secret put "$name"
done
echo
echo "=== secrets now on the Worker ==="
npx wrangler secret list
