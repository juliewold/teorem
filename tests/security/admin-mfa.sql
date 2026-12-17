-- Admin MFA enforcement, tested on a THROWAWAY local database only.
-- Prerequisite: the production-shape fixture is applied (tests/security/production-shape.sql).
-- Run: psql -X -q -v ON_ERROR_STOP=1 -f tests/security/admin-mfa.sql  (from the repository root)
\set ON_ERROR_STOP on
\ir ../../database/migrations/20261218_admin_mfa_enforcement.sql

INSERT INTO auth.users (id) VALUES ('a0000000-0000-4000-8000-000000000001'), ('a0000000-0000-4000-8000-000000000002');
-- The auth.users trigger creates the profile rows; promote one to admin as the table owner.
UPDATE public.profiles SET role = 'admin', username = 'synthetic-admin' WHERE id = 'a0000000-0000-4000-8000-000000000001';
UPDATE public.profiles SET username = 'synthetic-user' WHERE id = 'a0000000-0000-4000-8000-000000000002';

-- Sets the JWT claims the way PostgREST does for the current request.
CREATE FUNCTION pg_temp.claims(sub uuid, aal text) RETURNS void LANGUAGE sql AS $$
  SELECT set_config('request.jwt.claims', json_build_object('sub', sub, 'aal', aal, 'role', 'authenticated')::text, false)
$$;

-- The app reads profiles as authenticated, and book_chapters inserts go through RLS only.
-- Grant the same table privileges explicitly so the test exercises RLS, not missing grants.
GRANT SELECT ON public.profiles TO authenticated;
GRANT INSERT ON public.book_chapters TO authenticated;

SET ROLE authenticated;

-- Admin without MFA: no admin rights, no visible admin row.
SELECT pg_temp.claims('a0000000-0000-4000-8000-000000000001', 'aal1');
DO $$ BEGIN
  IF public.can_manage_note_folders() THEN RAISE EXCEPTION 'FAIL: admin without aal2 can manage folders'; END IF;
  IF public.is_admin_mfa() THEN RAISE EXCEPTION 'FAIL: is_admin_mfa true without aal2'; END IF;
  IF (SELECT count(*) FROM public.profiles WHERE role = 'admin') <> 0 THEN RAISE EXCEPTION 'FAIL: admin row visible without aal2'; END IF;
  -- Inline admin check (book_chapters insert policy) must also refuse.
  BEGIN
    INSERT INTO public.book_chapters (user_id, title) VALUES ('a0000000-0000-4000-8000-000000000001', 'synthetic');
    RAISE EXCEPTION 'FAIL: admin without aal2 inserted a book chapter';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- Same admin with MFA: rights return.
SELECT pg_temp.claims('a0000000-0000-4000-8000-000000000001', 'aal2');
DO $$ BEGIN
  IF NOT public.can_manage_note_folders() THEN RAISE EXCEPTION 'FAIL: admin with aal2 cannot manage folders'; END IF;
  IF NOT public.is_admin_mfa() THEN RAISE EXCEPTION 'FAIL: is_admin_mfa false with aal2'; END IF;
  IF (SELECT count(*) FROM public.profiles WHERE role = 'admin') <> 1 THEN RAISE EXCEPTION 'FAIL: admin row not visible with aal2'; END IF;
  INSERT INTO public.book_chapters (user_id, title) VALUES ('a0000000-0000-4000-8000-000000000001', 'synthetic');
END $$;

-- Ordinary user: never an admin, with or without aal2; own profile still visible.
SELECT pg_temp.claims('a0000000-0000-4000-8000-000000000002', 'aal1');
DO $$ BEGIN
  IF public.can_manage_note_folders() THEN RAISE EXCEPTION 'FAIL: ordinary user manages folders'; END IF;
  IF (SELECT count(*) FROM public.profiles WHERE id = 'a0000000-0000-4000-8000-000000000002') <> 1 THEN RAISE EXCEPTION 'FAIL: own profile hidden for ordinary user'; END IF;
END $$;
SELECT pg_temp.claims('a0000000-0000-4000-8000-000000000002', 'aal2');
DO $$ BEGIN
  IF public.can_manage_note_folders() THEN RAISE EXCEPTION 'FAIL: ordinary user with aal2 manages folders'; END IF;
END $$;

-- No JWT at all (anonymous): no admin rights.
SET ROLE anon;
SELECT set_config('request.jwt.claims', '', false);
DO $$ BEGIN
  IF public.can_manage_note_folders() THEN RAISE EXCEPTION 'FAIL: anonymous caller manages folders'; END IF;
END $$;

RESET ROLE;
\echo 'PASS: admin rights need role admin and aal2 across helper, inline policy and profile visibility; ordinary and anonymous callers have none'
