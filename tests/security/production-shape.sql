-- SYNTHETIC production-shape fixture for the LOCAL Supabase stack only.
-- Mirrors the public policy set, RLS flags and grant shape that were read from
-- production (pg_policies / pg_class / aclexplode) on 2026-12-17. It contains no
-- production data and no real content. Columns exist only where policies use them
-- (id, user_id, topic_id) or where the access tests need a row.
-- Verify the fingerprint with tests/security/fingerprint.sql before trusting results.
\set ON_ERROR_STOP on
DO $$ BEGIN
  IF current_database() <> 'postgres' THEN RAISE EXCEPTION 'Local postgres database only'; END IF;
END $$;

-- Helpers and the admin model, as in database/migrations/20261013_note_folder_admin.sql.
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'user',
  username text UNIQUE,
  full_name text
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.can_manage_note_folders()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin');
$$;
REVOKE ALL ON FUNCTION public.can_manage_note_folders() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.can_manage_note_folders() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.protect_profile_admin_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF (TG_OP = 'INSERT' AND NEW.role::text = 'admin') OR
    (TG_OP = 'UPDATE' AND (NEW.role IS DISTINCT FROM OLD.role OR NEW.id IS DISTINCT FROM OLD.id)) THEN
   IF current_setting('role', true) IN ('anon', 'authenticated')
      AND NOT public.can_manage_note_folders() THEN
     RAISE EXCEPTION 'Only admins may change profile roles or identities' USING ERRCODE = '42501';
   END IF;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.protect_profile_admin_role() FROM PUBLIC;
DROP TRIGGER IF EXISTS protect_profile_admin_role ON public.profiles;
CREATE TRIGGER protect_profile_admin_role BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.protect_profile_admin_role();

-- As read from production pg_get_functiondef on 2026-12-17.
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $function$
begin
  insert into public.profiles (
    id,
    username,
    full_name
  )
  values (
    new.id,
    lower(
      nullif(
        trim(new.raw_user_meta_data ->> 'username'),
        ''
      )
    ),
    nullif(
      trim(new.raw_user_meta_data ->> 'full_name'),
      ''
    )
  );

  return new;
end;
$function$;
CREATE OR REPLACE FUNCTION public.username_available(p_username text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO '' AS $function$
  select not exists (select 1 from public.profiles where username = lower(p_username));
  $function$;
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Content and progress tables. Each has the RLS flag and the default Supabase grants
-- that production shows for user-facing tables.
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY[
  'book_chapter_tasks','book_chapters','book_progress','book_task_progress','books','calendar_events',
  'concept_subtopics','concept_suggestions','concepts','exam_bank_progress',
  'exam_task_progress','exams','favorites','flashcard_progress','flashcards','note_folders',
  'note_subtopics','notes','pdfs','practice_active_sessions','practice_sessions','progress',
  'semester_subjects','study_topic_items','study_topic_resources','study_topics',
  'subject_feature_publications','subject_publications','subtopics','topic_introductions','topics',
  'upcoming_exams','videos'
 ] LOOP
  EXECUTE format($f$CREATE TABLE IF NOT EXISTS public.%I (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    topic_id uuid, subject_id text, note_id uuid, subtopic_id uuid, folder_id uuid,
    title text, body text)$f$, t);
  EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
 END LOOP;
END $$;

-- exam_task_notes uses the exact shape from database/migrations/20261117_exam_task_notes.sql,
-- so that migration applies unchanged on top of this fixture.
CREATE TABLE IF NOT EXISTS public.exam_task_notes (
  exam_id uuid NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  task_label text NOT NULL,
  note_id uuid NOT NULL UNIQUE REFERENCES public.notes(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (exam_id, task_label));
ALTER TABLE public.exam_task_notes ENABLE ROW LEVEL SECURITY;

-- Columns read by the admin-function migrations (names only; contents are synthetic).
ALTER TABLE public.note_folders ADD COLUMN IF NOT EXISTS sort_order integer;
ALTER TABLE public.note_folders ADD COLUMN IF NOT EXISTS parent_id uuid;
ALTER TABLE public.note_folders ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.notes ADD COLUMN IF NOT EXISTS sort_order integer;
ALTER TABLE public.notes ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.concepts ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE public.concepts ADD COLUMN IF NOT EXISTS short_definition text;
ALTER TABLE public.concepts ADD COLUMN IF NOT EXISTS explanation text;
ALTER TABLE public.concepts ADD COLUMN IF NOT EXISTS slug text;

-- Tables that production has with RLS and no policies (access denied by default).
CREATE TABLE IF NOT EXISTS public.account_deletion_log (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid, body text);
ALTER TABLE public.account_deletion_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.account_deletion_log FROM PUBLIC, anon, authenticated;
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY['study_topics_backup_20260910','study_topic_items_backup_20260910','study_topic_resources_backup_20260910'] LOOP
  EXECUTE format('CREATE TABLE IF NOT EXISTS public.%I (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text)', t);
  EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
 END LOOP;
END $$;

-- Explicit grant shapes from the repository migrations that production matches.
REVOKE ALL ON public.subject_publications FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.subject_publications TO anon, authenticated;
GRANT INSERT, UPDATE ON public.subject_publications TO authenticated;
REVOKE ALL ON public.subject_feature_publications FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.subject_feature_publications TO anon, authenticated;
GRANT INSERT, UPDATE ON public.subject_feature_publications TO authenticated;
REVOKE ALL ON public.practice_sessions FROM anon;
REVOKE ALL ON public.practice_active_sessions FROM anon;
REVOKE ALL ON public.exam_bank_progress FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.exam_bank_progress TO authenticated;

-- Production policies, copied from pg_policies DDL (35 public tables, 147 policies).
CREATE POLICY "Admins can delete book chapter tasks" ON public.book_chapter_tasks AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert book chapter tasks" ON public.book_chapter_tasks AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update book chapter tasks" ON public.book_chapter_tasks AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read book chapter tasks" ON public.book_chapter_tasks AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can delete book chapters" ON public.book_chapters AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert book chapters" ON public.book_chapters AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update book chapters" ON public.book_chapters AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read book chapters" ON public.book_chapters AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can delete own book progress" ON public.book_progress AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can insert own book progress" ON public.book_progress AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can update own book progress" ON public.book_progress AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can view own book progress" ON public.book_progress AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can delete own book task progress" ON public.book_task_progress AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can insert own book task progress" ON public.book_task_progress AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can read own book task progress" ON public.book_task_progress AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can update own book task progress" ON public.book_task_progress AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Admins can delete books" ON public.books AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert books" ON public.books AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update books" ON public.books AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read books" ON public.books AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can create calendar events" ON public.calendar_events AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can delete calendar events" ON public.calendar_events AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update calendar events" ON public.calendar_events AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Anyone can read calendar events" ON public.calendar_events AS PERMISSIVE FOR SELECT TO public USING (true);
CREATE POLICY "Admins can delete concept subtopics" ON public.concept_subtopics AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert concept subtopics" ON public.concept_subtopics AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read concept subtopics" ON public.concept_subtopics AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY concept_subtopics_review_delete ON public.concept_subtopics AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY concept_subtopics_review_insert ON public.concept_subtopics AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY concept_subtopics_review_update ON public.concept_subtopics AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY "Admins can delete concept suggestions" ON public.concept_suggestions AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert concept suggestions" ON public.concept_suggestions AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update concept suggestions" ON public.concept_suggestions AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read concept suggestions" ON public.concept_suggestions AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can delete concepts" ON public.concepts AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert concepts" ON public.concepts AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update concepts" ON public.concepts AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read concepts" ON public.concepts AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY concepts_review_delete ON public.concepts AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY concepts_review_insert ON public.concepts AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY concepts_review_update ON public.concepts AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY exam_bank_progress_owner ON public.exam_bank_progress AS PERMISSIVE FOR ALL TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid))) WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));
CREATE POLICY exam_task_notes_admin_delete ON public.exam_task_notes AS PERMISSIVE FOR DELETE TO authenticated USING (can_manage_note_folders());
CREATE POLICY exam_task_notes_admin_delete_guard ON public.exam_task_notes AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY exam_task_notes_admin_insert ON public.exam_task_notes AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY exam_task_notes_admin_insert_guard ON public.exam_task_notes AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY exam_task_notes_admin_update ON public.exam_task_notes AS PERMISSIVE FOR UPDATE TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY exam_task_notes_admin_update_guard ON public.exam_task_notes AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY exam_task_notes_read ON public.exam_task_notes AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can delete own exam task progress" ON public.exam_task_progress AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can insert own exam task progress" ON public.exam_task_progress AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can read own exam task progress" ON public.exam_task_progress AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can update own exam task progress" ON public.exam_task_progress AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Admins can delete exams" ON public.exams AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert exams" ON public.exams AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update exams" ON public.exams AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view exams" ON public.exams AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can add own favorites" ON public.favorites AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));
CREATE POLICY "Users can delete own favorites" ON public.favorites AS PERMISSIVE FOR DELETE TO authenticated USING ((( SELECT auth.uid() AS uid) = user_id));
CREATE POLICY "Users can view own favorites" ON public.favorites AS PERMISSIVE FOR SELECT TO authenticated USING ((( SELECT auth.uid() AS uid) = user_id));
CREATE POLICY flashcard_progress_owner ON public.flashcard_progress AS PERMISSIVE FOR ALL TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid))) WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));
CREATE POLICY "Admins can delete flashcards" ON public.flashcards AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert flashcards" ON public.flashcards AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update flashcards" ON public.flashcards AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view flashcards" ON public.flashcards AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can create note folders" ON public.note_folders AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can delete note folders" ON public.note_folders AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update note folders" ON public.note_folders AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Authenticated users can read note folders" ON public.note_folders AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY note_folders_admin_delete ON public.note_folders AS PERMISSIVE FOR DELETE TO authenticated USING (can_manage_note_folders());
CREATE POLICY note_folders_admin_delete_guard ON public.note_folders AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY note_folders_admin_insert ON public.note_folders AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY note_folders_admin_insert_guard ON public.note_folders AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY note_folders_admin_update ON public.note_folders AS PERMISSIVE FOR UPDATE TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY note_folders_admin_update_guard ON public.note_folders AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY "Allow public read access to note_subtopics" ON public.note_subtopics AS PERMISSIVE FOR SELECT TO public USING (true);
CREATE POLICY note_subtopics_admin_delete ON public.note_subtopics AS PERMISSIVE FOR DELETE TO authenticated USING (can_manage_note_folders());
CREATE POLICY note_subtopics_admin_delete_guard ON public.note_subtopics AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY note_subtopics_admin_insert ON public.note_subtopics AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY note_subtopics_admin_insert_guard ON public.note_subtopics AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY note_subtopics_admin_update ON public.note_subtopics AS PERMISSIVE FOR UPDATE TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY note_subtopics_admin_update_guard ON public.note_subtopics AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY "Admins can delete notes" ON public.notes AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert notes" ON public.notes AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update notes" ON public.notes AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view notes" ON public.notes AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY notes_admin_delete ON public.notes AS PERMISSIVE FOR DELETE TO authenticated USING (can_manage_note_folders());
CREATE POLICY notes_admin_delete_guard ON public.notes AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY notes_admin_insert ON public.notes AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY notes_admin_insert_guard ON public.notes AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY notes_admin_update ON public.notes AS PERMISSIVE FOR UPDATE TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY notes_admin_update_guard ON public.notes AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY "Admins can delete pdfs" ON public.pdfs AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert pdfs" ON public.pdfs AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update pdfs" ON public.pdfs AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view pdfs" ON public.pdfs AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY practice_active_sessions_owner ON public.practice_active_sessions AS PERMISSIVE FOR ALL TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid))) WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));
CREATE POLICY practice_sessions_owner ON public.practice_sessions AS PERMISSIVE FOR ALL TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid))) WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));
CREATE POLICY "Users can update own profile" ON public.profiles AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = id)) WITH CHECK ((auth.uid() = id));
CREATE POLICY "Users can view own profile" ON public.profiles AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = id));
CREATE POLICY "Users can add their own progress" ON public.progress AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can delete their own progress" ON public.progress AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can update their own progress" ON public.progress AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can view their own progress" ON public.progress AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can delete own semester subjects" ON public.semester_subjects AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Users can insert own semester subjects" ON public.semester_subjects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can update own semester subjects" ON public.semester_subjects AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Users can view own semester subjects" ON public.semester_subjects AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Admins can delete study topic items" ON public.study_topic_items AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert study topic items" ON public.study_topic_items AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update study topic items" ON public.study_topic_items AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view study topic items" ON public.study_topic_items AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can delete study topic resources" ON public.study_topic_resources AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert study topic resources" ON public.study_topic_resources AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update study topic resources" ON public.study_topic_resources AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view study resources" ON public.study_topic_resources AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can delete study topics" ON public.study_topics AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert study topics" ON public.study_topics AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update study topics" ON public.study_topics AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view study topics" ON public.study_topics AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY insert_feature_publications ON public.subject_feature_publications AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY read_feature_publications ON public.subject_feature_publications AS PERMISSIVE FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY update_feature_publications ON public.subject_feature_publications AS PERMISSIVE FOR UPDATE TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY insert_subject_publications ON public.subject_publications AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY read_subject_publications ON public.subject_publications AS PERMISSIVE FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY update_subject_publications ON public.subject_publications AS PERMISSIVE FOR UPDATE TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY "Admins can delete video subtopics" ON public.subtopics AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert video subtopics" ON public.subtopics AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update video subtopics" ON public.subtopics AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Alle kan lese videoundertemaer" ON public.subtopics AS PERMISSIVE FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY topic_introductions_admin ON public.topic_introductions AS PERMISSIVE FOR ALL TO authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY topic_introductions_delete_guard ON public.topic_introductions AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (can_manage_note_folders());
CREATE POLICY topic_introductions_insert_guard ON public.topic_introductions AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (can_manage_note_folders());
CREATE POLICY topic_introductions_read ON public.topic_introductions AS PERMISSIVE FOR SELECT TO anon, authenticated USING ((EXISTS ( SELECT 1 FROM topics WHERE (topics.id = topic_introductions.topic_id))));
CREATE POLICY topic_introductions_update_guard ON public.topic_introductions AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (can_manage_note_folders()) WITH CHECK (can_manage_note_folders());
CREATE POLICY "Admins can delete video topics" ON public.topics AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert video topics" ON public.topics AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update video topics" ON public.topics AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Alle kan lese videotemaer" ON public.topics AS PERMISSIVE FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can delete upcoming exams" ON public.upcoming_exams AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert upcoming exams" ON public.upcoming_exams AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update upcoming exams" ON public.upcoming_exams AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view upcoming exams" ON public.upcoming_exams AS PERMISSIVE FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can delete videos" ON public.videos AS PERMISSIVE FOR DELETE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can insert videos" ON public.videos AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Admins can update videos" ON public.videos AS PERMISSIVE FOR UPDATE TO authenticated USING ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))) WITH CHECK ((EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
CREATE POLICY "Users can view videos" ON public.videos AS PERMISSIVE FOR SELECT TO authenticated USING (true);

-- Storage: the two study buckets (private) and the production storage.objects policies.
INSERT INTO storage.buckets (id, name, public) VALUES ('pdfs','pdfs',false), ('note-images','note-images',false)
ON CONFLICT (id) DO UPDATE SET public = false;
CREATE POLICY "Admins can delete pdf files" ON storage.objects AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = 'pdfs'::text) AND (EXISTS ( SELECT 1 FROM profiles WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))));
CREATE POLICY "Authenticated users can upload images 6bl3n7_0" ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'note-images'::text) AND (auth.role() = 'authenticated'::text)));
CREATE POLICY "Enable insert for authenticated users only" ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((bucket_id = 'pdfs'::text));
CREATE POLICY "Enable read access for all users" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'pdfs'::text));
CREATE POLICY "Public can view images 6bl3n7_0" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'note-images'::text));
CREATE POLICY study_files_admin_delete ON storage.objects AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders()));
CREATE POLICY study_files_admin_insert ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders()));
CREATE POLICY study_files_admin_update ON storage.objects AS PERMISSIVE FOR UPDATE TO authenticated USING (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders())) WITH CHECK (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders()));
CREATE POLICY study_files_delete_guard ON storage.objects AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders())));
CREATE POLICY study_files_insert_guard ON storage.objects AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders())));
CREATE POLICY study_files_read_guard ON storage.objects AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)))));
CREATE POLICY study_files_registered_read ON storage.objects AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND (auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false))));
CREATE POLICY study_files_update_guard ON storage.objects AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders()))) WITH CHECK (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders())));

-- Publication tables carry their real columns (policies use only can_manage_note_folders()).
ALTER TABLE public.subject_publications ADD COLUMN IF NOT EXISTS is_published boolean;
ALTER TABLE public.subject_feature_publications ADD COLUMN IF NOT EXISTS is_published boolean;
ALTER TABLE public.subject_feature_publications ADD COLUMN IF NOT EXISTS feature_id text;

-- Production definition of a trigger function that is not tracked in the repository
-- (read with pg_get_functiondef; md5 of prosrc verified). It has no search_path setting.
ALTER TABLE public.calendar_events ADD COLUMN IF NOT EXISTS updated_at timestamptz;
CREATE OR REPLACE FUNCTION public.set_calendar_event_updated_at() RETURNS trigger LANGUAGE plpgsql AS $function$
begin
  new.updated_at = now();
  return new;
end;
$function$;
DROP TRIGGER IF EXISTS set_calendar_event_updated_at ON public.calendar_events;
CREATE TRIGGER set_calendar_event_updated_at BEFORE UPDATE ON public.calendar_events
FOR EACH ROW EXECUTE FUNCTION public.set_calendar_event_updated_at();
