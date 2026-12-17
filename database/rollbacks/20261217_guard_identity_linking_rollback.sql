-- Removes the identity-linking guard added by database/migrations/20261217_guard_identity_linking.sql.
-- Use only if the guard causes a regression that cannot be fixed forward. Removing it reopens
-- automatic linking for the accounts it blocks. The private schema is kept (it may hold other objects).
BEGIN;

DROP TRIGGER IF EXISTS guard_identity_link ON auth.identities;
DROP FUNCTION IF EXISTS private.guard_identity_link();
DROP TABLE IF EXISTS private.guard_legacy_accounts;

COMMIT;
