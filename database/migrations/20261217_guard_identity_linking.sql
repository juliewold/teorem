-- Guard for identity linking on auth.identities.
--
-- Supabase links an external identity (such as Google) to an existing account when the
-- provider reports a verified e-mail that matches. That linking cannot be turned off in
-- the project settings. This trigger is the server-side control: every identity insert or
-- provider/user change passes through it, for automatic and voluntary linking alike.
--
-- Rejects a non-e-mail identity when either:
--   1. the account has an e-mail identity, is confirmed, and was never sent a confirmation
--      e-mail (confirmed without proof of ownership, e.g. created before e-mail confirmation), or
--   2. the e-mail reported by the provider is not the account's own e-mail.
-- E-mail identities (sign-up, password) are never affected. Existing users keep their
-- password, data and sign-in. Nothing is changed on existing rows.
--
-- Rollback: database/rollbacks/20261217_guard_identity_linking_rollback.sql
-- Not applied to production. Apply only after review and on an approved change window.

BEGIN;

CREATE SCHEMA IF NOT EXISTS private;

CREATE OR REPLACE FUNCTION private.guard_identity_link()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  account_email text;
  legacy_unproven boolean;
BEGIN
  IF NEW.provider = 'email' THEN
    RETURN NEW;
  END IF;

  -- Updates that leave provider and user unchanged are not linking; let them through.
  IF TG_OP = 'UPDATE' AND NEW.provider IS NOT DISTINCT FROM OLD.provider
     AND NEW.user_id IS NOT DISTINCT FROM OLD.user_id THEN
    RETURN NEW;
  END IF;

  SELECT lower(u.email),
         (u.email_confirmed_at IS NOT NULL
          AND u.confirmation_sent_at IS NULL
          AND EXISTS (SELECT 1 FROM auth.identities e
                      WHERE e.user_id = u.id AND e.provider = 'email'))
    INTO account_email, legacy_unproven
    FROM auth.users u
   WHERE u.id = NEW.user_id;

  IF legacy_unproven IS TRUE THEN
    RAISE EXCEPTION 'identity_link_blocked' USING ERRCODE = 'P0001';
  END IF;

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
