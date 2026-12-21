#!/usr/bin/env bash
# Rebuilds the LOCAL Supabase database for the security access matrix.
# 1. Resets the local stack's database (never run against production).
# 2. Applies the production-shape fixture (policies, grants, tables).
# 3. Applies the admin-function migrations from the repository, in order.
# 4. Verifies the policy fingerprint against production's value (full run only).
#
# Status: this rebuild is NOT yet from empty. The base schema (tables such as topics and notes) is created by
# history that is not in database/migrations, and the production-shape fixture is a synthetic snapshot that
# lacks some columns used by later migrations (for example notes.content). See database/README.md.
# Usage: setup_local.sh [MIGRATION_NAME]
#   With a migration name, applies only the migrations before it. Used by rollback-check.sh.
set -euo pipefail
cd "$(dirname "$0")/../.."
PSQL="${PSQL:-/opt/homebrew/bin/psql}"
URL="${SECURITY_TEST_DB_URL:-postgresql://postgres:postgres@127.0.0.1:54322/postgres}"
# Production policy fingerprint, read read-only on 2026-12-21 after 20261231 was applied. It matches this
# local stack exactly. 20261229 and 20261230 do not change public policies, so the value is the same after them.
# Before 20261231: 153|aa4bb69f468315fae60a7eea713f2fa4. Before 20261229: 147|dcffb21bd8e5cf5d6677dc6700d9110c.
# Grants (tests/security/state-fingerprint.sql) differ from production by the local Supabase setup and by a few
# table grants; production also keeps the legacy policy "Admins can delete pdf files" (see database/README.md).
EXPECTED_FP="153|4e2dfa72ed4086b3763a12ee942c2566"
STOP_BEFORE="${1:-}"
# `db reset` acts on the project named by SUPABASE_PROJECT_ID, or on the default project.
# Refuse to run unless that is set to an isolated test project, so the default stack is never reset.
: "${SUPABASE_PROJECT_ID:?set SUPABASE_PROJECT_ID to an isolated local test project (not the default studienotater)}"
[ "$SUPABASE_PROJECT_ID" != "studienotater" ] || { echo "refusing: SUPABASE_PROJECT_ID must not be studienotater"; exit 1; }
MIGRATIONS=(
  20261013_note_folder_order 20261013_note_folder_admin 20261013_note_order
  20261012_complete_subject_structure 20261020_concept_review_actions 20261101_account_deletion
  20261110_note_subfolders 20261117_exam_task_notes 20261217_revoke_anon_function_execute
  20261217_drop_legacy_storage_policies 20261217_revoke_table_grants 20261217_revoke_anon_personal_reads
  20261217_guard_identity_linking 20261217_note_subtopics_drop_public_policies
  20261218_account_deletion_guard_snapshot 20261219_revoke_anon_account_functions
  20261220_course_content_publisher 20261221_restrict_course_content_writes
  20261222_restrict_topic_introduction_writes 20261223_topic_introduction_publisher
  20261224_exam_attempts 20261225_exam_bank_answer_protection 20261226_exam_bank_notes_after_answer
  20261227_exam_attempt_account_deletion 20261228_exam_attempt_validation
  20261229_study_object_read_access 20261230_revoke_exam_guard_trigger_execute
  20261231_study_content_read_access
)
if [ -n "$STOP_BEFORE" ]; then
  printf '%s\n' "${MIGRATIONS[@]}" | grep -qx "$STOP_BEFORE" || { echo "unknown migration: $STOP_BEFORE"; exit 1; }
fi

supabase db reset --local >/dev/null
"$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f tests/security/production-shape.sql >/dev/null
for m in "${MIGRATIONS[@]}"; do
  [ "$m" = "$STOP_BEFORE" ] && break
  f="database/migrations/${m}.sql"
  "$PSQL" "$URL" -X -q -v ON_ERROR_STOP=1 -f "$f" >/dev/null || { echo "migration failed: $f"; exit 1; }
done
if [ -n "$STOP_BEFORE" ]; then
  echo "setup ok (state before $STOP_BEFORE)"
  exit 0
fi
FP=$("$PSQL" "$URL" -X -tA -f tests/security/fingerprint.sql)
echo "local fingerprint: $FP"
[ "$FP" = "$EXPECTED_FP" ] || { echo "fingerprint mismatch (expected $EXPECTED_FP)"; exit 1; }
echo "setup ok"
