#!/usr/bin/env bash
# Starts the local pilot: an isolated Supabase stack with synthetic accounts and TDT4109 published locally.
# Nothing here reaches a hosted project. Needs Docker and the Supabase CLI. Pass --reset to rebuild the database.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PILOT="${TEOREM_PILOT_DIR:-$HOME/.teorem-pilot}"

mkdir -p "$PILOT/supabase/migrations"
rm -f "$PILOT"/supabase/migrations/*.sql
cp "$ROOT"/supabase/migrations/*.sql "$PILOT/supabase/migrations/"
cp "$ROOT/scripts/local-pilot/config.toml" "$PILOT/supabase/config.toml"
cp "$ROOT/supabase/pilot/seed.sql" "$PILOT/supabase/seed.sql"
rm -rf "$PILOT/supabase/functions"
cp -R "$ROOT/supabase/functions" "$PILOT/supabase/functions"

if [ "${1:-}" = "--reset" ]; then
  supabase stop --no-backup --workdir "$PILOT" >/dev/null 2>&1 || true
  rm -f "$PILOT/accounts.txt"
fi
supabase start --workdir "$PILOT"

STATUS="$(supabase status -o env --workdir "$PILOT")"
value() { printf '%s\n' "$STATUS" | sed -n "s/^$1=\"\{0,1\}\(.*[^\"]\)\"\{0,1\}$/\1/p" | head -1; }
API_URL="$(value API_URL)"
ANON_KEY="$(value ANON_KEY)"
SERVICE_KEY="$(value SERVICE_ROLE_KEY)"
DB_URL="$(value DB_URL)"

umask 077
printf 'SUPABASE_URL=%s\nSERVICE_KEY=%s\nDB_URL=%s\n' "$API_URL" "$SERVICE_KEY" "$DB_URL" > "$PILOT/service.env"

# The app reads its Supabase settings from .env.local, which is ignored by git and overrides the hosted settings in .env.
printf 'VITE_SUPABASE_URL=%s\nVITE_SUPABASE_ANON_KEY=%s\n' "$API_URL" "$ANON_KEY" > "$ROOT/.env.local"
chmod 600 "$ROOT/.env.local"

node "$ROOT/scripts/local-pilot/accounts.mjs"
echo "Pilot is running at $API_URL. Build and publish protected modules with: npm run pilot:build"
