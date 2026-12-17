-- Checks for database/migrations/20261217_guard_identity_linking.sql.
-- Runs in one transaction and rolls back: no rows are kept. Run ONLY against a local,
-- disposable Supabase stack, never against a linked or production project:
--   psql "$LOCAL_DB_URL" -v ON_ERROR_STOP=1 -f database/tests/20261217_guard_identity_linking_test.sql
-- The script stops with an error at the first failed check.
BEGIN;

-- Synthetic accounts only (example.invalid, fixed test UUIDs).
-- legacy: confirmed, never sent a confirmation e-mail, in the snapshot list.
-- proven: confirmed through the confirmation flow (confirmation_sent_at set), not in the list.
-- admin:  confirmed, no confirmation e-mail, NOT in the list (created after the snapshot).
INSERT INTO auth.users (id, aud, role, email, encrypted_password, email_confirmed_at, confirmation_sent_at, created_at, updated_at, instance_id)
VALUES
  ('00000000-0000-4000-8000-00000000b001', 'authenticated', 'authenticated', 'guard-legacy@example.invalid', 'x', now(), NULL, now(), now(), '00000000-0000-0000-0000-000000000000'),
  ('00000000-0000-4000-8000-00000000b002', 'authenticated', 'authenticated', 'guard-proven@example.invalid', 'x', now(), now(), now(), now(), '00000000-0000-0000-0000-000000000000'),
  ('00000000-0000-4000-8000-00000000b003', 'authenticated', 'authenticated', 'guard-admin@example.invalid', 'x', now(), NULL, now(), now(), '00000000-0000-0000-0000-000000000000');

INSERT INTO auth.identities (id, user_id, identity_data, provider, provider_id, created_at, updated_at, last_sign_in_at)
VALUES
  (gen_random_uuid(), '00000000-0000-4000-8000-00000000b001', '{"sub":"b001","email":"guard-legacy@example.invalid"}', 'email', 'guard-legacy@example.invalid', now(), now(), now()),
  (gen_random_uuid(), '00000000-0000-4000-8000-00000000b002', '{"sub":"b002","email":"guard-proven@example.invalid"}', 'email', 'guard-proven@example.invalid', now(), now(), now()),
  (gen_random_uuid(), '00000000-0000-4000-8000-00000000b003', '{"sub":"b003","email":"guard-admin@example.invalid"}', 'email', 'guard-admin@example.invalid', now(), now(), now());

-- The migration takes its snapshot when applied; the test puts only the legacy account in it.
INSERT INTO private.guard_legacy_accounts (user_id) VALUES ('00000000-0000-4000-8000-00000000b001');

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
  -- 1. Snapshot account: automatic link rejected even with the same e-mail.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000b001', 'google', 'guard-legacy@example.invalid');
  IF r NOT LIKE 'rejected:identity_link_blocked%' THEN RAISE EXCEPTION 'FAIL 1 snapshot link: %', r; END IF;

  -- 2. Proven account, same verified e-mail: allowed.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000b002', 'google', 'guard-proven@example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 2 proven same-email link: %', r; END IF;

  -- 3. Proven account, different verified e-mail: rejected.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000b002', 'google', 'someone-else@example.invalid');
  IF r NOT LIKE 'rejected:identity_email_mismatch%' THEN RAISE EXCEPTION 'FAIL 3 mismatch link: %', r; END IF;

  -- 4. E-mail identity is never blocked.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000b001', 'email', 'guard-legacy@example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 4 e-mail identity: %', r; END IF;

  -- 5. Case-insensitive e-mail match.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000b002', 'google', 'GUARD-Proven@Example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 5 case-insensitive match: %', r; END IF;

  -- 6. Account not in the snapshot (created after it) follows rule 2 only; documented limitation.
  r := pg_temp.try_link('00000000-0000-4000-8000-00000000b003', 'google', 'guard-admin@example.invalid');
  IF r <> 'allowed' THEN RAISE EXCEPTION 'FAIL 6 post-snapshot account: %', r; END IF;

  -- 7. Changing provider of a snapshot account's e-mail identity is rejected (UPDATE path).
  BEGIN
    UPDATE auth.identities SET provider = 'google'
     WHERE user_id = '00000000-0000-4000-8000-00000000b001' AND provider = 'email';
    RAISE EXCEPTION 'FAIL 7 provider change was allowed';
  EXCEPTION WHEN SQLSTATE 'P0001' THEN
    NULL;
  END;

  -- 8. A plain update that keeps provider and user passes.
  UPDATE auth.identities SET last_sign_in_at = now()
   WHERE user_id = '00000000-0000-4000-8000-00000000b002' AND provider = 'email';
END $$;

-- 9. API roles cannot execute the guard function or read/write the snapshot.
DO $$
BEGIN
  IF has_function_privilege('anon', 'private.guard_identity_link()', 'EXECUTE')
     OR has_function_privilege('authenticated', 'private.guard_identity_link()', 'EXECUTE') THEN
    RAISE EXCEPTION 'FAIL 9a API role can execute the guard';
  END IF;
  IF has_table_privilege('anon', 'private.guard_legacy_accounts', 'SELECT')
     OR has_table_privilege('authenticated', 'private.guard_legacy_accounts', 'SELECT')
     OR has_table_privilege('authenticated', 'private.guard_legacy_accounts', 'INSERT')
     OR has_table_privilege('authenticated', 'private.guard_legacy_accounts', 'DELETE') THEN
    RAISE EXCEPTION 'FAIL 9b API role can access the snapshot';
  END IF;
END $$;

-- 10. The trigger is attached and enabled.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger
                 WHERE tgrelid = 'auth.identities'::regclass AND tgname = 'guard_identity_link' AND tgenabled = 'O') THEN
    RAISE EXCEPTION 'FAIL 10 trigger missing or disabled';
  END IF;
END $$;

-- 11. Deleting a snapshot account removes its snapshot row (no dangling entries).
DELETE FROM auth.users WHERE id = '00000000-0000-4000-8000-00000000b001';
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM private.guard_legacy_accounts WHERE user_id = '00000000-0000-4000-8000-00000000b001') THEN
    RAISE EXCEPTION 'FAIL 11 snapshot row not removed with account';
  END IF;
END $$;

SELECT 'identity link guard: all checks passed' AS result;

ROLLBACK;
