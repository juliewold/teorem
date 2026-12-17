#!/usr/bin/env bash
# Rebuilds the LOCAL Supabase database for the security access matrix.
# 1. Resets the local stack's database (never run against production).
# 2. Applies the production-shape fixture (policies, grants, tables).
# 3. Applies the admin-function migrations from the repository, in order.
# 4. Verifies the policy fingerprint against production's value.
set -euo pipefail
cd "$(dirname "$0")/../.."
PSQL="${PSQL:-/opt/homebrew/bin/psql}"
URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"
EXPECTED_FP="147|dcffb21bd8e5cf5d6677dc6700d9110c"

supabase db reset --local >/dev/null
"$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f tests/security/production-shape.sql >/dev/null
for m in 20261013_note_folder_order 20261013_note_folder_admin 20261013_note_order \
         20261012_complete_subject_structure 20261020_concept_review_actions \
         20261110_note_subfolders 20261117_exam_task_notes 20261217_revoke_anon_function_execute; do
  f=$(ls database/migrations/${m}.sql)
  "$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f "$f" >/dev/null || { echo "migration failed: $f"; exit 1; }
done
FP=$("$PSQL" "$URL" -X -tA -f tests/security/fingerprint.sql)
echo "local fingerprint: $FP"
[ "$FP" = "$EXPECTED_FP" ] || { echo "fingerprint mismatch (expected $EXPECTED_FP)"; exit 1; }
echo "setup ok"
