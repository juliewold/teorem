BEGIN;

-- The public catalogue gets one bit per requested subject. The existing
-- availability check runs as the function owner, so anonymous RLS cannot turn
-- an inaccessible table into a false "empty". No titles or counts are returned.
CREATE OR REPLACE FUNCTION public.public_subject_status(p_subject_ids text[])
RETURNS TABLE (subject_id text, has_content boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT requested.id, EXISTS (SELECT 1 FROM public.public_subject_materials(requested.id))
  FROM (SELECT DISTINCT id FROM unnest(p_subject_ids) AS entry(id) WHERE id IS NOT NULL) AS requested;
$$;

REVOKE ALL ON FUNCTION public.public_subject_status(text[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_subject_status(text[]) TO anon, authenticated;

COMMIT;
