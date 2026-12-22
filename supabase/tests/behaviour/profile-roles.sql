-- Nobody can make themselves an administrator. Two independent barriers are tested one at a time:
--   1. Column privileges: signed-in users may only change their name, avatar and username.
--   2. The trigger protect_profile_admin_role, which must hold even if the column privilege is opened by mistake.
-- Everything runs in one transaction that is rolled back.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users (id, email, raw_user_meta_data) VALUES
  ('00000000-0000-4000-8000-0000000000c1', 'roles-student@example.invalid', '{"role": "admin"}'),
  ('00000000-0000-4000-8000-0000000000c2', 'roles-other@example.invalid', '{}');
INSERT INTO public.profiles (id, role) VALUES
  ('00000000-0000-4000-8000-0000000000c1', 'user'), ('00000000-0000-4000-8000-0000000000c2', 'user')
ON CONFLICT (id) DO NOTHING;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.profiles WHERE id::text LIKE '%0000000000c_' AND role <> 'user') THEN
    RAISE EXCEPTION 'Sign-up metadata gave a role';
  END IF;
  IF has_column_privilege('authenticated', 'public.profiles', 'role', 'UPDATE')
     OR has_column_privilege('authenticated', 'public.profiles', 'id', 'UPDATE')
     OR has_any_column_privilege('anon', 'public.profiles', 'UPDATE') THEN
    RAISE EXCEPTION 'A client role may update protected profile columns';
  END IF;
END $$;

SELECT set_config('request.jwt.claims', '{"sub": "00000000-0000-4000-8000-0000000000c1", "role": "authenticated"}', true),
       set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-0000000000c1', true) \g /dev/null

-- 1. The column privilege stops the change.
SET LOCAL ROLE authenticated;
DO $$
BEGIN
  BEGIN
    UPDATE public.profiles SET role = 'admin' WHERE id = '00000000-0000-4000-8000-0000000000c1';
    RAISE EXCEPTION 'A student became administrator';
  EXCEPTION WHEN insufficient_privilege THEN
    IF SQLERRM NOT LIKE 'permission denied for table%' THEN RAISE EXCEPTION 'Stopped by something else than the privilege: %', SQLERRM; END IF;
  END;
  UPDATE public.profiles SET username = 'roles_test' WHERE id = '00000000-0000-4000-8000-0000000000c1';
  IF NOT FOUND THEN RAISE EXCEPTION 'A student could not change their own username'; END IF;
END $$;

-- 2. With the privilege opened on purpose (rolled back below), the trigger stops the same change.
RESET ROLE;
GRANT UPDATE ON public.profiles TO authenticated;
SET LOCAL ROLE authenticated;
DO $$
BEGIN
  BEGIN
    UPDATE public.profiles SET role = 'admin' WHERE id = '00000000-0000-4000-8000-0000000000c1';
    RAISE EXCEPTION 'The trigger let a student become administrator';
  EXCEPTION WHEN insufficient_privilege THEN
    IF SQLERRM NOT LIKE 'Only admins may change%' THEN RAISE EXCEPTION 'Stopped by something else than the trigger: %', SQLERRM; END IF;
  END;
  UPDATE public.profiles SET username = 'taken_over' WHERE id = '00000000-0000-4000-8000-0000000000c2';
  IF FOUND THEN RAISE EXCEPTION 'A student changed another profile'; END IF;
END $$;

-- 3. A new row cannot be created with the administrator role either.
RESET ROLE;
DELETE FROM public.profiles WHERE id = '00000000-0000-4000-8000-0000000000c1';
SET LOCAL ROLE authenticated;
DO $$
BEGIN
  BEGIN
    INSERT INTO public.profiles (id, role) VALUES ('00000000-0000-4000-8000-0000000000c1', 'admin');
    RAISE EXCEPTION 'A student created an administrator profile';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

RESET ROLE;
ROLLBACK;
