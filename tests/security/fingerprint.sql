-- Policy fingerprint for the 35 user-facing public tables. Run the same statement
-- against production (read-only SQL editor) and the local fixture; equal md5 means the
-- local policy set matches production text for qual, with_check, roles and commands.
SELECT count(*) AS n,
       md5(string_agg(policyname || permissive || cmd || array_to_string(roles, ',')
           || coalesce(qual, '') || coalesce(with_check, ''), '|'
           ORDER BY schemaname, tablename, policyname)) AS fingerprint
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN (
  'book_chapter_tasks','book_chapters','book_progress','book_task_progress','books','calendar_events',
  'concept_subtopics','concept_suggestions','concepts','exam_bank_progress','exam_task_notes',
  'exam_task_progress','exams','favorites','flashcard_progress','flashcards','note_folders',
  'note_subtopics','notes','pdfs','practice_active_sessions','practice_sessions','profiles','progress',
  'semester_subjects','study_topic_items','study_topic_resources','study_topics',
  'subject_feature_publications','subject_publications','subtopics','topic_introductions','topics',
  'upcoming_exams','videos');
