-- Private notes in the existing subjects: a top folder can belong to a subject in the app, such as tma4240.
-- The app makes that folder the first time something is written in the subject. Folders without subject_id are the
-- administrator's own subjects and folders, as before. No existing row, access rule or function is changed.
--
-- Undo: ALTER TABLE public.private_note_folders DROP COLUMN subject_id; the folders and notes stay, as own subjects.
BEGIN;

-- The subjects are listed in the app (src/subjects/registry.ts), so the database cannot check the id itself.
ALTER TABLE public.private_note_folders
  ADD COLUMN subject_id text CHECK (char_length(subject_id) BETWEEN 1 AND 100),
  ADD CONSTRAINT private_note_folders_subject_on_top CHECK (subject_id IS NULL OR parent_id IS NULL);

-- One folder per subject and person, also when two tabs write the first note at the same time.
CREATE UNIQUE INDEX private_note_folders_subject_key ON public.private_note_folders (user_id, subject_id);

-- The subject is set when the folder is made, and can not be changed afterwards.
GRANT INSERT (subject_id) ON public.private_note_folders TO authenticated;

COMMIT;
