#!/usr/bin/env bash
# Local staging deploy with Wrangler. Uses a separate synthetic Supabase test project, never production.
# Needs: wrangler login (once), a filled .env.staging.local (see staging.env.example), and a built-in Access gate.
# Order: guard config -> build -> verify Access gate -> deploy -> verify Access gate again.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
ENV_FILE="${STAGING_ENV_FILE:-$ROOT/.env.staging.local}"
WRANGLER="npx --yes wrangler@4.177.0"

fail() { echo "STOP: $*" >&2; exit 1; }

[ -f "$ENV_FILE" ] || fail "missing $ENV_FILE. Copy scripts/cloudflare/staging.env.example and fill it in."
set -a
# shellcheck disable=SC1090
. "$ENV_FILE"
set +a

: "${STAGING_URL:?set STAGING_URL in $ENV_FILE}"
: "${VITE_SUPABASE_URL:?set VITE_SUPABASE_URL (the test project) in $ENV_FILE}"
: "${VITE_SUPABASE_ANON_KEY:?set VITE_SUPABASE_ANON_KEY (the test project) in $ENV_FILE}"

# Guard 0: placeholders from the example file must be replaced before anything runs.
case "$STAGING_URL$VITE_SUPABASE_URL$VITE_SUPABASE_ANON_KEY" in
  *'<'*|*'>'*) fail "$ENV_FILE still contains placeholders. Fill in the real values." ;;
esac

# Guard 1: the test project must be a hosted https project, not a local stack.
case "$VITE_SUPABASE_URL" in
  https://*) ;;
  *) fail "VITE_SUPABASE_URL must be https and reachable from Cloudflare (not a local stack)." ;;
esac
case "$VITE_SUPABASE_URL" in
  *localhost*|*127.0.0.1*|*'[::1]'*) fail "VITE_SUPABASE_URL points at this machine." ;;
esac

# Guard 2: refuse if the URL is the production project. The production .env lives in the main checkout.
COMMON_DIR="$(git -C "$ROOT" rev-parse --path-format=absolute --git-common-dir)"
MAIN_ROOT="$(dirname "$COMMON_DIR")"
for prod_env in "$MAIN_ROOT/.env" "$MAIN_ROOT/.env.local"; do
  [ -f "$prod_env" ] || continue
  prod_url="$(sed -n 's/^VITE_SUPABASE_URL=//p' "$prod_env" | tr -d '"' | head -1)"
  if [ -n "$prod_url" ] && [ "$prod_url" = "$VITE_SUPABASE_URL" ]; then
    fail "VITE_SUPABASE_URL is the same as the production configuration. Use the separate test project."
  fi
done

# Guard 3: the Worker name in wrangler.jsonc must stay the staging name.
grep -q '"name": "teorem-staging"' "$ROOT/wrangler.jsonc" || fail "wrangler.jsonc name is not teorem-staging."

# Guard 4: Wrangler must be logged in to the user's own Cloudflare account.
(cd "$ROOT" && WRANGLER_HIDE_BANNER=true $WRANGLER whoami >/dev/null 2>&1) \
  || fail "Wrangler is not logged in. Run: npx --yes wrangler@4.177.0 login"

cd "$ROOT"

echo "== Build (staging, synthetic test project)"
SEO_FETCH_PUBLICATIONS="true" \
VITE_ACCOUNT_DELETION_ENABLED="${VITE_ACCOUNT_DELETION_ENABLED:-false}" \
VITE_COURSE_CONTENT_EDITABLE="false" \
npm run build

echo "== Access gate before upload"
bash "$ROOT/scripts/cloudflare/verify-access-gate.sh" "$STAGING_URL" || fail "Access gate check failed. Nothing was uploaded."

echo "== Deploy to Cloudflare Workers"
WRANGLER_HIDE_BANNER=true $WRANGLER deploy --config wrangler.jsonc

echo "== Access gate after deploy"
bash "$ROOT/scripts/cloudflare/verify-access-gate.sh" "$STAGING_URL" || fail "Access gate check failed AFTER deploy. Remove the deployment or fix Access now."

echo "Staging deployed behind Cloudflare Access: $STAGING_URL"
