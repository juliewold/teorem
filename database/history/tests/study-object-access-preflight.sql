-- Read-only preflight for database/history/migrations/20261229_study_object_read_access.sql.
--
-- Run BEFORE applying the migration, as the postgres role or with a read-only session:
--   supabase db query --remote=<project-ref> --read-only --file database/history/tests/study-object-access-preflight.sql
--   or paste the file into the SQL editor.
-- The file is one read-only statement (WITH ... SELECT). It creates no views, tables, policies or grants.
--
-- Output is one row per result: section and detail. Object names contain subject ids and file names:
-- keep the output out of tickets, pull requests and commits.
--
-- Reading the result:
--   0. The sign-in-only policy must exist, the new one must not.
--   1. Buckets must be private (public = false).
--   2. "orphan": objects no row references. Only admins can read them after the migration.
--   3. Students keep access to these objects (published subject and feature).
--   4. "lose": objects whose subject or feature is unpublished. Students do not see those resources
--      in the app today (SubjectPublicationGate), but they could open them by URL. Confirm before applying.
--   5. "no publication row": must be empty. Otherwise those files become admin-only even though
--      the subject may be listed as published.

WITH pf_refs AS (
  SELECT 'pdfs'::text AS bucket_id, p.file_path AS name, p.subject_id, 'pdfs'::text AS feature_id
  FROM public.pdfs AS p
  UNION ALL SELECT 'pdfs', e.exam_file_path, e.subject_id, 'exams'
  FROM public.exams AS e WHERE e.exam_file_path IS NOT NULL
  UNION ALL SELECT 'pdfs', e.solution_file_path, e.subject_id, 'exams'
  FROM public.exams AS e WHERE e.solution_file_path IS NOT NULL
  UNION ALL SELECT 'pdfs', e.my_solution_file_path, e.subject_id, 'exams'
  FROM public.exams AS e WHERE e.my_solution_file_path IS NOT NULL
  UNION ALL SELECT 'note-images', f.question_image_path, f.subject_id, 'flashcards'
  FROM public.flashcards AS f WHERE f.question_image_path IS NOT NULL
  UNION ALL SELECT 'note-images', f.answer_image_path, f.subject_id, 'flashcards'
  FROM public.flashcards AS f WHERE f.answer_image_path IS NOT NULL
),
pf_objs AS (
  SELECT o.bucket_id, o.name
  FROM storage.objects AS o
  WHERE o.bucket_id IN ('pdfs', 'note-images')
),
pf_mapped AS (
  SELECT o.bucket_id, o.name, r.subject_id, r.feature_id
  FROM pf_objs AS o
  JOIN pf_refs AS r ON r.bucket_id = o.bucket_id AND r.name = o.name
  UNION ALL
  -- Note images: subject-level gating, matched on the reference text in notes.content or notes.content_json.
  SELECT o.bucket_id, o.name, n.subject_id, NULL::text
  FROM pf_objs AS o
  JOIN public.notes AS n
    ON o.bucket_id = 'note-images'
   AND (strpos(n.content, 'note-images/' || o.name) > 0
     OR strpos(n.content_json::text, 'note-images/' || o.name) > 0)
),
pf_classified AS (
  SELECT
    m.bucket_id,
    m.name,
    m.subject_id,
    m.feature_id,
    coalesce(sp.is_published, false) AS subject_published,
    (m.feature_id IS NULL OR coalesce(fp.is_published, false)) AS feature_published
  FROM pf_mapped AS m
  LEFT JOIN public.subject_publications AS sp ON sp.subject_id = m.subject_id
  LEFT JOIN public.subject_feature_publications AS fp
    ON fp.subject_id = m.subject_id AND fp.feature_id = m.feature_id
)
SELECT '0 policy' AS section, policyname::text AS detail
FROM pg_policies
WHERE schemaname = 'storage' AND tablename = 'objects'
  AND policyname IN ('study_files_registered_read', 'study_files_read_published')
UNION ALL
SELECT '1 bucket', id || ' public=' || public::text
FROM storage.buckets
WHERE id IN ('pdfs', 'note-images')
UNION ALL
SELECT '2 totals',
       o.bucket_id || ' objects=' || count(*)::text || ' orphans=' || count(*) FILTER (WHERE NOT EXISTS (
         SELECT 1 FROM pf_mapped AS m WHERE m.bucket_id = o.bucket_id AND m.name = o.name))::text
FROM pf_objs AS o
GROUP BY o.bucket_id
UNION ALL
SELECT '2 orphan', o.bucket_id || '/' || o.name
FROM pf_objs AS o
WHERE NOT EXISTS (SELECT 1 FROM pf_mapped AS m WHERE m.bucket_id = o.bucket_id AND m.name = o.name)
UNION ALL
SELECT '3 keep', bucket_id || ' readable_for_students=' || count(DISTINCT name)::text
FROM pf_classified
WHERE subject_published AND feature_published
GROUP BY bucket_id
UNION ALL
SELECT '4 lose',
       bucket_id || ' subject=' || subject_id || ' feature=' || coalesce(feature_id, '-')
       || ' subject_published=' || subject_published::text
       || ' feature_published=' || feature_published::text
       || ' objects=' || count(DISTINCT name)::text
FROM pf_classified
WHERE NOT (subject_published AND feature_published)
GROUP BY bucket_id, subject_id, feature_id, subject_published, feature_published
UNION ALL
SELECT '4b name', bucket_id || ' ' || subject_id || ' ' || name
FROM (
  SELECT DISTINCT bucket_id, subject_id, name
  FROM pf_classified
  WHERE NOT (subject_published AND feature_published)
  ORDER BY bucket_id, subject_id, name
  LIMIT 500
) AS lost
UNION ALL
SELECT '5 no publication row', c.subject_id
FROM pf_classified AS c
WHERE NOT EXISTS (SELECT 1 FROM public.subject_publications AS sp WHERE sp.subject_id = c.subject_id)
GROUP BY c.subject_id
ORDER BY 1, 2;
