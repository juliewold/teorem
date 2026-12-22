BEGIN;

CREATE TABLE public.subject_publications (
  subject_id text PRIMARY KEY CHECK (subject_id ~ '^[a-z0-9]+$'),
  is_published boolean NOT NULL
);

ALTER TABLE public.subject_publications ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.subject_publications FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.subject_publications TO anon, authenticated;
GRANT INSERT, UPDATE ON public.subject_publications TO authenticated;

CREATE POLICY read_subject_publications ON public.subject_publications
FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY insert_subject_publications ON public.subject_publications
FOR INSERT TO authenticated WITH CHECK (public.can_manage_note_folders());

CREATE POLICY update_subject_publications ON public.subject_publications
FOR UPDATE TO authenticated USING (public.can_manage_note_folders())
WITH CHECK (public.can_manage_note_folders());

COMMIT;
