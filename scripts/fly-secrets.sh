#!/usr/bin/env bash
# Uploads the deployed app's secrets to Fly without printing them or putting them on the command line.
#   - ANTHROPIC_API_KEY is read from .env
#   - you type the app password (twice); only its scrypt hash is uploaded
#   - SESSION_SECRET is freshly generated
# Run from anywhere:  bash scripts/fly-secrets.sh
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.fly/bin:$HOME/.local/node/bin:$PATH"

command -v flyctl >/dev/null || { echo "flyctl is not installed (expected in ~/.fly/bin)."; exit 1; }
[ -f fly.toml ] || { echo "fly.toml not found."; exit 1; }

key="$(grep -E '^ANTHROPIC_API_KEY=' .env 2>/dev/null | tail -1 | cut -d= -f2- | sed -e 's/^["'\'']//' -e 's/["'\'']$//')"
[ -n "$key" ] || { echo "ANTHROPIC_API_KEY is missing from .env."; exit 1; }

while true; do
  read -r -s -p "Choose a password for the online app (10+ characters): " pw1; echo
  read -r -s -p "Type it again: " pw2; echo
  if [ "$pw1" != "$pw2" ]; then echo "They don't match. Try again."; continue; fi
  if [ "${#pw1}" -lt 10 ]; then echo "Too short. Use at least 10 characters."; continue; fi
  break
done

hash="$(PW="$pw1" node -e 'import("./server/src/auth.ts").then(({ hashPassword }) => process.stdout.write(hashPassword(process.env.PW)))')"
unset pw1 pw2
secret="$(openssl rand -hex 32)"

printf 'ANTHROPIC_API_KEY=%s\nAPP_PASSWORD_HASH=%s\nSESSION_SECRET=%s\n' "$key" "$hash" "$secret" | flyctl secrets import --stage
unset key hash secret
echo
echo "Done. Secrets are stored on Fly (names only):"
flyctl secrets list
