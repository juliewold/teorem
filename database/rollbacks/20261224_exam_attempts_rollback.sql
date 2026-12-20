-- Rolls back 20261224_exam_attempts.sql. Deletes exam attempt data (personal data) and
-- restores the account deletion manifest from 20261203_exam_bank_progress.sql.
BEGIN;

CREATE OR REPLACE FUNCTION public.account_deletion_targets()
RETURNS TABLE(table_name text, owner_column text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 VALUES ('favorites','user_id'), ('progress','user_id'),
        ('book_progress','user_id'), ('book_task_progress','user_id'),
        ('exam_task_progress','user_id'), ('semester_subjects','user_id'),
        ('practice_sessions','user_id'), ('practice_active_sessions','user_id'),
        ('flashcard_progress','user_id'), ('exam_bank_progress','user_id'),
        ('profiles','id')
 UNION ALL
 SELECT 'calendar_events','user_id' WHERE EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute
   WHERE attrelid = pg_catalog.to_regclass('public.calendar_events')
     AND attname = 'user_id' AND NOT attisdropped
 );
$$;
REVOKE ALL ON FUNCTION public.account_deletion_targets() FROM PUBLIC, anon, authenticated;

DROP FUNCTION IF EXISTS public.get_exam_attempt(uuid);
DROP FUNCTION IF EXISTS public.list_exam_attempts(text);
DROP FUNCTION IF EXISTS public.set_exam_self_assessment(uuid, text, text);
DROP FUNCTION IF EXISTS public.submit_exam_attempt(uuid);
DROP FUNCTION IF EXISTS public.save_exam_answer(uuid, text, text, text, boolean);
DROP FUNCTION IF EXISTS public.start_exam_attempt(text, integer, jsonb);
DROP FUNCTION IF EXISTS public.finish_exam_attempt(uuid, boolean);

DROP TABLE IF EXISTS public.exam_attempt_answers;
DROP TABLE IF EXISTS public.exam_attempt_tasks;
DROP TABLE IF EXISTS public.exam_attempts;
DROP FUNCTION IF EXISTS public.guard_exam_attempt_update();

DROP TABLE IF EXISTS public.exam_answer_keys;
DROP TABLE IF EXISTS public.exam_sets;

ALTER TABLE public.exams DROP COLUMN IF EXISTS duration_minutes;

COMMIT;
