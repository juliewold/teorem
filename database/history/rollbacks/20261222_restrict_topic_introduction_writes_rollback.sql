-- Rollback for database/migrations/20261222_restrict_topic_introduction_writes.sql.
-- Restores the write grants that authenticated had before the migration. anon never had them.
-- Use it to undo the migration in a local stack. In production, run it only after a separate approval.

GRANT INSERT, UPDATE, DELETE ON public.topic_introductions TO authenticated;
