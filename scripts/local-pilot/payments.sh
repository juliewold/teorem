#!/usr/bin/env bash
# Serves the payment Edge Functions of the local pilot in Stripe test mode.
# Secrets live only in ~/.teorem-pilot/payments.env (chmod 600, outside the repository). This script never prints them.
# Usage: scripts/local-pilot/payments.sh          (serves the functions until stopped)
#        scripts/local-pilot/payments.sh --check  (only checks that the settings are present and in test mode)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PILOT="${TEOREM_PILOT_DIR:-$HOME/.teorem-pilot}"
ENV_FILE="$PILOT/payments.env"

if [ ! -f "$ENV_FILE" ]; then
  umask 077
  mkdir -p "$PILOT"
  cat > "$ENV_FILE" <<'TEMPLATE'
PAYMENTS_ENABLED=true
PAYMENTS_ALLOW_LOCAL=true
CHECKOUT_SITE_URL=http://localhost:4173
# Test-mode secret key from the Stripe dashboard (starts with sk_test_). Paste it here yourself.
STRIPE_SECRET_KEY=sk_test_REPLACE_ME
# Webhook signing secret from `stripe listen --print-secret` (starts with whsec_).
STRIPE_WEBHOOK_SECRET=whsec_REPLACE_ME
TEMPLATE
  chmod 600 "$ENV_FILE"
  echo "Created $ENV_FILE with placeholders. Fill in the two secrets, then run this script again."
  exit 1
fi

if grep -q "REPLACE_ME" "$ENV_FILE"; then
  echo "$ENV_FILE still has placeholders. Fill in the two secrets first." >&2
  exit 1
fi
# Only the prefixes are checked. Test mode is required in this phase.
grep -q '^STRIPE_SECRET_KEY=sk_test_' "$ENV_FILE" || { echo "STRIPE_SECRET_KEY must be a test-mode key (sk_test_)." >&2; exit 1; }
grep -q '^STRIPE_WEBHOOK_SECRET=whsec_' "$ENV_FILE" || { echo "STRIPE_WEBHOOK_SECRET must start with whsec_." >&2; exit 1; }
if grep -q '^STRIPE_SECRET_KEY=sk_live_' "$ENV_FILE"; then echo "A live key was found. Refusing." >&2; exit 1; fi

if [ "${1:-}" = "--check" ]; then
  echo "Settings are present and in test mode: $ENV_FILE"
  exit 0
fi

# Replace the function folder in the pilot with the repository's, then serve. The local runtime supplies the Supabase keys.
rm -rf "$PILOT/supabase/functions"
cp -R "$ROOT/supabase/functions" "$PILOT/supabase/functions"
exec supabase functions serve --workdir "$PILOT" --env-file "$ENV_FILE"
