\set ON_ERROR_STOP on
-- Run in a disposable database where the Supabase roles already exist.
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$
  SELECT nullif(current_setting('test.uid', true), '')::uuid
$$;
CREATE TABLE public.profiles (id uuid PRIMARY KEY, role text NOT NULL);
CREATE FUNCTION public.can_manage_note_folders()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin');
$$;
INSERT INTO public.profiles VALUES
  ('11111111-1111-4111-8111-111111111111', 'admin'),
  ('22222222-2222-4222-8222-222222222222', 'user');

\i database/migrations/20261202_subject_publications.sql

SET ROLE authenticated;
SET test.uid = '11111111-1111-4111-8111-111111111111';
INSERT INTO public.subject_publications VALUES ('tdt4120', true);
INSERT INTO public.subject_publications VALUES ('tdt4120', false)
  ON CONFLICT (subject_id) DO UPDATE SET is_published = EXCLUDED.is_published;

SET test.uid = '22222222-2222-4222-8222-222222222222';
DO $$
BEGIN
  UPDATE public.subject_publications SET is_published = true WHERE subject_id = 'tdt4120';
  IF FOUND THEN RAISE EXCEPTION 'Reader updated status'; END IF;
  BEGIN
    INSERT INTO public.subject_publications VALUES ('tma4412', true);
    RAISE EXCEPTION 'Reader inserted status';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  IF (SELECT is_published FROM public.subject_publications WHERE subject_id = 'tdt4120') IS DISTINCT FROM false
    THEN RAISE EXCEPTION 'Reader cannot see the saved publication status'; END IF;
END $$;

SET ROLE anon;
DO $$
BEGIN
  IF (SELECT is_published FROM public.subject_publications WHERE subject_id = 'tdt4120') IS DISTINCT FROM false
    THEN RAISE EXCEPTION 'Guest status differs from signed-in status'; END IF;
  IF has_table_privilege('public.subject_publications', 'INSERT,UPDATE,DELETE')
    THEN RAISE EXCEPTION 'Guest has write privileges'; END IF;
END $$;
RESET ROLE;
