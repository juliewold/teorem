-- Run before schema.sql, in the same transaction.
-- A new Supabase project gives anon and authenticated full rights on every new table and function in public.
-- schema.sql only lists the rights Teorem wants, so the automatic ones must be off first. Otherwise the
-- restored system is more open than the original. schema.sql sets Teorem's own defaults at the end.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated, service_role;
