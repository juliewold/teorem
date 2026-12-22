-- Notes follow the "notes" switch of their subject, and the access check for note images uses an index.
--
-- Before: a student could read every note in a published subject, also when notes were switched off for it.
-- The switch only hid the pages. Administrators still read everything.
-- Undo: a new migration that restores the two policies with can_read_subject(subject_id) and the previous
-- study_object_targets from the baseline, and drops the index and note_image_paths. No rows are changed.
BEGIN;

ALTER POLICY "Users can view notes" ON public.notes
  USING (study_access.can_read_feature(subject_id, 'notes'));
ALTER POLICY "Authenticated users can read note folders" ON public.note_folders
  USING (study_access.can_read_feature(subject_id, 'notes'));

-- The Storage paths of the images in one note, from both stored forms of the note.
CREATE FUNCTION study_access.note_image_paths(p_content text, p_content_json jsonb) RETURNS text[]
  LANGUAGE sql IMMUTABLE PARALLEL SAFE COST 10000
  SET search_path TO ''
  AS $$
  SELECT coalesce(array_agg(DISTINCT m[1]), '{}')
  FROM regexp_matches(concat_ws(' ', p_content, p_content_json::text), 'note-images/([^"''?&#<>\s\\)]+)', 'g') AS m
$$;
-- Whoever writes a note runs the function to keep the index up to date. It reads no table.
REVOKE ALL ON FUNCTION study_access.note_image_paths(text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION study_access.note_image_paths(text, jsonb) TO authenticated, service_role;

CREATE INDEX notes_image_paths_idx ON public.notes
  USING gin (study_access.note_image_paths(content, content_json));

-- Unchanged except for the last part: it looked through the text of every note for every image.
CREATE OR REPLACE FUNCTION study_access.study_object_targets(p_bucket text, p_name text)
  RETURNS TABLE(subject_id text, feature_id text)
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
  SELECT p.subject_id, 'pdfs'::text
  FROM public.pdfs AS p
  WHERE p_bucket = 'pdfs' AND p.file_path = p_name
  UNION ALL
  SELECT e.subject_id, 'exams'::text
  FROM public.exams AS e
  WHERE p_bucket = 'pdfs'
    AND p_name IN (e.exam_file_path, e.solution_file_path, e.my_solution_file_path)
  UNION ALL
  SELECT f.subject_id, 'flashcards'::text
  FROM public.flashcards AS f
  WHERE p_bucket = 'note-images' AND p_name IN (f.question_image_path, f.answer_image_path)
  UNION ALL
  SELECT n.subject_id, 'notes'::text
  FROM public.notes AS n
  WHERE p_bucket = 'note-images'
    AND study_access.note_image_paths(n.content, n.content_json) OPERATOR(pg_catalog.@>) ARRAY[p_name]
$$;

COMMIT;
