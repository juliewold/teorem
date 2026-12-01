-- Expose only the presence of shared subject material. Existing table and
-- storage policies still control access to the material itself.
BEGIN;

CREATE OR REPLACE FUNCTION public.public_subject_materials(p_subject_id text)
RETURNS TABLE (kind text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT material.kind
  FROM (VALUES
    ('topics', EXISTS (SELECT 1 FROM public.topics WHERE subject_id = p_subject_id)),
    ('notes', EXISTS (SELECT 1 FROM public.notes WHERE subject_id = p_subject_id)),
    ('pdfs', EXISTS (SELECT 1 FROM public.pdfs WHERE subject_id = p_subject_id)),
    ('videos', EXISTS (
      SELECT 1 FROM public.videos v
      JOIN public.subtopics st ON st.id = v.subtopic_id
      JOIN public.topics t ON t.id = st.topic_id
      WHERE v.subject_id = p_subject_id
    )),
    ('flashcards', EXISTS (SELECT 1 FROM public.flashcards WHERE subject_id = p_subject_id)),
    ('exams', EXISTS (SELECT 1 FROM public.exams WHERE subject_id = p_subject_id)),
    ('study_plan', EXISTS (SELECT 1 FROM public.study_topics WHERE subject_id = p_subject_id)
       OR EXISTS (SELECT 1 FROM public.books WHERE subject_id = p_subject_id))
  ) AS material(kind, available)
  WHERE material.available;
$$;

REVOKE ALL ON FUNCTION public.public_subject_materials(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_subject_materials(text) TO anon, authenticated;

COMMIT;
