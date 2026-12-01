BEGIN;

-- Review is explicit. Existing rows and future authoring drafts start unlisted.
CREATE TABLE IF NOT EXISTS public.published_subject_metadata (
  subject_id text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('topic', 'subtopic', 'folder', 'note', 'pdf', 'video', 'exam', 'book', 'flashcard_topic')),
  source_id text NOT NULL,
  approved_title text NOT NULL,
  approved_slug text,
  CHECK ((kind IN ('note', 'book')) = (approved_slug IS NOT NULL)),
  PRIMARY KEY (subject_id, kind, source_id)
);
ALTER TABLE public.published_subject_metadata ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.published_subject_metadata FROM PUBLIC, anon, authenticated;

-- Keep browser access to the backing rows under the registered-user policies,
-- even if a permissive legacy policy also matches anonymous requests.
DO $$
DECLARE table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['topics','subtopics','topic_introductions','notes','note_subtopics','note_folders',
      'pdfs','videos','exams','exam_task_notes','books','book_chapters','book_chapter_tasks','flashcards','study_topics']
  LOOP
    IF to_regclass('public.' || table_name) IS NOT NULL THEN
      IF NOT (SELECT relrowsecurity FROM pg_catalog.pg_class WHERE oid = to_regclass('public.' || table_name)) THEN
        RAISE EXCEPTION 'Expected existing RLS on public.%', table_name;
      END IF;
      EXECUTE format('DROP POLICY IF EXISTS registered_study_content_read ON public.%I', table_name);
      EXECUTE format(
        'CREATE POLICY registered_study_content_read ON public.%I AS RESTRICTIVE FOR SELECT TO anon, authenticated
         USING (auth.uid() IS NOT NULL AND (auth.jwt()->>''is_anonymous'') IS DISTINCT FROM ''true'')', table_name);
    END IF;
  END LOOP;
END $$;

CREATE OR REPLACE FUNCTION public.public_subject_metadata(p_subject_id text)
RETURNS TABLE (kind text, id text, title text, parent_id text, slug text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  WITH listing AS (
    SELECT p.kind, p.source_id, p.approved_title, p.approved_slug FROM public.published_subject_metadata p WHERE p.subject_id = p_subject_id
  ),
  folders AS (
    SELECT f.id::text AS id, f.name AS title, f.parent_id::text AS parent_id
    FROM public.note_folders f JOIN listing l ON l.kind = 'folder' AND l.source_id = f.id::text AND l.approved_title = f.name
    WHERE f.subject_id = p_subject_id
  ),
  topics AS (
    SELECT t.id::text AS id, t.name AS title
    FROM public.topics t JOIN listing l ON l.kind = 'topic' AND l.source_id = t.id::text AND l.approved_title = t.name
    WHERE t.subject_id = p_subject_id
  ),
  metadata AS (
    SELECT 'folder'::text AS kind, f.id, f.title, parent.id AS parent_id, NULL::text AS slug
    FROM folders f LEFT JOIN folders parent ON parent.id = f.parent_id
    UNION ALL
    SELECT 'note', n.id::text, n.title, f.id, n.slug
    FROM public.notes n JOIN listing l ON l.kind = 'note' AND l.source_id = n.id::text AND l.approved_title = n.title AND l.approved_slug = n.slug
    LEFT JOIN folders f ON f.id = n.folder_id::text
    WHERE n.subject_id = p_subject_id
    UNION ALL SELECT 'topic', t.id, t.title, NULL, NULL FROM topics t
    UNION ALL
    SELECT 'subtopic', st.id::text, st.name, t.id, NULL
    FROM public.subtopics st JOIN topics t ON t.id = st.topic_id::text
    JOIN listing l ON l.kind = 'subtopic' AND l.source_id = st.id::text AND l.approved_title = st.name
    UNION ALL
    SELECT 'pdf', p.id::text, p.title, NULL, NULL
    FROM public.pdfs p JOIN listing l ON l.kind = 'pdf' AND l.source_id = p.id::text AND l.approved_title = p.title WHERE p.subject_id = p_subject_id
    UNION ALL
    SELECT 'video', v.id::text, v.title, NULL, NULL
    FROM public.videos v JOIN listing l ON l.kind = 'video' AND l.source_id = v.id::text AND l.approved_title = v.title WHERE v.subject_id = p_subject_id
    UNION ALL
    SELECT 'exam', e.id::text, e.title, NULL, NULL
    FROM public.exams e JOIN listing l ON l.kind = 'exam' AND l.source_id = e.id::text AND l.approved_title = e.title WHERE e.subject_id = p_subject_id
    UNION ALL
    SELECT 'book', b.id::text, b.title, NULL, b.slug
    FROM public.books b JOIN listing l ON l.kind = 'book' AND l.source_id = b.id::text AND l.approved_title = b.title AND l.approved_slug = b.slug WHERE b.subject_id = p_subject_id
    UNION ALL
    SELECT 'flashcard_topic', t.id, t.title, NULL, NULL
    FROM topics t JOIN listing l ON l.kind = 'flashcard_topic' AND l.source_id = t.id AND l.approved_title = t.title
    WHERE EXISTS (
      SELECT 1 FROM public.flashcards card JOIN public.subtopics st ON st.id = card.subtopic_id
      WHERE card.subject_id = p_subject_id AND st.topic_id::text = t.id
    )
  )
  SELECT m.kind, m.id, m.title, m.parent_id, m.slug FROM metadata m ORDER BY m.title, m.id;
$$;

REVOKE ALL ON FUNCTION public.public_subject_metadata(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_subject_metadata(text) TO anon, authenticated;

-- The previous aggregate functions surveyed unreviewed titles' backing tables.
-- Anonymous callers use the reviewed listing, and registered readers keep the
-- original catalogue and course-type availability checks.
ALTER FUNCTION public.public_subject_materials(text) SECURITY INVOKER;
REVOKE EXECUTE ON FUNCTION public.public_subject_materials(text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.public_subject_catalog(text[]) FROM anon;

CREATE OR REPLACE FUNCTION public.public_listed_subjects(p_subject_ids text[])
RETURNS TABLE (subject_id text)
LANGUAGE sql STABLE SET search_path = ''
AS $$
  SELECT DISTINCT requested.id FROM unnest(p_subject_ids) AS requested(id)
  WHERE EXISTS (SELECT 1 FROM public.public_subject_metadata(requested.id));
$$;
REVOKE ALL ON FUNCTION public.public_listed_subjects(text[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_listed_subjects(text[]) TO anon, authenticated;

COMMIT;
