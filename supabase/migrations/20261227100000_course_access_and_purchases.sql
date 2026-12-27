-- Paid courses: one access model for purchases, manual grants and later course packages.
-- Access exists only as an active row in course_access_grants. Each row has its own source, so a refund
-- removes only the grant from that purchase. Stripe events are applied by process_stripe_event in one
-- transaction: if anything fails, the event is not recorded and Stripe retries it.

-- ---------------------------------------------------------------- tables

CREATE TABLE public.courses (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]{3,60}$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  description text NOT NULL DEFAULT '' CHECK (char_length(description) <= 2000),
  price_ore integer NOT NULL CHECK (price_ore >= 0),
  currency text NOT NULL DEFAULT 'nok' CHECK (currency = 'nok'),
  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- The body is protected by column privileges: clients may read id, title and sort_order only.
CREATE TABLE public.course_lessons (
  course_id text NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  id text NOT NULL CHECK (id ~ '^[a-z0-9-]{1,60}$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  body text NOT NULL CHECK (char_length(body) <= 50000),
  sort_order integer NOT NULL DEFAULT 0,
  PRIMARY KEY (course_id, id)
);

-- PROVISIONAL: purchase rows are deleted with the account (see account_deletion_targets below). This is not a final
-- decision. Whether purchase history must be kept for bookkeeping is still open, and it must be settled before launch.
-- Stripe keeps its own payment record regardless of what is stored here.
CREATE TABLE public.purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  course_id text NOT NULL REFERENCES public.courses (id),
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

-- One row per user, course and source. Sources: a purchase, an administrator's manual grant, a future package.
CREATE TABLE public.course_access_grants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  course_id text NOT NULL REFERENCES public.courses (id),
  source_type text NOT NULL CHECK (source_type IN ('purchase', 'manual', 'package')),
  source_id text NOT NULL CHECK (char_length(source_id) BETWEEN 1 AND 100),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  note text CHECK (char_length(note) <= 300),
  -- No foreign key: a deleted administrator must not block deletion. The value is only a record of who granted it.
  granted_by uuid,
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  UNIQUE (user_id, course_id, source_type, source_id)
);

CREATE INDEX course_access_grants_source_idx ON public.course_access_grants (source_type, source_id);
CREATE INDEX course_access_grants_course_idx ON public.course_access_grants (course_id);
CREATE INDEX purchases_user_idx ON public.purchases (user_id);
CREATE INDEX purchases_course_idx ON public.purchases (course_id);

-- Stripe event IDs that have been applied. Written in the same transaction as the change they describe.
CREATE TABLE public.payment_events (
  id text PRIMARY KEY CHECK (id ~ '^evt_[A-Za-z0-9]{1,100}$'),
  type text NOT NULL CHECK (char_length(type) BETWEEN 1 AND 100),
  result text NOT NULL CHECK (char_length(result) BETWEEN 1 AND 100),
  processed_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_access_grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------- privileges

REVOKE ALL ON public.courses, public.course_lessons, public.purchases, public.course_access_grants, public.payment_events
  FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.courses TO anon, authenticated;
GRANT SELECT (course_id, id, title, sort_order) ON public.course_lessons TO anon, authenticated;
GRANT SELECT ON public.purchases, public.course_access_grants TO authenticated;
GRANT ALL ON public.courses, public.course_lessons, public.purchases, public.course_access_grants, public.payment_events
  TO service_role;

-- ---------------------------------------------------------------- row level security

CREATE POLICY courses_read ON public.courses FOR SELECT TO anon, authenticated
  USING (is_published OR public.can_manage_note_folders());

CREATE POLICY course_lessons_read ON public.course_lessons FOR SELECT TO anon, authenticated
  USING (EXISTS (SELECT 1 FROM public.courses AS c WHERE c.id = course_lessons.course_id AND c.is_published));

CREATE POLICY purchases_read_own ON public.purchases FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.can_manage_note_folders());

CREATE POLICY course_access_grants_read_own ON public.course_access_grants FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.can_manage_note_folders());

-- ---------------------------------------------------------------- access decision

CREATE OR REPLACE FUNCTION study_access.has_course_access(p_course_id text) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
  SELECT public.can_manage_note_folders()
    OR EXISTS (
      SELECT 1 FROM public.courses AS c
      WHERE c.id = p_course_id
        AND c.is_published
        AND (
          (c.price_ore = 0 AND auth.uid() IS NOT NULL)
          OR EXISTS (
            SELECT 1 FROM public.course_access_grants AS g
            WHERE g.course_id = c.id AND g.user_id = auth.uid() AND g.status = 'active'
          )
        )
    )
$$;

ALTER FUNCTION study_access.has_course_access(text) OWNER TO postgres;

CREATE OR REPLACE FUNCTION public.has_course_access(p_course_id text) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$ SELECT study_access.has_course_access(p_course_id) $$;

ALTER FUNCTION public.has_course_access(text) OWNER TO postgres;

-- Lesson body. The only way a client reads it; anything else is denied with COURSE_ACCESS_DENIED.
CREATE OR REPLACE FUNCTION public.get_course_lesson(p_course_id text, p_lesson_id text)
  RETURNS TABLE (title text, body text)
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path TO ''
  AS $$
BEGIN
  IF NOT study_access.has_course_access(p_course_id) THEN
    RAISE EXCEPTION 'COURSE_ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
    SELECT l.title, l.body FROM public.course_lessons AS l
    WHERE l.course_id = p_course_id AND l.id = p_lesson_id;
END;
$$;

ALTER FUNCTION public.get_course_lesson(text, text) OWNER TO postgres;

-- ---------------------------------------------------------------- administrator functions

CREATE OR REPLACE FUNCTION public.admin_grant_course_access(p_username text, p_course_id text, p_note text)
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
  IF NOT EXISTS (SELECT 1 FROM public.courses AS c WHERE c.id = p_course_id) THEN
    RAISE EXCEPTION 'COURSE_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
  INSERT INTO public.course_access_grants (user_id, course_id, source_type, source_id, status, note, granted_by)
  VALUES (v_user, p_course_id, 'manual', 'admin', 'active', NULLIF(trim(p_note), ''), auth.uid())
  ON CONFLICT (user_id, course_id, source_type, source_id)
  DO UPDATE SET status = 'active', revoked_at = NULL, note = EXCLUDED.note,
                granted_by = EXCLUDED.granted_by, granted_at = now()
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

-- Only manual grants can be revoked here. Purchases end through refunds, so no admin action can remove a paid grant by mistake.
CREATE OR REPLACE FUNCTION public.admin_revoke_course_access(p_grant_id uuid) RETURNS void
  LANGUAGE plpgsql SECURITY DEFINER
  SET search_path TO ''
  AS $$
BEGIN
  IF NOT public.can_manage_note_folders() THEN
    RAISE EXCEPTION 'NOT_ADMIN' USING ERRCODE = '42501';
  END IF;
  UPDATE public.course_access_grants SET status = 'revoked', revoked_at = now()
  WHERE id = p_grant_id AND source_type = 'manual';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'GRANT_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_list_course_grants(p_course_id text)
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
    FROM public.course_access_grants AS g
    LEFT JOIN public.profiles AS p ON p.id = g.user_id
    WHERE g.course_id = p_course_id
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
    ELSE
      UPDATE public.purchases SET
        status = 'paid',
        stripe_checkout_session_id = COALESCE(stripe_checkout_session_id, v_object->>'id'),
        stripe_payment_intent_id = COALESCE(v_object->>'payment_intent', stripe_payment_intent_id),
        paid_at = COALESCE(paid_at, now())
      WHERE id = v_purchase.id;
      IF v_purchase.user_id IS NOT NULL THEN
        INSERT INTO public.course_access_grants (user_id, course_id, source_type, source_id, status)
        VALUES (v_purchase.user_id, v_purchase.course_id, 'purchase', v_purchase.id::text, 'active')
        ON CONFLICT (user_id, course_id, source_type, source_id)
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
      UPDATE public.course_access_grants SET status = 'revoked', revoked_at = now()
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

REVOKE ALL ON FUNCTION study_access.has_course_access(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_course_access(text), public.get_course_lesson(text, text),
  public.admin_grant_course_access(text, text, text), public.admin_revoke_course_access(uuid),
  public.admin_list_course_grants(text), public.process_stripe_event(jsonb)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_course_access(text), public.get_course_lesson(text, text),
  public.admin_grant_course_access(text, text, text), public.admin_revoke_course_access(uuid),
  public.admin_list_course_grants(text) TO authenticated;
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
        ('course_access_grants','user_id'), ('purchases','user_id'),
        ('profiles','id')
 UNION ALL
 SELECT 'calendar_events','user_id' WHERE EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute
   WHERE attrelid = pg_catalog.to_regclass('public.calendar_events')
     AND attname = 'user_id' AND NOT attisdropped
 );
$$;

ALTER FUNCTION "public"."account_deletion_targets"() OWNER TO "postgres";
