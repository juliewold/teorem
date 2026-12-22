-- Rollback for database/migrations/20261221_restrict_course_content_writes.sql.
-- Restores the write privileges that authenticated had before the migration. anon never had them.
-- Use it to undo the migration in a local stack. In production, run it only after a separate approval.

GRANT INSERT, UPDATE, DELETE ON public.topics, public.subtopics, public.note_folders,
  public.notes, public.note_subtopics TO authenticated;
