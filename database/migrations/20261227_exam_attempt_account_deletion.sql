-- Kontosletting for eksamenssimuleringen.
--
-- account_deletion_preflight() stops deletion when a user table has a foreign key to another
-- user table, unless that key is the owner key to auth.users or profiles. The composite keys
-- from 20261224 (attempt tasks and answers referencing exam_attempts and each other) would
-- therefore fail every deletion with ACCOUNT_SCHEMA_REVIEW, whatever the user's data.
--
-- Here the owner keys go straight to auth.users with ON DELETE CASCADE. The attempt
-- relations are kept consistent by triggers instead. Clients cannot write these tables
-- directly, so only the security definer functions write them, and the triggers check the
-- same rules. Existing rows are unchanged.
BEGIN;

ALTER TABLE public.exam_attempt_answers DROP CONSTRAINT IF EXISTS exam_attempt_answers_attempt_id_task_key_fkey;
ALTER TABLE public.exam_attempt_answers DROP CONSTRAINT IF EXISTS exam_attempt_answers_attempt_id_user_id_fkey;
ALTER TABLE public.exam_attempt_tasks DROP CONSTRAINT IF EXISTS exam_attempt_tasks_attempt_id_user_id_fkey;

ALTER TABLE public.exam_attempt_tasks
  DROP CONSTRAINT IF EXISTS exam_attempt_tasks_user_id_fkey,
  ADD CONSTRAINT exam_attempt_tasks_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.exam_attempt_answers
  DROP CONSTRAINT IF EXISTS exam_attempt_answers_user_id_fkey,
  ADD CONSTRAINT exam_attempt_answers_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- Integrity that the composite keys used to give. Raised as foreign_key_violation (23503).
CREATE OR REPLACE FUNCTION public.guard_exam_attempt_child()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.exam_attempts a WHERE a.id = NEW.attempt_id AND a.user_id = NEW.user_id
  ) THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = '23503';
  END IF;
  IF TG_TABLE_NAME = 'exam_attempt_answers' AND NOT EXISTS (
    SELECT 1 FROM public.exam_attempt_tasks t WHERE t.attempt_id = NEW.attempt_id AND t.task_key = NEW.task_key
  ) THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '23503';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_exam_attempt_child() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS guard_exam_attempt_task ON public.exam_attempt_tasks;
CREATE TRIGGER guard_exam_attempt_task BEFORE INSERT OR UPDATE OF attempt_id, user_id ON public.exam_attempt_tasks
  FOR EACH ROW EXECUTE FUNCTION public.guard_exam_attempt_child();

DROP TRIGGER IF EXISTS guard_exam_attempt_answer ON public.exam_attempt_answers;
CREATE TRIGGER guard_exam_attempt_answer BEFORE INSERT OR UPDATE OF attempt_id, user_id, task_key ON public.exam_attempt_answers
  FOR EACH ROW EXECUTE FUNCTION public.guard_exam_attempt_child();

COMMIT;
