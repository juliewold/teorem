#!/usr/bin/env bash
# Verifies each security migration and its rollback on the LOCAL Supabase stack.
# For each change: builds the state just before it, records the state fingerprint, applies the
# migration, runs that change's test (must pass), applies the rollback and requires the state
# fingerprint to be identical to the one recorded before the migration.
# Never run against production.
set -euo pipefail
cd "$(dirname "$0")/../.."
PSQL="${PSQL:-/opt/homebrew/bin/psql}"
URL="${SECURITY_TEST_DB_URL:-postgresql://postgres:postgres@127.0.0.1:54322/postgres}"
CHANGES=(
  "20261217_revoke_anon_function_execute function-execute-grants.sql"
  "20261217_drop_legacy_storage_policies storage-legacy-policies.sql"
  "20261217_revoke_table_grants table-grants.sql"
  "20261217_revoke_anon_personal_reads personal-table-reads.sql"
)
for entry in "${CHANGES[@]}"; do
  name="${entry%% *}"
  test_file="${entry##* }"
  tests/security/setup_local.sh "$name" >/dev/null
  before=$("$PSQL" "$URL" -X -tA -f tests/security/state-fingerprint.sql)
  "$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f "database/migrations/${name}.sql" >/dev/null
  "$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f "tests/security/${test_file}" >/dev/null
  "$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f "database/rollbacks/${name}_rollback.sql" >/dev/null
  after=$("$PSQL" "$URL" -X -tA -f tests/security/state-fingerprint.sql)
  if [ "$before" != "$after" ]; then
    echo "ROLLBACK MISMATCH: $name"
    echo "before: $before"
    echo "after:  $after"
    exit 1
  fi
  echo "ok: $name migration passes its test and its rollback restores the prior state"
done
