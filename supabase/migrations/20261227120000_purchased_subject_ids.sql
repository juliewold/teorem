-- The subjects a signed-in user has active access to through an offer. Used by Min side, so bought subjects appear
-- there whether or not the user has chosen them. It reads the grants directly, so an offer that is later unpublished
-- does not hide a subject the user has paid for.
CREATE OR REPLACE FUNCTION public.purchased_subject_ids() RETURNS text[]
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
  SELECT coalesce(array_agg(DISTINCT i.subject_id ORDER BY i.subject_id), ARRAY[]::text[])
  FROM public.content_access_grants AS g
  JOIN public.content_offer_items AS i ON i.offer_id = g.offer_id
  WHERE g.user_id = auth.uid()
    AND g.status = 'active'
    AND NOT coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false)
$$;

ALTER FUNCTION public.purchased_subject_ids() OWNER TO postgres;

REVOKE ALL ON FUNCTION public.purchased_subject_ids() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.purchased_subject_ids() TO authenticated;
