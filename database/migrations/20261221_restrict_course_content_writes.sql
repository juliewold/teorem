-- Restricts direct writes to course content for app accounts, including administrators.
--
-- Not applied to production. Apply only after the new app is live with VITE_COURSE_CONTENT_EDITABLE=false
-- in the production build, and after a separate approval. See docs/content-publishing.md, "Utrulling".
-- Not applied to the local workspace, where the editor writes directly.
--
-- Covered tables: topics, subtopics, note_folders, notes and note_subtopics. These are course
-- structure, shared with videos and PDFs through topics and subtopics. Reads are unchanged.
-- After this migration only content_publisher writes these tables, through the publish functions
-- in 20261220_course_content_publisher.sql and scripts/notes/publish-content.sh.
--
-- The app functions that write these tables (update_note_if_current, reorder_notes,
-- reorder_note_folders, delete_note_folder, complete_subject_structure) are SECURITY INVOKER. They run
-- with the caller's privileges, so they fail with 42501 after this migration. Test:
-- database/tests/20261221_restrict_course_content_writes_test.sql.

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.topics, public.subtopics, public.note_folders,
  public.notes, public.note_subtopics FROM anon, authenticated;
