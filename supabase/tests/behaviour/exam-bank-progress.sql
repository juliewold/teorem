-- Exam bank ratings are private to each user.
-- Run with python3 supabase/tests/run.py. Everything runs in one transaction that is rolled back.
\set ON_ERROR_STOP on
BEGIN;
INSERT INTO auth.users (id) VALUES
  ('00000000-0000-4000-8000-000000000011'), ('00000000-0000-4000-8000-000000000012');

SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '00000000-0000-4000-8000-000000000011';
INSERT INTO public.exam_bank_progress (user_id, card_id, level)
VALUES (auth.uid(), 'e26a-1', 'red')
ON CONFLICT (user_id,card_id) DO UPDATE SET level = EXCLUDED.level;
INSERT INTO public.exam_bank_progress (user_id, card_id, level)
VALUES (auth.uid(), 'e26a-1', 'green')
ON CONFLICT (user_id,card_id) DO UPDATE SET level = EXCLUDED.level;

SET LOCAL request.jwt.claim.sub = '00000000-0000-4000-8000-000000000012';
DO $$
BEGIN
  IF EXISTS (SELECT * FROM public.exam_bank_progress) THEN
    RAISE EXCEPTION 'Another user could read the rating';
  END IF;
  BEGIN
    INSERT INTO public.exam_bank_progress(user_id, card_id, level)
    VALUES ('00000000-0000-4000-8000-000000000011', 'e26a-2', 'yellow');
    RAISE EXCEPTION 'Another user could write under the owner ID';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;
INSERT INTO public.exam_bank_progress (user_id, card_id, level)
VALUES (auth.uid(), 'e26a-1', 'yellow');

SET LOCAL request.jwt.claim.sub = '00000000-0000-4000-8000-000000000011';
DO $$
BEGIN
  IF (SELECT level FROM public.exam_bank_progress WHERE card_id = 'e26a-1') IS DISTINCT FROM 'green' THEN
    RAISE EXCEPTION 'The stored level did not survive a new authentication context';
  END IF;
END $$;
RESET ROLE;
DO $$
BEGIN
  IF has_table_privilege('anon', 'public.exam_bank_progress', 'SELECT, INSERT, UPDATE') THEN
    RAISE EXCEPTION 'The anonymous role has exam progress grants';
  END IF;
  IF has_table_privilege('authenticated', 'public.exam_bank_progress', 'DELETE, TRUNCATE, REFERENCES, TRIGGER') THEN
    RAISE EXCEPTION 'The authenticated role has grants beyond reading and writing its ratings';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.account_deletion_targets() WHERE table_name = 'exam_bank_progress') THEN
    RAISE EXCEPTION 'Missing account-deletion target';
  END IF;
END $$;
ROLLBACK;
