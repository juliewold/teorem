-- Paid content: purchases, Stripe events, grants and access to protected lecture modules.
-- Covers duplicate, late, out-of-order and failed events, refunds that keep other sources, and who may read what.
-- All accounts, offers, sessions and payment IDs are synthetic. Runs in one transaction that is rolled back.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users (id, aud, role, email) VALUES
  ('30000000-0000-4000-8000-0000000000a1', 'authenticated', 'authenticated', 'kurs-a@example.invalid'),
  ('30000000-0000-4000-8000-0000000000b1', 'authenticated', 'authenticated', 'kurs-b@example.invalid'),
  ('30000000-0000-4000-8000-0000000000c1', 'authenticated', 'authenticated', 'kurs-admin@example.invalid');
INSERT INTO public.profiles (id, role, username) VALUES
  ('30000000-0000-4000-8000-0000000000a1', 'user', 'kurs-a'),
  ('30000000-0000-4000-8000-0000000000b1', 'user', 'kurs-b'),
  ('30000000-0000-4000-8000-0000000000c1', 'admin', 'kurs-admin')
ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role, username = EXCLUDED.username;

INSERT INTO public.content_offers (id, title, description, price_ore, is_published) VALUES
  ('tilbud-betaling-test', 'Betalt testtilbud', '', 4900, true),
  ('tilbud-gratis-test', 'Gratis testtilbud', '', 0, true),
  ('tilbud-skjult-test', 'Ikke publisert', '', 4900, false);
INSERT INTO public.subject_publications (subject_id, is_published) VALUES ('testfag', true) ON CONFLICT (subject_id) DO UPDATE SET is_published = true;
INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES ('testfag', 'curriculum', true) ON CONFLICT (subject_id, feature_id) DO UPDATE SET is_published = true;
INSERT INTO public.content_offer_items (offer_id, subject_id, feature_id, item_id) VALUES
  ('tilbud-betaling-test', 'testfag', 'curriculum', 'l1'),
  ('tilbud-gratis-test', 'testfag', 'curriculum', 'l2'),
  ('tilbud-skjult-test', 'testfag', 'curriculum', 'l3');
INSERT INTO public.protected_modules (subject_id, feature_id, item_id, source, source_sha256) VALUES
  ('testfag', 'curriculum', 'l1', 'Hemmelig testtekst', repeat('a', 64)),
  ('testfag', 'curriculum', 'l2', 'Gratis testtekst', repeat('b', 64)),
  ('testfag', 'curriculum', 'l3', 'Skjult testtekst', repeat('c', 64));
INSERT INTO public.purchases (id, user_id, offer_id, status, amount_ore, stripe_checkout_session_id) VALUES
  ('30000000-0000-4000-8000-0000000000d1', '30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_a1'),
  ('30000000-0000-4000-8000-0000000000d2', '30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_b2'),
  ('30000000-0000-4000-8000-0000000000d3', '30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_b3'),
  ('30000000-0000-4000-8000-0000000000d4', '30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_a4'),
  ('30000000-0000-4000-8000-0000000000d5', '30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_b5');

-- Helpers: Stripe-shaped events, sessions and charges, and the checks.
CREATE FUNCTION pg_temp.ev(p_id text, p_type text, p_object jsonb, p_livemode boolean DEFAULT false) RETURNS jsonb
  LANGUAGE sql AS $$ SELECT jsonb_build_object('id', p_id, 'type', p_type, 'livemode', p_livemode,
                                               'data', jsonb_build_object('object', p_object)) $$;
CREATE FUNCTION pg_temp.session(p_id text, p_payment_status text, p_amount integer, p_pi text, p_ref uuid) RETURNS jsonb
  LANGUAGE sql AS $$ SELECT jsonb_build_object('id', p_id, 'object', 'checkout.session', 'payment_status', p_payment_status,
                                               'amount_total', p_amount, 'currency', 'nok', 'payment_intent', p_pi,
                                               'client_reference_id', p_ref::text) $$;
CREATE FUNCTION pg_temp.charge(p_pi text, p_refunded boolean) RETURNS jsonb
  LANGUAGE sql AS $$ SELECT jsonb_build_object('id', 'ch_' || p_pi, 'object', 'charge', 'payment_intent', p_pi,
                                               'refunded', p_refunded) $$;
CREATE FUNCTION pg_temp.expect_true(p_name text, p_ok boolean) RETURNS void
  LANGUAGE plpgsql AS $$ BEGIN IF NOT COALESCE(p_ok, false) THEN RAISE EXCEPTION 'Failed: %', p_name; END IF; END $$;
CREATE FUNCTION pg_temp.status_of(p_purchase uuid) RETURNS text
  LANGUAGE sql AS $$ SELECT status FROM public.purchases WHERE id = p_purchase $$;
CREATE FUNCTION pg_temp.grant_active(p_user uuid, p_offer text, p_source text, p_source_id text) RETURNS boolean
  LANGUAGE sql AS $$ SELECT EXISTS (SELECT 1 FROM public.content_access_grants g WHERE g.user_id = p_user
    AND g.offer_id = p_offer AND g.source_type = p_source AND g.source_id = p_source_id AND g.status = 'active') $$;
-- Acts as a signed-in user (or as anonymous when p_user is null) for the rest of the block.
CREATE FUNCTION pg_temp.act(p_user uuid) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  IF p_user IS NULL THEN
    PERFORM set_config('request.jwt.claims', '', true);
    SET ROLE anon;
  ELSE
    PERFORM set_config('request.jwt.claims', json_build_object('sub', p_user, 'role', 'authenticated')::text, true);
    SET ROLE authenticated;
  END IF;
END $$;
CREATE FUNCTION pg_temp.user_can_read(p_user uuid, p_offer text, p_lesson text) RETURNS text
  LANGUAGE plpgsql AS $$
DECLARE body text;
BEGIN
  PERFORM pg_temp.act(p_user);
  BEGIN
    body := public.get_protected_module('testfag', 'curriculum', p_lesson);
  EXCEPTION WHEN insufficient_privilege THEN
    body := 'DENIED';
  END;
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
  RETURN COALESCE(body, 'NONE');
END $$;

-- 1. Completed payment grants access once, and a repeated delivery changes nothing.
DO $$
DECLARE r text;
BEGIN
  r := public.process_stripe_event(pg_temp.ev('evt_1001', 'checkout.session.completed',
    pg_temp.session('cs_test_a1', 'paid', 4900, 'pi_a1', '30000000-0000-4000-8000-0000000000d1')));
  PERFORM pg_temp.expect_true('first completion is granted', r = 'granted');
  PERFORM pg_temp.expect_true('purchase is paid', pg_temp.status_of('30000000-0000-4000-8000-0000000000d1') = 'paid');
  PERFORM pg_temp.expect_true('purchase grant is active', pg_temp.grant_active('30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d1'));
  r := public.process_stripe_event(pg_temp.ev('evt_1001', 'checkout.session.completed',
    pg_temp.session('cs_test_a1', 'paid', 4900, 'pi_a1', '30000000-0000-4000-8000-0000000000d1')));
  PERFORM pg_temp.expect_true('repeated event is a duplicate', r = 'duplicate');
  PERFORM pg_temp.expect_true('one grant after a duplicate', (SELECT count(*) FROM public.content_access_grants WHERE user_id = '30000000-0000-4000-8000-0000000000a1') = 1);
END $$;

-- 2. Unpaid completion waits, and a second event with different content for another session is kept separate.
DO $$
DECLARE r text;
BEGIN
  r := public.process_stripe_event(pg_temp.ev('evt_1002', 'checkout.session.completed',
    pg_temp.session('cs_test_b2', 'unpaid', 4900, 'pi_b2', '30000000-0000-4000-8000-0000000000d2')));
  PERFORM pg_temp.expect_true('unpaid completion waits', r = 'waiting_for_payment');
  PERFORM pg_temp.expect_true('unpaid purchase has no grant', NOT pg_temp.grant_active('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d2'));
  r := public.process_stripe_event(pg_temp.ev('evt_1003', 'checkout.session.async_payment_succeeded',
    pg_temp.session('cs_test_b2', 'paid', 4900, 'pi_b2', '30000000-0000-4000-8000-0000000000d2')));
  PERFORM pg_temp.expect_true('delayed success grants', r = 'granted');
  PERFORM pg_temp.expect_true('delayed success activates the grant', pg_temp.grant_active('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d2'));
END $$;

-- 3. An amount that does not match the stored price is sent to review and grants nothing.
DO $$
DECLARE r text;
BEGIN
  r := public.process_stripe_event(pg_temp.ev('evt_1004', 'checkout.session.completed',
    pg_temp.session('cs_test_b3', 'paid', 100, 'pi_b3', '30000000-0000-4000-8000-0000000000d3')));
  PERFORM pg_temp.expect_true('amount mismatch goes to review', r = 'review');
  PERFORM pg_temp.expect_true('review purchase has no grant', NOT pg_temp.grant_active('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d3'));
END $$;

-- 4. A refund that arrives before the completion is refused and not recorded, so Stripe retries it.
-- The purchase belongs to a user with no earlier grant, so the completion is granted and not held for review.
DO $$
DECLARE r text;
BEGIN
  UPDATE public.purchases SET user_id = '30000000-0000-4000-8000-0000000000c1' WHERE id = '30000000-0000-4000-8000-0000000000d5';
  BEGIN
    r := public.process_stripe_event(pg_temp.ev('evt_1005', 'charge.refunded', pg_temp.charge('pi_d5', true)));
    RAISE EXCEPTION 'Failed: early refund was accepted';
  EXCEPTION WHEN sqlstate 'P0002' THEN
    NULL;
  END;
  PERFORM pg_temp.expect_true('refused event is not recorded as processed', NOT EXISTS (SELECT 1 FROM public.payment_events WHERE id = 'evt_1005'));
  -- The completion arrives, then the same refund event is delivered again and now applies.
  r := public.process_stripe_event(pg_temp.ev('evt_1006', 'checkout.session.completed',
    pg_temp.session('cs_test_b5', 'paid', 4900, 'pi_d5', '30000000-0000-4000-8000-0000000000d5')));
  PERFORM pg_temp.expect_true('completion for the late refund is granted', r = 'granted');
  r := public.process_stripe_event(pg_temp.ev('evt_1005', 'charge.refunded', pg_temp.charge('pi_d5', true)));
  PERFORM pg_temp.expect_true('retried refund is applied', r = 'refunded');
  PERFORM pg_temp.expect_true('refund revokes that purchase grant', NOT pg_temp.grant_active('30000000-0000-4000-8000-0000000000c1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d5'));
  PERFORM pg_temp.expect_true('refunded purchase is marked refunded', pg_temp.status_of('30000000-0000-4000-8000-0000000000d5') = 'refunded');
  -- A completion that arrives after the refund does not bring access back.
  r := public.process_stripe_event(pg_temp.ev('evt_1007', 'checkout.session.completed',
    pg_temp.session('cs_test_b5', 'paid', 4900, 'pi_d5', '30000000-0000-4000-8000-0000000000d5')));
  PERFORM pg_temp.expect_true('late completion is ignored after refund', r = 'ignored_refunded');
  PERFORM pg_temp.expect_true('late completion grants nothing', NOT pg_temp.grant_active('30000000-0000-4000-8000-0000000000c1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d5'));
END $$;

-- 5. A refund removes only its own purchase. A manual grant and another purchase for the same course stay.
DO $$
DECLARE r text;
BEGIN
  INSERT INTO public.content_access_grants (user_id, offer_id, source_type, source_id, status, note)
  VALUES ('30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'manual', 'admin', 'active', 'Testtildeling');
  r := public.process_stripe_event(pg_temp.ev('evt_1008', 'charge.refunded', pg_temp.charge('pi_a1', true)));
  PERFORM pg_temp.expect_true('refund of the first purchase is applied', r = 'refunded');
  PERFORM pg_temp.expect_true('the purchase grant is revoked', NOT pg_temp.grant_active('30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d1'));
  PERFORM pg_temp.expect_true('the manual grant stays active', pg_temp.grant_active('30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'manual', 'admin'));
  PERFORM pg_temp.expect_true('the user still reads the lesson', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'l1') = 'Hemmelig testtekst');
END $$;

-- 6. Partial refunds keep the grant. Expired sessions grant nothing. Live events are refused.
DO $$
DECLARE r text;
BEGIN
  r := public.process_stripe_event(pg_temp.ev('evt_1009', 'charge.refunded', pg_temp.charge('pi_b2', false)));
  PERFORM pg_temp.expect_true('partial refund is not a full refund', r = 'partial_refund');
  PERFORM pg_temp.expect_true('partial refund keeps the grant', pg_temp.grant_active('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d2'));
  PERFORM pg_temp.expect_true('partial refund is noted for review', (SELECT review_reason FROM public.purchases WHERE id = '30000000-0000-4000-8000-0000000000d2') = 'PARTIAL_REFUND');
  r := public.process_stripe_event(pg_temp.ev('evt_1010', 'checkout.session.expired',
    pg_temp.session('cs_test_a4', 'unpaid', 4900, NULL, '30000000-0000-4000-8000-0000000000d4')));
  PERFORM pg_temp.expect_true('expired session marks the purchase expired', r = 'updated' AND pg_temp.status_of('30000000-0000-4000-8000-0000000000d4') = 'expired');
  BEGIN
    r := public.process_stripe_event(pg_temp.ev('evt_1011', 'checkout.session.completed',
      pg_temp.session('cs_test_a4', 'paid', 4900, 'pi_a4', '30000000-0000-4000-8000-0000000000d4'), true));
    RAISE EXCEPTION 'Failed: live event was accepted';
  EXCEPTION WHEN sqlstate '22023' THEN
    NULL;
  END;
  PERFORM pg_temp.expect_true('live event is not recorded', NOT EXISTS (SELECT 1 FROM public.payment_events WHERE id = 'evt_1011'));
  BEGIN
    r := public.process_stripe_event(pg_temp.ev('bad-id', 'checkout.session.completed', '{}'::jsonb));
    RAISE EXCEPTION 'Failed: malformed event was accepted';
  EXCEPTION WHEN sqlstate '22023' THEN
    NULL;
  END;
  r := public.process_stripe_event(pg_temp.ev('evt_1012', 'customer.created', '{"id":"cus_x"}'::jsonb));
  PERFORM pg_temp.expect_true('unrelated event type is ignored', r = 'ignored');
END $$;

-- 7. Who may read lesson bodies.
DO $$
BEGIN
  PERFORM pg_temp.expect_true('a user without a grant is denied', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000a1', 'tilbud-skjult-test', 'l3') = 'DENIED');
  PERFORM pg_temp.expect_true('an unpublished course is denied to a student', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'tilbud-skjult-test', 'l3') = 'DENIED');
  PERFORM pg_temp.expect_true('anonymous readers are denied a paid lesson', pg_temp.user_can_read(NULL, 'tilbud-betaling-test', 'l1') = 'DENIED');
  PERFORM pg_temp.expect_true('anonymous readers are denied a free lesson', pg_temp.user_can_read(NULL, 'tilbud-gratis-test', 'l2') = 'DENIED');
  PERFORM pg_temp.expect_true('a signed-in user reads a free lesson without a purchase', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'tilbud-gratis-test', 'l2') = 'Gratis testtekst');
  PERFORM pg_temp.expect_true('an administrator reads any lesson', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000c1', 'tilbud-skjult-test', 'l3') = 'Skjult testtekst');
  PERFORM pg_temp.expect_true('a partial refund keeps the paid access of the user', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'l1') = 'Hemmelig testtekst');
END $$;

-- 8. Client roles cannot read the body column, write the tables, or call the Stripe processor.
DO $$
BEGIN
  PERFORM pg_temp.expect_true('anonymous role cannot read protected modules', NOT has_table_privilege('anon', 'public.protected_modules', 'SELECT'));
  PERFORM pg_temp.expect_true('signed-in role cannot read protected modules', NOT has_table_privilege('authenticated', 'public.protected_modules', 'SELECT'));
  PERFORM pg_temp.expect_true('signed-in role cannot write purchases', NOT has_table_privilege('authenticated', 'public.purchases', 'INSERT'));
  PERFORM pg_temp.expect_true('signed-in role cannot write grants', NOT has_table_privilege('authenticated', 'public.content_access_grants', 'UPDATE'));
  PERFORM pg_temp.expect_true('signed-in role cannot read payment events', NOT has_table_privilege('authenticated', 'public.payment_events', 'SELECT'));
  PERFORM pg_temp.expect_true('signed-in role cannot process events', NOT has_function_privilege('authenticated', 'public.process_stripe_event(jsonb)', 'EXECUTE'));
  PERFORM pg_temp.expect_true('anonymous role cannot process events', NOT has_function_privilege('anon', 'public.process_stripe_event(jsonb)', 'EXECUTE'));
  PERFORM pg_temp.expect_true('signed-in role cannot call the study_access helper', NOT has_function_privilege('authenticated', 'study_access.item_is_gated(text, text, text)', 'EXECUTE'));
END $$;

-- 9. Row visibility: each user sees only their own purchases and grants. The administrator sees all.
DO $$
DECLARE n_a integer;
BEGIN
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000a1');
  SELECT count(*) INTO n_a FROM public.purchases;
  PERFORM pg_temp.expect_true('a user sees only their own purchases', n_a > 0 AND NOT EXISTS (
    SELECT 1 FROM public.purchases WHERE user_id <> '30000000-0000-4000-8000-0000000000a1'));
  PERFORM pg_temp.expect_true('a user sees only their own grants', NOT EXISTS (
    SELECT 1 FROM public.content_access_grants WHERE user_id <> '30000000-0000-4000-8000-0000000000a1'));
  RESET ROLE;
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000c1');
  PERFORM pg_temp.expect_true('the administrator sees all purchases', (SELECT count(*) FROM public.purchases) >= 5);
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
END $$;

-- 10. Administrator functions: only an administrator may grant or revoke, and only manual grants may be revoked.
DO $$
DECLARE granted uuid;
BEGIN
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000a1');
  BEGIN
    PERFORM public.admin_grant_offer_access('kurs-b', 'tilbud-betaling-test', 'Forsøk');
    RAISE EXCEPTION 'Failed: a student granted access';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
  RESET ROLE;

  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000c1');
  granted := public.admin_grant_offer_access('kurs-b', 'tilbud-betaling-test', 'Testtildeling fra administrator');
  PERFORM pg_temp.expect_true('manual grant is created', granted IS NOT NULL);
  PERFORM pg_temp.expect_true('manual grant gives the user access', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'l1') = 'Hemmelig testtekst');
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000c1');
  PERFORM public.admin_revoke_offer_access(granted);
  PERFORM pg_temp.expect_true('revoking a manual grant keeps access from a purchase', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'l1') = 'Hemmelig testtekst');
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000c1');
  BEGIN
    PERFORM public.admin_revoke_offer_access('30000000-0000-4000-8000-0000000000e1');
    RAISE EXCEPTION 'Failed: an unknown grant was revoked';
  EXCEPTION WHEN sqlstate 'P0002' THEN
    NULL;
  END;
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000c1');
  PERFORM pg_temp.expect_true('admin list shows the grants', EXISTS (
    SELECT 1 FROM public.admin_list_offer_grants('tilbud-betaling-test') WHERE username = 'kurs-a'));
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
END $$;

-- 8. Named and unnamed content. Only what an offer names needs an entitlement; publication always applies.
INSERT INTO public.protected_modules (subject_id, feature_id, item_id, source, source_sha256) VALUES
  ('testfag', 'curriculum', 'fri-lecture', 'Fri testtekst uten tilbud', repeat('9', 64));
INSERT INTO public.content_access_grants (user_id, offer_id, source_type, source_id, status)
  VALUES ('30000000-0000-4000-8000-0000000000b1', 'tilbud-betaling-test', 'manual', 'test-8', 'active');
DO $$
BEGIN
  PERFORM pg_temp.expect_true('a lecture no offer names stays open to a signed-in user', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'x', 'fri-lecture') = 'Fri testtekst uten tilbud');
  PERFORM pg_temp.expect_true('a lecture no offer names stays closed to anonymous readers', pg_temp.user_can_read(NULL, 'x', 'fri-lecture') = 'DENIED');
  PERFORM pg_temp.expect_true('a free offer needs a signed-in user', pg_temp.user_can_read(NULL, 'x', 'gratis-leksjon') = 'DENIED');
  UPDATE public.subject_feature_publications SET is_published = false WHERE subject_id = 'testfag' AND feature_id = 'curriculum';
  PERFORM pg_temp.expect_true('a purchase does not open an unpublished feature', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'x', 'l1') = 'DENIED');
  PERFORM pg_temp.expect_true('an administrator still reads an unpublished feature', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000c1', 'x', 'l1') = 'Hemmelig testtekst');
  UPDATE public.subject_feature_publications SET is_published = true WHERE subject_id = 'testfag' AND feature_id = 'curriculum';
  PERFORM pg_temp.expect_true('a draft paid offer locks its lecture for a student', pg_temp.user_can_read('30000000-0000-4000-8000-0000000000b1', 'x', 'l3') = 'DENIED');
  PERFORM pg_temp.expect_true('signed-in role cannot read protected modules', NOT has_table_privilege('authenticated', 'public.protected_modules', 'SELECT'));
END $$;

-- 9. The access state of a subject's pages. The server answers for each caller; a free offer needs a signed-in user.
DO $$
DECLARE state jsonb;
BEGIN
  PERFORM pg_temp.act(NULL);
  state := public.subject_access_state('testfag', 'curriculum', ARRAY['l1', 'l2', 'l9']);
  PERFORM pg_temp.expect_true('a visitor sees the paid lecture as locked', state->'locked' @> '["l1"]');
  PERFORM pg_temp.expect_true('a visitor sees the free sample as locked too', state->'locked' @> '["l2"]');
  PERFORM pg_temp.expect_true('a visitor sees the free sample as free', state->'free' @> '["l2"]');
  PERFORM pg_temp.expect_true('a lecture no offer names is neither locked nor free', NOT (state->'locked' @> '["l9"]') AND NOT (state->'free' @> '["l9"]'));
  RESET ROLE;

  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000b1');
  state := public.subject_access_state('testfag', 'curriculum', ARRAY['l1', 'l2']);
  PERFORM pg_temp.expect_true('a grant unlocks the paid lecture', NOT (state->'locked' @> '["l1"]'));
  PERFORM pg_temp.expect_true('a signed-in user unlocks the free sample', NOT (state->'locked' @> '["l2"]') AND state->'free' @> '["l2"]');
  PERFORM pg_temp.expect_true('subject offers list only published offers', NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(public.subject_offers('testfag')) AS o WHERE o->>'id' = 'tilbud-skjult-test'));
  PERFORM pg_temp.expect_true('a grant marks its offer as owned', EXISTS (
    SELECT 1 FROM jsonb_array_elements(public.subject_offers('testfag')) AS o
    WHERE o->>'id' = 'tilbud-betaling-test' AND (o->>'owned')::boolean));
  RESET ROLE;

  PERFORM pg_temp.act(NULL);
  PERFORM pg_temp.expect_true('a visitor does not own an offer', EXISTS (
    SELECT 1 FROM jsonb_array_elements(public.subject_offers('testfag')) AS o
    WHERE o->>'id' = 'tilbud-betaling-test' AND NOT (o->>'owned')::boolean));
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
END $$;

-- 10. Purchased subjects are listed for the buyer only, and keep their access while the offer is unpublished.
DO $$
BEGIN
  PERFORM pg_temp.expect_true('a visitor cannot ask for purchased subjects', NOT has_function_privilege('anon', 'public.purchased_subject_ids()', 'EXECUTE'));

  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000b1');
  PERFORM pg_temp.expect_true('a buyer sees the subject of the grant', 'testfag' = ANY (public.purchased_subject_ids()));
  RESET ROLE;

  UPDATE public.content_offers SET is_published = false WHERE id = 'tilbud-betaling-test';
  PERFORM pg_temp.act('30000000-0000-4000-8000-0000000000b1');
  PERFORM pg_temp.expect_true('an unpublished offer keeps the subject for its buyer', 'testfag' = ANY (public.purchased_subject_ids()));
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
END $$;

-- 11. A second paid completion for an offer the user already owns is held for review, not granted twice.
--     Its refund is still found through the Stripe IDs, and an amount mismatch keeps its IDs too.
DO $$
DECLARE r text;
BEGIN
  INSERT INTO public.purchases (id, user_id, offer_id, status, amount_ore, stripe_checkout_session_id) VALUES
    ('30000000-0000-4000-8000-0000000000d6', '30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_a6'),
    ('30000000-0000-4000-8000-0000000000d7', '30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'pending', 4900, 'cs_test_a7');
  r := public.process_stripe_event(pg_temp.ev('evt_1016', 'checkout.session.completed',
    pg_temp.session('cs_test_a6', 'paid', 4900, 'pi_a6', '30000000-0000-4000-8000-0000000000d6')));
  PERFORM pg_temp.expect_true('second payment for an owned offer goes to review', r = 'review');
  PERFORM pg_temp.expect_true('the review purchase has the reason ALREADY_OWNED', (SELECT review_reason FROM public.purchases WHERE id = '30000000-0000-4000-8000-0000000000d6') = 'ALREADY_OWNED');
  PERFORM pg_temp.expect_true('the review purchase gets no grant', NOT pg_temp.grant_active('30000000-0000-4000-8000-0000000000a1', 'tilbud-betaling-test', 'purchase', '30000000-0000-4000-8000-0000000000d6'));
  r := public.process_stripe_event(pg_temp.ev('evt_1017', 'charge.refunded', pg_temp.charge('pi_a6', true)));
  PERFORM pg_temp.expect_true('a refund of a review purchase is found and applied', r = 'refunded');
  PERFORM pg_temp.expect_true('the refunded review purchase is marked refunded', pg_temp.status_of('30000000-0000-4000-8000-0000000000d6') = 'refunded');

  r := public.process_stripe_event(pg_temp.ev('evt_1018', 'checkout.session.completed',
    pg_temp.session('cs_test_a7', 'paid', 1234, 'pi_a7', '30000000-0000-4000-8000-0000000000d7')));
  PERFORM pg_temp.expect_true('an amount mismatch goes to review', r = 'review');
  r := public.process_stripe_event(pg_temp.ev('evt_1019', 'charge.refunded', pg_temp.charge('pi_a7', true)));
  PERFORM pg_temp.expect_true('a refund of an amount mismatch is found through its IDs', r = 'refunded');
END $$;

RESET ROLE;
ROLLBACK;
