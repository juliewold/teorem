-- Restricts direct writes to topic introductions for app accounts, including administrators.
--
-- Not applied to production. Apply only after the production build with VITE_COURSE_CONTENT_EDITABLE=false
-- is live and after a separate approval. See docs/content-publishing.md, "Utrulling".
-- Not applied to the local workspace, where the editor writes directly.
--
-- topic_introductions is course content shown on the topic page. The row policies already limit writes to
-- administrators, but the grants still let an administrator write from outside the app. This migration removes
-- those grants. Reads are unchanged. Nothing in the publish functions writes this table, so content_publisher
-- keeps no write access here. Test: database/tests/20261222_restrict_topic_introduction_writes_test.sql.

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.topic_introductions FROM anon, authenticated;
