-- One subject choice per student and subject, and no links to rows that do not exist.
DO $$
DECLARE missing text;
BEGIN
  SELECT string_agg(name, ', ') INTO missing FROM unnest(ARRAY[
    'semester_subjects_user_id_subject_id_key', 'concept_subtopics_concept_id_fkey', 'study_topic_resources_topic_id_fkey']) AS name
  WHERE NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = name AND convalidated);
  IF missing IS NOT NULL THEN RAISE EXCEPTION 'missing constraints: %', missing; END IF;
END $$;
