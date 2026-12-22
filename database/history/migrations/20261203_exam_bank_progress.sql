-- Apply in Supabase before deploying the exam bank.
BEGIN;

CREATE TABLE IF NOT EXISTS public.exam_bank_progress (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id text NOT NULL CHECK (char_length(card_id) BETWEEN 1 AND 120),
  level text NOT NULL CHECK (level IN ('red', 'yellow', 'green')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_id)
);

ALTER TABLE public.exam_bank_progress ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_bank_progress FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.exam_bank_progress TO authenticated;

DROP POLICY IF EXISTS exam_bank_progress_owner ON public.exam_bank_progress;
CREATE POLICY exam_bank_progress_owner ON public.exam_bank_progress
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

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

COMMIT;
