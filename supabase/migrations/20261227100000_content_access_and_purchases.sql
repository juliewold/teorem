-- Paid content, one access model for every subject.
-- A content offer names the content it unlocks: a whole subject, one feature of a subject, one lecture, or a set of these.
-- Access exists only as an active row in content_access_grants, one per user and offer. Each row has its own source, so a
-- refund removes only the grant from its purchase. Publication is unchanged: an offer never gives access to unpublished
-- content, because study_access.can_read_feature still requires the subject and feature to be published.
-- Stripe events are applied by process_stripe_event in one transaction: if anything fails, the event is not recorded
-- and Stripe retries it.

-- ---------------------------------------------------------------- tables

CREATE TABLE public.content_offers (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]{3,80}$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  description text NOT NULL DEFAULT '' CHECK (char_length(description) <= 2000),
  -- 0 means free. A free offer still requires a signed-in user, see study_access.has_item_offer.
  price_ore integer NOT NULL CHECK (price_ore >= 0),
  currency text NOT NULL DEFAULT 'nok' CHECK (currency = 'nok'),
  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- What an offer unlocks. item_id is a lecture key and needs a feature. A NULL feature or item means "all of it".
CREATE TABLE public.content_offer_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  offer_id text NOT NULL REFERENCES public.content_offers (id) ON DELETE CASCADE,
  subject_id text NOT NULL CHECK (char_length(subject_id) BETWEEN 1 AND 60),
  feature_id text CHECK (feature_id IS NULL OR char_length(feature_id) BETWEEN 1 AND 60),
  item_id text CHECK (item_id IS NULL OR char_length(item_id) BETWEEN 1 AND 60),
  CHECK (item_id IS NULL OR feature_id IS NOT NULL),
  UNIQUE NULLS NOT DISTINCT (offer_id, subject_id, feature_id, item_id)
);

-- PROVISIONAL: purchase rows are deleted with the account (see account_deletion_targets below). This is not a final
-- decision. Whether purchase history must be kept for bookkeeping is still open, and it must be settled before launch.
-- Stripe keeps its own payment record regardless of what is stored here.
CREATE TABLE public.purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  offer_id text NOT NULL REFERENCES public.content_offers (id),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'paid', 'failed', 'expired', 'refunded', 'review')),
  amount_ore integer NOT NULL CHECK (amount_ore > 0),
  currency text NOT NULL DEFAULT 'nok' CHECK (currency = 'nok'),
  stripe_checkout_session_id text UNIQUE,
  stripe_payment_intent_id text UNIQUE,
  review_reason text CHECK (char_length(review_reason) <= 200),
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz,
  refunded_at timestamptz
);

-- One row per user, offer and source. Sources: a purchase, an administrator's manual grant, a future package.
CREATE TABLE public.content_access_grants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  offer_id text NOT NULL REFERENCES public.content_offers (id),
  source_type text NOT NULL CHECK (source_type IN ('purchase', 'manual', 'package')),
  source_id text NOT NULL CHECK (char_length(source_id) BETWEEN 1 AND 100),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  note text CHECK (char_length(note) <= 300),
  -- No foreign key: a deleted administrator must not block deletion. The value is only a record of who granted it.
  granted_by uuid,
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  UNIQUE (user_id, offer_id, source_type, source_id)
);

-- Lecture modules that are not sent as public files. The build uploads them; only study_access.can_read_item decides who gets them.
CREATE TABLE public.protected_modules (
  subject_id text NOT NULL CHECK (char_length(subject_id) BETWEEN 1 AND 60),
  feature_id text NOT NULL CHECK (char_length(feature_id) BETWEEN 1 AND 60),
  item_id text NOT NULL CHECK (char_length(item_id) BETWEEN 1 AND 60),
  source text NOT NULL CHECK (char_length(source) BETWEEN 1 AND 5000000),
  source_sha256 text NOT NULL CHECK (source_sha256 ~ '^[0-9a-f]{64}$'),
  built_at timestamptz NOT NULL DEFAULT now(),
  -- '' is the module itself. Any other name is shared code that the module imports, stored under its chunk file name.
  part text NOT NULL DEFAULT '' CHECK (char_length(part) <= 160),
  PRIMARY KEY (subject_id, feature_id, item_id, part)
);

-- Stripe event IDs that have been applied. Written in the same transaction as the change they describe.
CREATE TABLE public.payment_events (
  id text PRIMARY KEY CHECK (id ~ '^evt_[A-Za-z0-9]{1,100}$'),
  type text NOT NULL CHECK (char_length(type) BETWEEN 1 AND 100),
  result text NOT NULL CHECK (char_length(result) BETWEEN 1 AND 100),
  processed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX content_offer_items_offer_idx ON public.content_offer_items (offer_id);
CREATE INDEX content_access_grants_source_idx ON public.content_access_grants (source_type, source_id);
CREATE INDEX content_access_grants_offer_idx ON public.content_access_grants (offer_id);
CREATE INDEX purchases_user_idx ON public.purchases (user_id);
CREATE INDEX purchases_offer_idx ON public.purchases (offer_id);

ALTER TABLE public.content_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_offer_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_access_grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.protected_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------- privileges

REVOKE ALL ON public.content_offers, public.content_offer_items, public.purchases, public.content_access_grants,
  public.protected_modules, public.payment_events FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.content_offers, public.content_offer_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.content_offers, public.content_offer_items TO authenticated;
GRANT SELECT ON public.purchases, public.content_access_grants TO authenticated;
GRANT ALL ON public.content_offers, public.content_offer_items, public.purchases, public.content_access_grants,
  public.protected_modules, public.payment_events TO service_role;

-- ---------------------------------------------------------------- row level security

-- Offers and what they unlock are public catalogue information, like the subject list. Only administrators see drafts.
CREATE POLICY content_offers_read ON public.content_offers FOR SELECT TO anon, authenticated
  USING (is_published OR public.can_manage_note_folders());
CREATE POLICY content_offers_admin_write ON public.content_offers FOR ALL TO authenticated
  USING (public.can_manage_note_folders()) WITH CHECK (public.can_manage_note_folders());

CREATE POLICY content_offer_items_read ON public.content_offer_items FOR SELECT TO anon, authenticated
  USING (
    public.can_manage_note_folders()
    OR EXISTS (SELECT 1 FROM public.content_offers AS o WHERE o.id = content_offer_items.offer_id AND o.is_published)
  );
CREATE POLICY content_offer_items_admin_write ON public.content_offer_items FOR ALL TO authenticated
  USING (public.can_manage_note_folders()) WITH CHECK (public.can_manage_note_folders());

CREATE POLICY purchases_read_own ON public.purchases FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.can_manage_note_folders());

CREATE POLICY content_access_grants_read_own ON public.content_access_grants FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.can_manage_note_folders());

-- ---------------------------------------------------------------- access decision

-- True when any offer names this content, published or not. A draft offer therefore locks the content instead of opening it.
-- Feature NULL or item NULL means "all of it" at that level.
-- A NULL p_item_id matches only offers for the whole feature, so a lecture offer does not gate the whole feature.
CREATE OR REPLACE FUNCTION study_access.item_is_gated(p_subject_id text, p_feature_id text, p_item_id text) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.content_offer_items AS i
    WHERE i.subject_id = p_subject_id
      AND (i.feature_id IS NULL OR i.feature_id = p_feature_id)
      AND (i.item_id IS NULL OR i.item_id = p_item_id)
  )
$$;

ALTER FUNCTION study_access.item_is_gated(text, text, text) OWNER TO postgres;

-- True when the signed-in user may use a covering offer: a published free offer, or an active grant (kept even if the offer is later unpublished).
CREATE OR REPLACE FUNCTION study_access.has_item_offer(p_subject_id text, p_feature_id text, p_item_id text) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
  SELECT public.can_manage_note_folders()
    OR (
      auth.uid() IS NOT NULL
      AND NOT coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false)
      AND EXISTS (
        SELECT 1 FROM public.content_offer_items AS i
        JOIN public.content_offers AS o ON o.id = i.offer_id
        WHERE i.subject_id = p_subject_id
          AND (i.feature_id IS NULL OR i.feature_id = p_feature_id)
          AND (i.item_id IS NULL OR i.item_id = p_item_id)
          AND (
            (o.price_ore = 0 AND o.is_published)
            OR EXISTS (
              SELECT 1 FROM public.content_access_grants AS g
              WHERE g.offer_id = o.id AND g.user_id = auth.uid() AND g.status = 'active'
            )
          )
      )
    )
$$;

ALTER FUNCTION study_access.has_item_offer(text, text, text) OWNER TO postgres;

-- The existing rule (signed in, subject and feature published) plus the offers that gate the whole feature.
CREATE OR REPLACE FUNCTION "study_access"."can_read_feature"("p_subject_id" "text", "p_feature_id" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT study_access.can_read_subject(p_subject_id)
    AND (
      public.can_manage_note_folders()
      OR (
        EXISTS (
          SELECT 1 FROM public.subject_feature_publications AS f
          WHERE f.subject_id = p_subject_id AND f.feature_id = p_feature_id AND f.is_published
        )
        AND (
          NOT study_access.item_is_gated(p_subject_id, p_feature_id, NULL)
          OR study_access.has_item_offer(p_subject_id, p_feature_id, NULL)
        )
      )
    )
$$;

ALTER FUNCTION "study_access"."can_read_feature"("p_subject_id" "text", "p_feature_id" "text") OWNER TO "postgres";

-- One lecture. Content that no offer names is readable exactly as before; named content needs an entitlement.
CREATE OR REPLACE FUNCTION study_access.can_read_item(p_subject_id text, p_feature_id text, p_item_id text) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
  SELECT study_access.can_read_feature(p_subject_id, p_feature_id)
    AND (
      public.can_manage_note_folders()
      OR NOT study_access.item_is_gated(p_subject_id, p_feature_id, p_item_id)
      OR study_access.has_item_offer(p_subject_id, p_feature_id, p_item_id)
    )
$$;

ALTER FUNCTION study_access.can_read_item(text, text, text) OWNER TO postgres;

-- The only way a client gets a protected lecture module. Anything else is denied with CONTENT_ACCESS_DENIED.
CREATE OR REPLACE FUNCTION public.get_protected_module(p_subject_id text, p_feature_id text, p_item_id text) RETURNS text
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
DECLARE
  v_source text;
BEGIN
  IF NOT study_access.can_read_item(p_subject_id, p_feature_id, p_item_id) THEN
    RAISE EXCEPTION 'CONTENT_ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  SELECT m.source INTO v_source FROM public.protected_modules AS m
  WHERE m.subject_id = p_subject_id AND m.feature_id = p_feature_id AND m.item_id = p_item_id AND m.part = '';
  IF v_source IS NULL THEN
    RAISE EXCEPTION 'MODULE_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
  RETURN v_source;
END;
$$;

ALTER FUNCTION public.get_protected_module(text, text, text) OWNER TO postgres;

-- The shared code of a protected module, as name to source. Gated exactly like the module itself.
CREATE OR REPLACE FUNCTION public.get_protected_parts(p_subject_id text, p_feature_id text, p_item_id text) RETURNS jsonb
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
BEGIN
  IF NOT study_access.can_read_item(p_subject_id, p_feature_id, p_item_id) THEN
    RAISE EXCEPTION 'CONTENT_ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  RETURN coalesce((
    SELECT jsonb_object_agg(m.part, m.source) FROM public.protected_modules AS m
    WHERE m.subject_id = p_subject_id AND m.feature_id = p_feature_id AND m.item_id = p_item_id AND m.part <> ''
  ), '{}'::jsonb);
END;
$$;

ALTER FUNCTION public.get_protected_parts(text, text, text) OWNER TO postgres;

-- ---------------------------------------------------------------- administrator functions

CREATE OR REPLACE FUNCTION public.admin_grant_offer_access(p_username text, p_offer_id text, p_note text)
  RETURNS uuid
  LANGUAGE plpgsql SECURITY DEFINER
  SET search_path TO ''
  AS $$
DECLARE
  v_user uuid;
  v_id uuid;
BEGIN
  IF NOT public.can_manage_note_folders() THEN
    RAISE EXCEPTION 'NOT_ADMIN' USING ERRCODE = '42501';
  END IF;
  SELECT p.id INTO v_user FROM public.profiles AS p WHERE p.username = lower(trim(p_username));
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'USER_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.content_offers AS o WHERE o.id = p_offer_id) THEN
    RAISE EXCEPTION 'OFFER_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
  INSERT INTO public.content_access_grants (user_id, offer_id, source_type, source_id, status, note, granted_by)
  VALUES (v_user, p_offer_id, 'manual', 'admin', 'active', NULLIF(trim(p_note), ''), auth.uid())
  ON CONFLICT (user_id, offer_id, source_type, source_id)
  DO UPDATE SET status = 'active', revoked_at = NULL, note = EXCLUDED.note,
                granted_by = EXCLUDED.granted_by, granted_at = now()
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

-- Only manual grants can be revoked here. Purchases end through refunds, so no admin action can remove a paid grant by mistake.
CREATE OR REPLACE FUNCTION public.admin_revoke_offer_access(p_grant_id uuid) RETURNS void
  LANGUAGE plpgsql SECURITY DEFINER
  SET search_path TO ''
  AS $$
BEGIN
  IF NOT public.can_manage_note_folders() THEN
    RAISE EXCEPTION 'NOT_ADMIN' USING ERRCODE = '42501';
  END IF;
  UPDATE public.content_access_grants SET status = 'revoked', revoked_at = now()
  WHERE id = p_grant_id AND source_type = 'manual';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'GRANT_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_list_offer_grants(p_offer_id text)
  RETURNS TABLE (id uuid, username text, source_type text, status text, note text, granted_at timestamptz)
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
BEGIN
  IF NOT public.can_manage_note_folders() THEN
    RAISE EXCEPTION 'NOT_ADMIN' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
    SELECT g.id, p.username, g.source_type, g.status, g.note, g.granted_at
    FROM public.content_access_grants AS g
    LEFT JOIN public.profiles AS p ON p.id = g.user_id
    WHERE g.offer_id = p_offer_id
    ORDER BY g.granted_at DESC;
END;
$$;

-- ---------------------------------------------------------------- Stripe events

-- Applies one verified Stripe event. Runs as one transaction: a raised error rolls back the event record too,
-- so the event stays unprocessed and Stripe redelivers it. Returns the outcome.
CREATE OR REPLACE FUNCTION public.process_stripe_event(p_event jsonb) RETURNS text
  LANGUAGE plpgsql SECURITY DEFINER
  SET search_path TO ''
  AS $$
DECLARE
  v_event_id text := p_event->>'id';
  v_type text := p_event->>'type';
  v_object jsonb := p_event->'data'->'object';
  v_purchase public.purchases%ROWTYPE;
  v_result text;
  v_rows integer;
BEGIN
  IF v_event_id IS NULL OR v_event_id !~ '^evt_[A-Za-z0-9]{1,100}$' OR v_type IS NULL
     OR jsonb_typeof(v_object) IS DISTINCT FROM 'object' THEN
    RAISE EXCEPTION 'INVALID_EVENT' USING ERRCODE = '22023';
  END IF;
  -- This phase is test mode only. Live events are refused here as well as in the Edge Function.
  IF COALESCE((p_event->>'livemode')::boolean, true) THEN
    RAISE EXCEPTION 'LIVEMODE_REJECTED' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.payment_events (id, type, result) VALUES (v_event_id, v_type, 'processing')
  ON CONFLICT (id) DO NOTHING;
  IF NOT FOUND THEN
    RETURN 'duplicate';
  END IF;

  IF v_type IN ('checkout.session.completed', 'checkout.session.async_payment_succeeded') THEN
    -- Look up by session ID, then by the purchase ID sent as client_reference_id. The second path covers a
    -- session that was created before its ID was saved on the purchase.
    SELECT * INTO v_purchase FROM public.purchases AS p
    WHERE p.stripe_checkout_session_id = v_object->>'id' FOR UPDATE;
    IF NOT FOUND AND (v_object->>'client_reference_id') ~* '^[0-9a-f-]{36}$' THEN
      SELECT * INTO v_purchase FROM public.purchases AS p
      WHERE p.id = (v_object->>'client_reference_id')::uuid FOR UPDATE;
    END IF;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'PURCHASE_NOT_FOUND' USING ERRCODE = 'P0002';
    END IF;

    -- Link the Stripe IDs on every outcome, so a later refund can find this purchase even when it is in review.
    UPDATE public.purchases SET
      stripe_checkout_session_id = COALESCE(stripe_checkout_session_id, v_object->>'id'),
      stripe_payment_intent_id = COALESCE(stripe_payment_intent_id, v_object->>'payment_intent')
    WHERE id = v_purchase.id;

    IF v_object->>'payment_status' IS DISTINCT FROM 'paid' THEN
      v_result := 'waiting_for_payment';
    ELSIF v_purchase.status = 'refunded' THEN
      -- A late completion event must not give back access that a refund has already removed.
      v_result := 'ignored_refunded';
    ELSIF (v_object->>'amount_total')::integer IS DISTINCT FROM v_purchase.amount_ore
       OR v_object->>'currency' IS DISTINCT FROM v_purchase.currency THEN
      UPDATE public.purchases SET status = 'review', review_reason = 'AMOUNT_MISMATCH'
      WHERE id = v_purchase.id;
      v_result := 'review';
    ELSIF EXISTS (
      -- The user already has access from another source. The payment is kept for review, not granted twice.
      SELECT 1 FROM public.content_access_grants AS g
      WHERE g.user_id = v_purchase.user_id AND g.offer_id = v_purchase.offer_id AND g.status = 'active'
        AND NOT (g.source_type = 'purchase' AND g.source_id = v_purchase.id::text)
    ) THEN
      UPDATE public.purchases SET status = 'review', review_reason = 'ALREADY_OWNED'
      WHERE id = v_purchase.id;
      v_result := 'review';
    ELSE
      UPDATE public.purchases SET status = 'paid', paid_at = COALESCE(paid_at, now())
      WHERE id = v_purchase.id;
      IF v_purchase.user_id IS NOT NULL THEN
        INSERT INTO public.content_access_grants (user_id, offer_id, source_type, source_id, status)
        VALUES (v_purchase.user_id, v_purchase.offer_id, 'purchase', v_purchase.id::text, 'active')
        ON CONFLICT (user_id, offer_id, source_type, source_id)
        DO UPDATE SET status = 'active', revoked_at = NULL;
      END IF;
      v_result := 'granted';
    END IF;

  ELSIF v_type IN ('checkout.session.async_payment_failed', 'checkout.session.expired') THEN
    UPDATE public.purchases SET status = CASE WHEN v_type = 'checkout.session.expired' THEN 'expired' ELSE 'failed' END
    WHERE stripe_checkout_session_id = v_object->>'id' AND status = 'pending';
    GET DIAGNOSTICS v_rows = ROW_COUNT;
    IF v_rows = 0 AND NOT EXISTS (SELECT 1 FROM public.purchases WHERE stripe_checkout_session_id = v_object->>'id') THEN
      RAISE EXCEPTION 'PURCHASE_NOT_FOUND' USING ERRCODE = 'P0002';
    END IF;
    v_result := CASE WHEN v_rows = 1 THEN 'updated' ELSE 'no_change' END;

  ELSIF v_type = 'charge.refunded' THEN
    SELECT * INTO v_purchase FROM public.purchases AS p
    WHERE p.stripe_payment_intent_id = v_object->>'payment_intent' FOR UPDATE;
    IF NOT FOUND THEN
      -- The purchase is not linked yet (the completion event has not arrived). Raising makes Stripe retry later.
      RAISE EXCEPTION 'PURCHASE_NOT_FOUND' USING ERRCODE = 'P0002';
    END IF;
    IF (v_object->>'refunded')::boolean IS TRUE THEN
      UPDATE public.purchases SET status = 'refunded', refunded_at = now() WHERE id = v_purchase.id;
      -- Only the grant from this purchase is removed. Manual grants and other purchases stay.
      UPDATE public.content_access_grants SET status = 'revoked', revoked_at = now()
      WHERE source_type = 'purchase' AND source_id = v_purchase.id::text AND status = 'active';
      v_result := 'refunded';
    ELSE
      UPDATE public.purchases SET review_reason = 'PARTIAL_REFUND' WHERE id = v_purchase.id;
      v_result := 'partial_refund';
    END IF;

  ELSE
    v_result := 'ignored';
  END IF;

  UPDATE public.payment_events SET result = v_result WHERE id = v_event_id;
  RETURN v_result;
END;
$$;

-- ---------------------------------------------------------------- execute grants

REVOKE ALL ON FUNCTION study_access.item_is_gated(text, text, text), study_access.has_item_offer(text, text, text),
  study_access.can_read_item(text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_protected_module(text, text, text), public.admin_grant_offer_access(text, text, text),
  public.admin_revoke_offer_access(uuid), public.admin_list_offer_grants(text), public.process_stripe_event(jsonb)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_protected_module(text, text, text), public.get_protected_parts(text, text, text), public.admin_grant_offer_access(text, text, text),
  public.admin_revoke_offer_access(uuid), public.admin_list_offer_grants(text) TO authenticated;
REVOKE ALL ON FUNCTION public.process_stripe_event(jsonb) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.process_stripe_event(jsonb) TO service_role;

-- ---------------------------------------------------------------- account deletion

-- Both tables hold personal data about one user and are deleted with the account. The check in
-- account_deletion_preflight requires every table with a user link to be listed here.
CREATE OR REPLACE FUNCTION "public"."account_deletion_targets"() RETURNS TABLE("table_name" "text", "owner_column" "text")
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
 VALUES ('favorites','user_id'), ('progress','user_id'),
        ('book_progress','user_id'), ('book_task_progress','user_id'),
        ('exam_task_progress','user_id'), ('semester_subjects','user_id'),
        ('practice_sessions','user_id'), ('practice_active_sessions','user_id'),
        ('flashcard_progress','user_id'), ('exam_bank_progress','user_id'),
        ('exam_attempts','user_id'), ('exam_attempt_tasks','user_id'),
        ('exam_attempt_answers','user_id'),
        ('private_note_folders','user_id'), ('private_notes','user_id'),
        ('content_access_grants','user_id'), ('purchases','user_id'),
        ('profiles','id')
 UNION ALL
 SELECT 'calendar_events','user_id' WHERE EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute
   WHERE attrelid = pg_catalog.to_regclass('public.calendar_events')
     AND attname = 'user_id' AND NOT attisdropped
 );
$$;

ALTER FUNCTION "public"."account_deletion_targets"() OWNER TO "postgres";
