-- Access state for the pages of one subject. The server decides which lectures are locked for the caller, which lectures
-- are free, and which offers the caller can still buy. The browser only shows the answer.
-- Both functions answer for any subject; they contain no subject-specific rules.

-- For each requested item key: whether it is locked for the caller, and whether a published free offer covers it.
-- Locked means an offer covers the item and the caller has no access to it. Admins and holders of a grant have access.
CREATE OR REPLACE FUNCTION public.subject_access_state(p_subject_id text, p_feature_id text, p_item_ids text[])
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO ''
AS $$
  SELECT jsonb_build_object(
    'locked', coalesce(jsonb_agg(k.item_id) FILTER (WHERE k.gated AND NOT k.entitled), '[]'::jsonb),
    'free', coalesce(jsonb_agg(k.item_id) FILTER (WHERE k.free_sample), '[]'::jsonb)
  )
  FROM (
    SELECT
      item.item_id,
      study_access.item_is_gated(p_subject_id, p_feature_id, item.item_id) AS gated,
      study_access.has_item_offer(p_subject_id, p_feature_id, item.item_id) AS entitled,
      EXISTS (
        SELECT 1
        FROM public.content_offer_items AS i
        JOIN public.content_offers AS o ON o.id = i.offer_id
        WHERE i.subject_id = p_subject_id
          AND (i.feature_id IS NULL OR i.feature_id = p_feature_id)
          AND (i.item_id IS NULL OR i.item_id = item.item_id)
          AND o.is_published
          AND o.price_ore = 0
      ) AS free_sample
    FROM unnest(coalesce(p_item_ids, ARRAY[]::text[])) AS item(item_id)
  ) AS k
$$;

-- The published offers of a subject. Each offer lists its items, and for each item whether the caller has it.
-- owned is true when the caller has every item, so the page can stop asking them to buy it.
CREATE OR REPLACE FUNCTION public.subject_offers(p_subject_id text)
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO ''
AS $$
  SELECT coalesce(jsonb_agg(
    jsonb_build_object(
      'id', o.id,
      'title', o.title,
      'description', o.description,
      'price_ore', o.price_ore,
      'owned', NOT EXISTS (
        SELECT 1
        FROM public.content_offer_items AS i
        WHERE i.offer_id = o.id
          AND i.subject_id = p_subject_id
          AND NOT study_access.has_item_offer(p_subject_id, i.feature_id, i.item_id)
      ),
      'items', (
        SELECT coalesce(jsonb_agg(
          jsonb_build_object(
            'feature_id', i.feature_id,
            'item_id', i.item_id,
            'unlocked', study_access.has_item_offer(p_subject_id, i.feature_id, i.item_id)
          ) ORDER BY i.feature_id, i.item_id
        ), '[]'::jsonb)
        FROM public.content_offer_items AS i
        WHERE i.offer_id = o.id AND i.subject_id = p_subject_id
      )
    ) ORDER BY o.sort_order, o.id
  ), '[]'::jsonb)
  FROM public.content_offers AS o
  WHERE o.is_published
    AND EXISTS (
      SELECT 1 FROM public.content_offer_items AS i
      WHERE i.offer_id = o.id AND i.subject_id = p_subject_id
    )
$$;

REVOKE ALL ON FUNCTION public.subject_access_state(text, text, text[]), public.subject_offers(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.subject_access_state(text, text, text[]), public.subject_offers(text) TO anon, authenticated;
