-- Topic introductions can be read, but not written, from the app. Not even by an administrator.
-- Run with python3 supabase/tests/run.py. Everything runs in one transaction that is rolled back.

\set ON_ERROR_STOP on
BEGIN;

-- 1. Privileges. anon and authenticated may read topic_introductions but not write it.
DO $$
DECLARE
  r text;
  p text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    FOREACH p IN ARRAY ARRAY['INSERT', 'UPDATE', 'DELETE', 'TRUNCATE'] LOOP
      IF has_table_privilege(r, 'public.topic_introductions', p) THEN
        RAISE EXCEPTION '% still has % on topic_introductions', r, p;
      END IF;
    END LOOP;
  END LOOP;
  IF NOT has_table_privilege('authenticated', 'public.topic_introductions', 'SELECT') THEN
    RAISE EXCEPTION 'authenticated lost SELECT on topic_introductions';
  END IF;
  IF NOT has_table_privilege('anon', 'public.topic_introductions', 'SELECT') THEN
    RAISE EXCEPTION 'anon lost SELECT on topic_introductions';
  END IF;
END
$$;

-- 2. Behaviour. Writes are refused even for a real admin profile, whose row policies would allow the write.
-- A synthetic administrator, so the refusals below come from the privileges and not from a missing role.
INSERT INTO auth.users (id, email) VALUES ('00000000-0000-4000-8000-0000000000a1', 'rules-admin@example.invalid');
INSERT INTO public.profiles (id, role) VALUES ('00000000-0000-4000-8000-0000000000a1', 'admin')
ON CONFLICT (id) DO UPDATE SET role = 'admin';
SELECT set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-0000000000a1', true);
DO $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'No admin profile exists, so the admin check cannot run'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin') THEN
    RAISE EXCEPTION 'The test user is not an admin';
  END IF;
END
$$;

SET ROLE anon;
DO $$
BEGIN
  BEGIN
    INSERT INTO public.topic_introductions (topic_id, introduction) VALUES (gen_random_uuid(), 'anon');
    RAISE EXCEPTION 'anon inserted a topic introduction';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;
RESET ROLE;

SET ROLE authenticated;
DO $$
DECLARE affected integer;
BEGIN
  BEGIN
    INSERT INTO public.topic_introductions (topic_id, introduction) VALUES (gen_random_uuid(), 'admin');
    RAISE EXCEPTION 'authenticated inserted a topic introduction';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.topic_introductions SET introduction = 'changed';
    GET DIAGNOSTICS affected = ROW_COUNT;
    RAISE EXCEPTION 'authenticated updated topic introductions (% rows)', affected;
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    DELETE FROM public.topic_introductions;
    RAISE EXCEPTION 'authenticated deleted topic introductions';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;
-- Reading is unchanged.
SELECT count(*) AS authenticated_can_read_topic_introductions FROM public.topic_introductions;
RESET ROLE;

ROLLBACK;
\echo 'topic introduction write restriction tests passed (rolled back)'
