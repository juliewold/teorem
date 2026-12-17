-- Guard for identity linking on auth.identities.
--
-- Supabase links an external identity (such as Google) to an existing account when the
-- provider reports a verified e-mail that matches. That linking cannot be turned off in
-- the project settings. This trigger is the server-side control: every identity insert, and
-- every change of provider or user, passes through it, for automatic and voluntary linking alike.
--
-- A non-e-mail identity is rejected when either:
--   1. the account is in private.guard_legacy_accounts. That list is a snapshot taken once,
--      below, of accounts that are confirmed but were never sent a confirmation e-mail
--      (created before e-mail confirmation existed, so ownership of the address was never
--      proven). Later accounts are not in the list.
--   2. the e-mail reported by the provider differs from the account's e-mail (case-insensitive).
--
-- E-mail identities (sign-up, password) are never affected. Existing rows are not changed,
-- so existing users keep their password, data and sign-in. No account IDs are written to the
-- repository; the snapshot exists only in the private schema of the database.
--
-- Rollback: database/rollbacks/20261217_guard_identity_linking_rollback.sql
-- Not applied to production. Apply only after review, in an approved window, after the
-- read-only check described in docs/auth-google-oauth-setup.md.

BEGIN;

CREATE SCHEMA IF NOT EXISTS private;

CREATE TABLE IF NOT EXISTS private.guard_legacy_accounts (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  snapshot_at timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON private.guard_legacy_accounts FROM PUBLIC, anon, authenticated;
ALTER TABLE private.guard_legacy_accounts ENABLE ROW LEVEL SECURITY;

-- One-time snapshot. Runs once, when this migration is applied.
INSERT INTO private.guard_legacy_accounts (user_id)
SELECT u.id
  FROM auth.users u
 WHERE u.email_confirmed_at IS NOT NULL
   AND u.confirmation_sent_at IS NULL
   AND EXISTS (SELECT 1 FROM auth.identities e WHERE e.user_id = u.id AND e.provider = 'email')
ON CONFLICT (user_id) DO NOTHING;

CREATE OR REPLACE FUNCTION private.guard_identity_link()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  account_email text;
BEGIN
  IF NEW.provider = 'email' THEN
    RETURN NEW;
  END IF;

  -- Updates that leave provider and user unchanged are not linking; let them through.
  IF TG_OP = 'UPDATE' AND NEW.provider IS NOT DISTINCT FROM OLD.provider
     AND NEW.user_id IS NOT DISTINCT FROM OLD.user_id THEN
    RETURN NEW;
  END IF;

  IF EXISTS (SELECT 1 FROM private.guard_legacy_accounts l WHERE l.user_id = NEW.user_id) THEN
    RAISE EXCEPTION 'identity_link_blocked' USING ERRCODE = 'P0001';
  END IF;

  SELECT lower(u.email) INTO account_email FROM auth.users u WHERE u.id = NEW.user_id;

  IF lower(coalesce(NEW.identity_data->>'email', '')) IS DISTINCT FROM account_email THEN
    RAISE EXCEPTION 'identity_email_mismatch' USING ERRCODE = 'P0001';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.guard_identity_link() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS guard_identity_link ON auth.identities;
CREATE TRIGGER guard_identity_link
  BEFORE INSERT OR UPDATE OF user_id, provider ON auth.identities
  FOR EACH ROW EXECUTE FUNCTION private.guard_identity_link();

COMMIT;
