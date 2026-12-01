-- Batch the existing public material check for the subject catalogue.
BEGIN;
CREATE OR REPLACE FUNCTION public.public_subject_catalog(p_subject_ids text[])
RETURNS TABLE (subject_id text)
LANGUAGE sql STABLE SET search_path = ''
AS $$
  SELECT DISTINCT requested.id
  FROM unnest(p_subject_ids) AS requested(id)
  WHERE EXISTS (SELECT 1 FROM public.public_subject_materials(requested.id));
$$;
REVOKE ALL ON FUNCTION public.public_subject_catalog(text[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_subject_catalog(text[]) TO anon, authenticated;
COMMIT;
