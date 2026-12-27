// Offline tests for the payment Edge Functions. No network: Stripe and Supabase are replaced by a recording transport.
// Run with: npm test
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

// The handlers are plain TypeScript with no imports. They are compiled to CommonJS and run in a fresh context.
async function load(path) {
  const output = ts.transpileModule(await readFile(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(output, {
    module, exports: module.exports, crypto: globalThis.crypto, TextEncoder, TextDecoder, URL, URLSearchParams,
    Headers, Request, Response, AbortSignal, Date, JSON, Math, Number, String, RegExp, Object, Array, Set, Map,
    Promise, Error, Uint8Array, ArrayBuffer, parseInt, isNaN, console,
  });
  return module.exports;
}

const webhook = await load("supabase/functions/stripe-webhook/handler.ts");
const checkout = await load("supabase/functions/create-checkout-session/handler.ts");

const SECRET = "whsec_test_synthetic";
const NOW = 1_800_000_000;
const EVENT_ID = "evt_1SyntheticTest";
const sign = (payload, secret = SECRET, t = NOW) => {
  const v1 = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  return `t=${t},v1=${v1}`;
};

// ------------------------------------------------------------------ signatures

test("accepts a correctly signed, recent payload", async () => {
  assert.equal(await webhook.verifyStripeSignature("{}", sign("{}"), SECRET, NOW), true);
});

test("accepts when any of several v1 signatures matches, as during a secret roll", async () => {
  const good = sign("{}").split(",v1=")[1];
  const header = `t=${NOW},v1=${"0".repeat(64)},v1=${good}`;
  assert.equal(await webhook.verifyStripeSignature("{}", header, SECRET, NOW), true);
});

test("rejects a wrong secret, a changed body, a missing header and a header with no v1", async () => {
  assert.equal(await webhook.verifyStripeSignature("{}", sign("{}", "whsec_other"), SECRET, NOW), false);
  assert.equal(await webhook.verifyStripeSignature('{"x":1}', sign("{}"), SECRET, NOW), false);
  assert.equal(await webhook.verifyStripeSignature("{}", null, SECRET, NOW), false);
  assert.equal(await webhook.verifyStripeSignature("{}", `t=${NOW},v0=abc`, SECRET, NOW), false);
});

test("rejects a timestamp outside the five minute tolerance in either direction", async () => {
  assert.equal(await webhook.verifyStripeSignature("{}", sign("{}", SECRET, NOW - 301), SECRET, NOW), false);
  assert.equal(await webhook.verifyStripeSignature("{}", sign("{}", SECRET, NOW + 301), SECRET, NOW), false);
  assert.equal(await webhook.verifyStripeSignature("{}", sign("{}", SECRET, NOW - 299), SECRET, NOW), true);
});

// ------------------------------------------------------------------ webhook handler

const EVENT = { id: EVENT_ID, type: "checkout.session.completed", livemode: false, data: { object: { id: "cs_test_1" } } };
const WEBHOOK_CONFIG = {
  url: "https://project.supabase.co", secretKey: "sb_secret_synthetic", webhookSecret: SECRET, enabled: true,
};

function recorder(responder) {
  const calls = [];
  const transport = async (url, init) => {
    calls.push({ url, init });
    return responder(url, init, calls.length);
  };
  return { calls, transport };
}

const jsonResponse = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

function webhookRequest(body, { signature = sign(body), method = "POST", length } = {}) {
  const headers = { "Content-Type": "application/json", "Stripe-Signature": signature };
  if (length !== undefined) headers["Content-Length"] = String(length);
  return new Request("https://project.supabase.co/functions/v1/stripe-webhook", { method, headers, body: method === "POST" ? body : undefined });
}

test("webhook: refuses GET and unconfigured or non-test secrets without calling the database", async () => {
  const { calls, transport } = recorder(() => jsonResponse(200, "granted"));
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, transport, () => NOW * 1000);
  assert.equal((await handler(webhookRequest("", { method: "GET" }))).status, 405);
  const disabled = webhook.createStripeWebhookHandler({ ...WEBHOOK_CONFIG, enabled: false }, transport, () => NOW * 1000);
  assert.equal((await disabled(webhookRequest(JSON.stringify(EVENT)))).status, 503);
  const notTest = webhook.createStripeWebhookHandler({ ...WEBHOOK_CONFIG, webhookSecret: "" }, transport, () => NOW * 1000);
  assert.equal((await notTest(webhookRequest(JSON.stringify(EVENT)))).status, 503);
  assert.equal(calls.length, 0);
});

test("webhook: an invalid signature is rejected before anything is read or written", async () => {
  const { calls, transport } = recorder(() => jsonResponse(200, "granted"));
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, transport, () => NOW * 1000);
  const body = JSON.stringify(EVENT);
  const response = await handler(webhookRequest(body, { signature: sign(body, "whsec_wrong") }));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "INVALID_SIGNATURE");
  assert.equal(calls.length, 0);
});

test("webhook: a live event is refused with a signed payload, before the database", async () => {
  const { calls, transport } = recorder(() => jsonResponse(200, "granted"));
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, transport, () => NOW * 1000);
  const body = JSON.stringify({ ...EVENT, livemode: true });
  const response = await handler(webhookRequest(body));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "LIVEMODE_REJECTED");
  assert.equal(calls.length, 0);
});

test("webhook: a malformed event ID is refused", async () => {
  const { calls, transport } = recorder(() => jsonResponse(200, "granted"));
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, transport, () => NOW * 1000);
  const body = JSON.stringify({ ...EVENT, id: "not-an-event" });
  assert.equal((await handler(webhookRequest(body))).status, 400);
  assert.equal(calls.length, 0);
});

test("webhook: a valid event is applied once, in one RPC call, and the outcome is returned", async () => {
  const { calls, transport } = recorder(() => jsonResponse(200, "granted"));
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, transport, () => NOW * 1000);
  const response = await handler(webhookRequest(JSON.stringify(EVENT)));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).code, "granted");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://project.supabase.co/rest/v1/rpc/process_stripe_event");
  assert.deepEqual(JSON.parse(calls[0].init.body), { p_event: EVENT });
  assert.equal(calls[0].init.headers.apikey, "sb_secret_synthetic");
  assert.equal(calls[0].init.redirect, "error");
});

test("webhook: a database error returns 500, so Stripe retries the event", async () => {
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, recorder(() => jsonResponse(400, { message: "PURCHASE_NOT_FOUND" })).transport, () => NOW * 1000);
  assert.equal((await handler(webhookRequest(JSON.stringify(EVENT)))).status, 500);
  const timeout = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, async () => { throw new Error("timeout"); }, () => NOW * 1000);
  assert.equal((await timeout(webhookRequest(JSON.stringify(EVENT)))).status, 500);
  const unreadable = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, async () => new Response("not json", { status: 200 }), () => NOW * 1000);
  assert.equal((await unreadable(webhookRequest(JSON.stringify(EVENT)))).status, 500);
});

test("webhook: a repeated event is answered 200 with duplicate, not treated as an error", async () => {
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, recorder(() => jsonResponse(200, "duplicate")).transport, () => NOW * 1000);
  const response = await handler(webhookRequest(JSON.stringify(EVENT)));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).code, "duplicate");
});

test("webhook: an oversized body is refused", async () => {
  const { calls, transport } = recorder(() => jsonResponse(200, "granted"));
  const handler = webhook.createStripeWebhookHandler(WEBHOOK_CONFIG, transport, () => NOW * 1000);
  const body = JSON.stringify({ ...EVENT, padding: "x".repeat(1024 * 1024 + 10) });
  assert.equal((await handler(webhookRequest(body))).status, 413);
  assert.equal(calls.length, 0);
});

// ------------------------------------------------------------------ checkout handler

const USER = "00000000-0000-4000-8000-0000000000f1";
const PURCHASE = "00000000-0000-4000-8000-0000000000d1";
const CHECKOUT_CONFIG = {
  url: "https://project.supabase.co", publicKey: "sb_publishable_synthetic", secretKey: "sb_secret_synthetic",
  stripeSecretKey: "sk_test_synthetic", siteUrl: "https://teorem.no", enabled: true,
};

// Answers the Supabase and Stripe calls the handler makes. Each option can be changed by a test.
function world(overrides = {}) {
  const state = { offer: { id: "testtilbud-betaling", title: "Testkurs", price_ore: 4900, currency: "nok", is_published: true }, grants: [], open: [], stripe: "ok", ...overrides };
  return recorder((url, init) => {
    if (url.endsWith("/auth/v1/user")) return jsonResponse(200, { id: USER, is_anonymous: false });
    if (url.includes("/rest/v1/content_offers?")) return jsonResponse(200, state.offer ? [state.offer] : []);
    if (url.includes("/rest/v1/content_access_grants?")) return jsonResponse(200, state.grants);
    if (url.includes("/rest/v1/purchases?user_id=eq.")) return jsonResponse(200, state.open);
    if (url.endsWith("/rest/v1/purchases") && init.method === "POST") return jsonResponse(201, [{ id: PURCHASE }]);
    if (url.includes("/rest/v1/purchases?id=eq.")) return new Response(null, { status: 204 });
    if (url === "https://api.stripe.com/v1/checkout/sessions") {
      if (state.stripe !== "ok") return jsonResponse(500, { error: { message: "synthetic" } });
      return jsonResponse(200, { id: "cs_test_synthetic", url: "https://checkout.stripe.com/c/pay/cs_test_synthetic" });
    }
    return jsonResponse(404, {});
  });
}

const checkoutRequest = (body, { token = "synthetic.jwt.token", origin = "https://teorem.no", contentType = "application/json" } = {}) => {
  const headers = { "Content-Type": contentType, Origin: origin };
  if (token) headers.Authorization = `Bearer ${token}`;
  return new Request("https://project.supabase.co/functions/v1/create-checkout-session", {
    method: "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body),
  });
};

test("checkout: needs a signed-in user and a JSON body with only a course ID", async () => {
  const { calls, transport } = world();
  const handler = checkout.createCheckoutHandler(CHECKOUT_CONFIG, transport, () => NOW * 1000);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling" }, { token: null }))).status, 401);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling", amount_ore: 1 }))).status, 400);
  assert.equal((await handler(checkoutRequest({ offerId: "Ugyldig ID!" }))).status, 400);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling" }, { contentType: "text/plain" }))).status, 400);
  assert.equal(calls.length, 0);
});

test("checkout: unknown, unpublished and free courses are refused before a purchase is written", async () => {
  const unknown = world({ offer: null });
  assert.equal((await checkout.createCheckoutHandler(CHECKOUT_CONFIG, unknown.transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }))).status, 404);
  const hidden = world({ offer: { id: "x", title: "x", price_ore: 4900, currency: "nok", is_published: false } });
  assert.equal((await checkout.createCheckoutHandler(CHECKOUT_CONFIG, hidden.transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }))).status, 404);
  const free = world({ offer: { id: "x", title: "x", price_ore: 0, currency: "nok", is_published: true } });
  assert.equal((await checkout.createCheckoutHandler(CHECKOUT_CONFIG, free.transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }))).status, 400);
  assert.equal(unknown.calls.some(call => call.url.includes("/purchases")), false);
  assert.equal(free.calls.some(call => call.url.includes("/purchases")), false);
});

test("checkout: a user who already has access is not charged again", async () => {
  const { calls, transport } = world({ grants: [{ id: "g1" }] });
  const response = await checkout.createCheckoutHandler(CHECKOUT_CONFIG, transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }));
  assert.equal(response.status, 409);
  assert.equal(calls.some(call => call.url.endsWith("/rest/v1/purchases")), false);
  assert.equal(calls.some(call => call.url.startsWith("https://api.stripe.com")), false);
});

test("checkout: a second checkout for the same offer is refused while the first is still open", async () => {
  const { calls, transport } = world({ open: [{ id: "00000000-0000-4000-8000-0000000000d9" }] });
  const response = await checkout.createCheckoutHandler(CHECKOUT_CONFIG, transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }));
  assert.equal(response.status, 409);
  assert.equal((await response.json()).code, "CHECKOUT_IN_PROGRESS");
  assert.equal(calls.some(call => call.url.endsWith("/rest/v1/purchases") && call.init.method === "POST"), false);
  assert.equal(calls.some(call => call.url.startsWith("https://api.stripe.com")), false);
});

test("checkout: the price comes from the database, is sent to Stripe with an idempotency key, and no personal data is sent", async () => {
  const { calls, transport } = world();
  const response = await checkout.createCheckoutHandler(CHECKOUT_CONFIG, transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).url, "https://checkout.stripe.com/c/pay/cs_test_synthetic");

  const insert = calls.find(call => call.url.endsWith("/rest/v1/purchases") && call.init.method === "POST");
  assert.deepEqual(JSON.parse(insert.init.body), { user_id: USER, offer_id: "testtilbud-betaling", amount_ore: 4900, currency: "nok" });

  const stripe = calls.find(call => call.url === "https://api.stripe.com/v1/checkout/sessions");
  const form = new URLSearchParams(stripe.init.body);
  assert.equal(stripe.init.headers.Authorization, "Bearer sk_test_synthetic");
  assert.equal(stripe.init.headers["Idempotency-Key"], `purchase-${PURCHASE}`);
  assert.equal(form.get("mode"), "payment");
  assert.equal(form.get("line_items[0][price_data][unit_amount]"), "4900");
  assert.equal(form.get("line_items[0][price_data][currency]"), "nok");
  assert.equal(form.get("client_reference_id"), PURCHASE);
  assert.equal(form.get("success_url"), "https://teorem.no/#/min-side?bekreftet=1");
  assert.equal(form.get("cancel_url"), "https://teorem.no/#/min-side?avbrutt=1");
  assert.ok(Number(form.get("expires_at")) - NOW >= 1800 && Number(form.get("expires_at")) - NOW <= 86400);
  assert.equal(stripe.init.body.includes(USER), false, "the Stripe request must not carry the user ID");
  assert.equal(stripe.init.body.includes("@"), false, "the Stripe request must not carry an email address");

  const link = calls.find(call => call.url.includes(`/rest/v1/purchases?id=eq.${PURCHASE}`) && call.init.method === "PATCH");
  assert.deepEqual(JSON.parse(link.init.body), { stripe_checkout_session_id: "cs_test_synthetic" });
});

test("checkout: a Stripe failure marks the purchase failed and returns 502, with no session saved", async () => {
  const { calls, transport } = world({ stripe: "fail" });
  const response = await checkout.createCheckoutHandler(CHECKOUT_CONFIG, transport, () => NOW * 1000)(checkoutRequest({ offerId: "testtilbud-betaling" }));
  assert.equal(response.status, 502);
  const mark = calls.find(call => call.url.includes(`/rest/v1/purchases?id=eq.${PURCHASE}`));
  assert.deepEqual(JSON.parse(mark.init.body), { status: "failed", review_reason: "CHECKOUT_CREATE_FAILED" });
});

test("checkout: a live Stripe key or an unknown origin is refused before any request", async () => {
  const live = world();
  const liveHandler = checkout.createCheckoutHandler({ ...CHECKOUT_CONFIG, stripeSecretKey: "sk_live_synthetic" }, live.transport, () => NOW * 1000);
  assert.equal((await liveHandler(checkoutRequest({ offerId: "testtilbud-betaling" }))).status, 503);
  const other = world();
  const handler = checkout.createCheckoutHandler(CHECKOUT_CONFIG, other.transport, () => NOW * 1000);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling" }, { origin: "https://evil.example" }))).status, 403);
  assert.equal(live.calls.length + other.calls.length, 0);
});

test("checkout: the return path must be a path in the app, never another host", async () => {
  const { calls, transport } = world();
  const handler = checkout.createCheckoutHandler(CHECKOUT_CONFIG, transport, () => NOW * 1000);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling", returnPath: "https://evil.example/#/x" }))).status, 400);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling", returnPath: "/fag/tdt4109" }))).status, 400);
  assert.equal((await handler(checkoutRequest({ offerId: "testtilbud-betaling", returnPath: 12 }))).status, 400);
  assert.equal(calls.length, 0);
});

