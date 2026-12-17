-- Removes anonymous SELECT from tables that hold personal user data.
--
-- Why: Supabase grants anon every table privilege on public tables by default. RLS already
-- returns no rows to anon on these tables, because the only anon-facing read policies are on
-- shared catalog tables. This is defence in depth: a future policy mistake must not expose a
-- user's progress, favorites or profile to logged-out visitors. Every client query for these
-- tables in src/ runs after sign-in.
--
-- Not changed: authenticated privileges (owner RLS policies still decide rows), and anon SELECT
-- on shared catalog tables (topics, subtopics, notes, subject publications and similar), which
-- logged-out pages read on purpose. calendar_events stays readable: it is a shared subject calendar.
--
-- Snapshot: the tables where anon held SELECT before this change are stored in
-- security_backup.anon_personal_select_snapshot_20261217. Rollback restores exactly those.
-- Rollback: database/rollbacks/20261217_revoke_anon_personal_reads_rollback.sql
BEGIN;

-- Pre-check: every personal table must exist, and the snapshot must not exist yet.
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'profiles', 'progress', 'favorites', 'semester_subjects', 'book_progress', 'book_task_progress',
    'exam_task_progress', 'flashcard_progress', 'exam_bank_progress', 'practice_sessions',
    'practice_active_sessions'] LOOP
    IF to_regclass('public.' || quote_ident(t)) IS NULL THEN
      RAISE EXCEPTION 'Pre-check failed: public.% does not exist', t;
    END IF;
  END LOOP;
  IF to_regclass('security_backup.anon_personal_select_snapshot_20261217') IS NOT NULL THEN
    RAISE EXCEPTION 'Pre-check failed: security_backup.anon_personal_select_snapshot_20261217 already exists';
  END IF;
END $$;

CREATE SCHEMA IF NOT EXISTS security_backup;
REVOKE ALL ON SCHEMA security_backup FROM PUBLIC, anon, authenticated;

CREATE TABLE security_backup.anon_personal_select_snapshot_20261217 (
  table_name text PRIMARY KEY
);
REVOKE ALL ON security_backup.anon_personal_select_snapshot_20261217 FROM PUBLIC, anon, authenticated;

INSERT INTO security_backup.anon_personal_select_snapshot_20261217 (table_name)
SELECT t.name
FROM unnest(ARRAY[
  'profiles', 'progress', 'favorites', 'semester_subjects', 'book_progress', 'book_task_progress',
  'exam_task_progress', 'flashcard_progress', 'exam_bank_progress', 'practice_sessions',
  'practice_active_sessions']) AS t(name)
WHERE has_table_privilege('anon', 'public.' || quote_ident(t.name), 'SELECT');

DO $$
DECLARE
  r record;
BEGIN
  FOR r IN SELECT table_name FROM security_backup.anon_personal_select_snapshot_20261217 LOOP
    EXECUTE format('REVOKE SELECT ON public.%I FROM anon', r.table_name);
  END LOOP;
END $$;

-- Post-check: anon has no SELECT on any personal table; authenticated keeps its SELECT.
DO $$
DECLARE
  t text;
  bad text := '';
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'profiles', 'progress', 'favorites', 'semester_subjects', 'book_progress', 'book_task_progress',
    'exam_task_progress', 'flashcard_progress', 'exam_bank_progress', 'practice_sessions',
    'practice_active_sessions'] LOOP
    IF has_table_privilege('anon', 'public.' || quote_ident(t), 'SELECT') THEN
      bad := bad || ' anon-select:' || t;
    END IF;
    IF NOT has_table_privilege('authenticated', 'public.' || quote_ident(t), 'SELECT') THEN
      bad := bad || ' authenticated-select-missing:' || t;
    END IF;
  END LOOP;
  IF bad <> '' THEN
    RAISE EXCEPTION 'Post-check failed:%', bad;
  END IF;
END $$;

COMMIT;
