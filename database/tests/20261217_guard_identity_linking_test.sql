-- Checks for database/migrations/20261217_guard_identity_linking.sql.
-- Runs in one transaction and rolls back: no rows are kept. Run ONLY against a local,
-- disposable Supabase stack, never against a linked or production project:
--   psql "$LOCAL_DB_URL" -v ON_ERROR_STOP=1 -f database/tests/20261217_guard_identity_linking_test.sql
-- The script stops with an error at the first failed check.
BEGIN;

-- Test accounts. Synthetic addresses only.
-- legacy: confirmed without a confirmation e-mail, has an e-mail identity (the blocked case).
-- normal: confirmed through the confirmation flow (confirmation_sent_at set).
INSERT INTO auth.users (id, aud, role, email, encrypted_password, email_confirmed_at, confirmation_sent_at, created_at, updated_at, instance_id)
VALUES
  ('00000000-0000-4000-8000-00000000a001', 'authenticated', 'authenticated', 'guard-legacy@example.invalid', 'x', now(), NULL, now(), now(), '00000000-0000-0000-0000-000000000000'),
  ('00000000-0000-4000-8000-00000000a002', 'authenticated', 'authenticated', 'guard-normal@example.invalid', 'x', now(), now(), now(), now(), '00000000-0000-0000-0000-000000000000');

INSERT INTO auth.identities (id, user_id, identity_data, provider, provider_id, created_at, updated_at, last_sign_in_at)
VALUES
  (gen_random_uuid(), '00000000-0000-4000-8000-00000000a001', '{"sub":"a001","email":"guard-legacy@example.invalid"}', 'email', 'guard-legacy@example.invalid', now(), now(), now()),
  (gen_random_uuid(), '00000000-0000-4000-8000-00000000a002', '{"sub":"a002","email":"guard-normal@example.invalid"}', 'email', 'guard-normal@example.invalid', now(), now(), now());

-- Helper: attempt an identity insert and report whether the guard rejected it.
CREATE OR REPLACE FUNCTION pg_temp.try_link(p_user uuid, p_provider text, p_email text)
RETURNS text LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO auth.identities (id, user_id, identity_data, provider, provider_id, created_at, updated_at, last_sign_in_at)
  VALUES (gen_random_uuid(), p_user, jsonb_build_object('sub', 'x', 'email', p_email), p_provider, 'x-' || gen_random_uuid(), now(), now(), now());
  RETURN 'allowed';
EXCEPTION WHEN SQLSTATE 'P0001' THEN
  RETURN 'rejected:' || SQLERRM;
END;
$$;

DO $$
DECLARE r text;
BEGIN
  -- 1. Legacy account (confirmed without proof): automatic link is rejected, even with the same e-mail.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000a001', 'google', 'guard-legacy@example.invalid');
  IF r NOT LIKE 'rejected:identity_link_blocked%' THEN RAISE EXCEPTION 'FAIL 1 legacy link: %', r; END IF;

  -- 2. Normal account, same verified e-mail: allowed.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000a002', 'google', 'guard-normal@example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 2 normal same-email link: %', r; END IF;

  -- 3. Normal account, different verified e-mail (voluntary link attempt): rejected.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000a002', 'google', 'someone-else@example.invalid');
  IF r NOT LIKE 'rejected:identity_email_mismatch%' THEN RAISE EXCEPTION 'FAIL 3 mismatch link: %', r; END IF;

  -- 4. E-mail identity is never blocked (sign-up and password path).
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000a001', 'email', 'guard-legacy@example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 4 e-mail identity: %', r; END IF;

  -- 5. Email matching is case-insensitive.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000a002', 'google', 'GUARD-Normal@Example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 5 case-insensitive match: %', r; END IF;

  -- 6. Changing the provider of an existing identity to a linked provider is rejected (UPDATE path).
  BEGIN
    UPDATE auth.identities SET provider = 'google'
     WHERE user_id = '00000000-0000-4000-8000-00000000a001' AND provider = 'email';
    RAISE EXCEPTION 'FAIL 6 provider change was allowed';
  EXCEPTION WHEN SQLSTATE 'P0001' THEN
    NULL;
  END;

  -- 7. A plain update that keeps provider and user (for example refreshed sign-in time) passes.
  UPDATE auth.identities SET last_sign_in_at = now()
   WHERE user_id = '00000000-0000-4000-8000-00000000a002' AND provider = 'email';
END $$;

-- 8. The function is not executable by API roles.
DO $$
BEGIN
  IF has_function_privilege('anon', 'private.guard_identity_link()', 'EXECUTE')
     OR has_function_privilege('authenticated', 'private.guard_identity_link()', 'EXECUTE') THEN
    RAISE EXCEPTION 'FAIL 8 API role can execute the guard';
  END IF;
END $$;

-- 9. The trigger is attached and enabled on auth.identities.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger
                 WHERE tgrelid = 'auth.identities'::regclass AND tgname = 'guard_identity_link' AND tgenabled = 'O') THEN
    RAISE EXCEPTION 'FAIL 9 trigger missing or disabled';
  END IF;
END $$;

SELECT 'identity link guard: all checks passed' AS result;

ROLLBACK;
