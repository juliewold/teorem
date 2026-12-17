-- Asserts that anon has no SELECT privilege on tables that hold personal user data, and that
-- authenticated keeps the SELECT privilege that RLS needs for each user's own rows.
-- Run against the isolated local stack after tests/security/setup_local.sh, for example:
--   psql <local url> -X -v ON_ERROR_STOP=1 -f tests/security/personal-table-reads.sql
-- Shared catalog tables (topics, notes, subjects and similar) keep anon SELECT on purpose.
DO $$
DECLARE
  personal text[] := ARRAY[
    'profiles', 'progress', 'favorites', 'semester_subjects', 'book_progress', 'book_task_progress',
    'exam_task_progress', 'flashcard_progress', 'exam_bank_progress', 'practice_sessions',
    'practice_active_sessions'];
  t text;
  violations text := '';
BEGIN
  FOREACH t IN ARRAY personal LOOP
    IF to_regclass('public.' || quote_ident(t)) IS NULL THEN
      violations := violations || ' missing:' || t;
    ELSE
      IF has_table_privilege('anon', 'public.' || quote_ident(t), 'SELECT') THEN
        violations := violations || ' anon-select:' || t;
      END IF;
      IF NOT has_table_privilege('authenticated', 'public.' || quote_ident(t), 'SELECT') THEN
        violations := violations || ' authenticated-select-missing:' || t;
      END IF;
    END IF;
  END LOOP;

  IF violations <> '' THEN
    RAISE EXCEPTION 'personal table reads do not match the target state:%', violations;
  END IF;
  RAISE NOTICE 'personal table reads: ok';
END $$;
