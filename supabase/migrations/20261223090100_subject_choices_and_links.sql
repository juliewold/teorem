-- One row per student and subject, and no links to concepts or study topics that no longer exist.
--
-- Deletes the newer copies of identical subject choices and the links whose target is gone. Exactly the
-- reviewed number of rows may be deleted: 3, 2 and 1, or none in a new database. Any other number stops the
-- migration with nothing changed.
-- Undo: drop the three constraints. The deleted rows are in the backup taken before the migration.
BEGIN;

LOCK TABLE public.semester_subjects, public.concept_subtopics, public.study_topic_resources IN SHARE ROW EXCLUSIVE MODE;

DO $$
DECLARE n integer;
BEGIN
  IF EXISTS (SELECT 1 FROM public.semester_subjects WHERE user_id IS NOT NULL AND subject_id IS NOT NULL
             GROUP BY user_id, subject_id
             HAVING count(DISTINCT (coalesce(custom_code, ''), coalesce(custom_name, ''))) > 1) THEN
    RAISE EXCEPTION 'Duplicate subject choices have different names. Nothing was changed.';
  END IF;

  DELETE FROM public.semester_subjects AS s USING (
    SELECT id, row_number() OVER (PARTITION BY user_id, subject_id ORDER BY created_at, id) AS copy
    FROM public.semester_subjects WHERE user_id IS NOT NULL AND subject_id IS NOT NULL) AS d
  WHERE d.id = s.id AND d.copy > 1;
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n NOT IN (0, 3) THEN RAISE EXCEPTION '% duplicate subject choices, expected 3. Nothing was changed.', n; END IF;

  DELETE FROM public.concept_subtopics AS l WHERE NOT EXISTS (SELECT 1 FROM public.concepts AS c WHERE c.id = l.concept_id);
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n NOT IN (0, 2) THEN RAISE EXCEPTION '% broken concept links, expected 2. Nothing was changed.', n; END IF;

  DELETE FROM public.study_topic_resources AS r WHERE NOT EXISTS (SELECT 1 FROM public.study_topics AS t WHERE t.id = r.topic_id);
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n NOT IN (0, 1) THEN RAISE EXCEPTION '% broken study plan links, expected 1. Nothing was changed.', n; END IF;
END $$;

ALTER TABLE public.semester_subjects
  ADD CONSTRAINT semester_subjects_user_id_subject_id_key UNIQUE (user_id, subject_id);
ALTER TABLE public.concept_subtopics
  ADD CONSTRAINT concept_subtopics_concept_id_fkey FOREIGN KEY (concept_id) REFERENCES public.concepts(id) ON DELETE CASCADE;
ALTER TABLE public.study_topic_resources
  ADD CONSTRAINT study_topic_resources_topic_id_fkey FOREIGN KEY (topic_id) REFERENCES public.study_topics(id) ON DELETE CASCADE;

COMMIT;
