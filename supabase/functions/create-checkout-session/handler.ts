// Starts a Stripe Checkout session for one paid course. The price comes from the database, never from the caller.
// The purchase row is written before Stripe is called, so every session has a matching purchase.
// Stripe reference: https://docs.stripe.com/api/checkout/sessions/create (Idempotency-Key header on POST).

export type CheckoutConfig = {
  url: string;
  publicKey: string;
  secretKey: string;
  stripeSecretKey: string;
  siteUrl: string;
  enabled: boolean;
  allowLocal?: boolean;
};

type Fetch = typeof fetch;

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const courseId = /^[a-z0-9-]{3,60}$/;
const STRIPE_API = "https://api.stripe.com";
// Stripe accepts sessions from 30 minutes to 24 hours. One hour is long enough to pay and short enough to close.
const SESSION_SECONDS = 3600;

function sameOriginSite(value: string, allowLocal: boolean): URL | null {
  try {
    const url = new URL(value);
    const local = allowLocal && url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    if ((!local && url.protocol !== "https:") || url.username || url.password || url.search || url.hash || url.pathname !== "/") return null;
    return url;
  } catch {
    return null;
  }
}

export function createCheckoutHandler(config: CheckoutConfig, transport: Fetch = fetch, now = () => Date.now()) {
  return async (request: Request): Promise<Response> => {
    const origin = request.headers.get("Origin");
    const site = sameOriginSite(config.siteUrl, Boolean(config.allowLocal));
    const allowedOrigins = site ? [site.origin] : [];
    const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin" });
    if (origin && allowedOrigins.includes(origin)) {
      headers.set("Access-Control-Allow-Origin", origin);
      headers.set("Access-Control-Allow-Headers", "authorization, apikey, content-type, x-client-info");
      headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    }
    const reply = (status: number, code: string, extra: Record<string, string> = {}) =>
      new Response(JSON.stringify({ code, ...extra }), { status, headers });

    if (origin && !allowedOrigins.includes(origin)) return reply(403, "ORIGIN_DENIED");
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return reply(405, "METHOD_NOT_ALLOWED");
    // Test keys only in this phase. A live secret key is refused before any request is sent.
    if (!config.enabled || !config.publicKey || !config.secretKey || !config.stripeSecretKey.startsWith("sk_test_") || !site) {
      return reply(503, "NOT_AVAILABLE");
    }
    let base: URL;
    try {
      base = new URL(config.url);
      const local = config.allowLocal && base.protocol === "http:"
        && ["localhost", "127.0.0.1", "kong", "host.docker.internal"].includes(base.hostname);
      if ((!local && base.protocol !== "https:") || base.username || base.password || base.search || base.hash || base.pathname !== "/") throw Error();
    } catch { return reply(503, "NOT_AVAILABLE"); }

    const bearer = request.headers.get("Authorization")?.match(/^Bearer ([^\s]+)$/i)?.[1];
    if (!bearer) return reply(401, "UNAUTHENTICATED");
    if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") return reply(400, "INVALID_REQUEST");
    let course: string;
    try {
      if (Number(request.headers.get("Content-Length")) > 512) return reply(400, "INVALID_REQUEST");
      const body = await request.json();
      // The caller may send only the course. Price, currency and user are never taken from the request.
      if (!body || Object.keys(body).length !== 1 || typeof body.courseId !== "string" || !courseId.test(body.courseId)) {
        return reply(400, "INVALID_REQUEST");
      }
      course = body.courseId;
    } catch { return reply(400, "INVALID_REQUEST"); }

    const call = (url: string, init: RequestInit) => transport(url, { ...init, redirect: "error", signal: AbortSignal.timeout(10000) });
    const publicHeaders = { apikey: config.publicKey, Authorization: `Bearer ${bearer}` };
    const adminHeaders: Record<string, string> = { apikey: config.secretKey, "Content-Type": "application/json" };
    // Modern secret keys are API keys. Legacy service-role keys are JWTs and also go in the Bearer header.
    if (!config.secretKey.startsWith("sb_secret_")) adminHeaders.Authorization = `Bearer ${config.secretKey}`;
    const rest = (path: string) => `${base.origin}/rest/v1/${path}`;

    try {
      const verified = await call(`${base.origin}/auth/v1/user`, { headers: publicHeaders });
      if (verified.status === 401 || verified.status === 403) return reply(401, "UNAUTHENTICATED");
      if (!verified.ok) return reply(503, "NOT_AVAILABLE");
      const user = await verified.json();
      if (!uuid.test(user?.id ?? "") || user.is_anonymous === true) return reply(403, "REGISTERED_ACCOUNT_REQUIRED");

      const found = await call(rest(`courses?id=eq.${course}&select=id,title,price_ore,currency,is_published`), { headers: adminHeaders });
      const courses = found.ok ? await found.json() : null;
      if (!Array.isArray(courses)) return reply(503, "NOT_AVAILABLE");
      const row = courses[0];
      if (!row || !row.is_published) return reply(404, "COURSE_NOT_FOUND");
      if (!(Number(row.price_ore) > 0)) return reply(400, "FREE_COURSE");

      const existing = await call(rest(`course_access_grants?user_id=eq.${user.id}&course_id=eq.${course}&status=eq.active&select=id`), { headers: adminHeaders });
      const grants = existing.ok ? await existing.json() : null;
      if (!Array.isArray(grants)) return reply(503, "NOT_AVAILABLE");
      if (grants.length) return reply(409, "ALREADY_HAS_ACCESS");

      const created = await call(rest("purchases"), {
        method: "POST",
        headers: { ...adminHeaders, Prefer: "return=representation" },
        body: JSON.stringify({ user_id: user.id, course_id: course, amount_ore: row.price_ore, currency: row.currency }),
      });
      const inserted = created.ok ? await created.json() : null;
      const purchaseId: string | undefined = Array.isArray(inserted) ? inserted[0]?.id : undefined;
      if (!purchaseId || !uuid.test(purchaseId)) return reply(503, "NOT_AVAILABLE");

      const params = new URLSearchParams({
        mode: "payment",
        locale: "nb",
        "line_items[0][quantity]": "1",
        "line_items[0][price_data][currency]": String(row.currency),
        "line_items[0][price_data][unit_amount]": String(row.price_ore),
        "line_items[0][price_data][product_data][name]": String(row.title),
        success_url: `${site.origin}/mine-kjop?bekreftet=1`,
        cancel_url: `${site.origin}/kurs/${course}?avbrutt=1`,
        client_reference_id: purchaseId,
        "metadata[purchase_id]": purchaseId,
        "metadata[course_id]": course,
        "payment_intent_data[metadata][purchase_id]": purchaseId,
        expires_at: String(Math.floor(now() / 1000) + SESSION_SECONDS),
      });
      const session = await call(`${STRIPE_API}/v1/checkout/sessions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.stripeSecretKey}`,
          "Content-Type": "application/x-www-form-urlencoded",
          // The purchase ID makes a retried request create at most one session.
          "Idempotency-Key": `purchase-${purchaseId}`,
        },
        body: params.toString(),
      });
      const checkout = session.ok ? await session.json().catch(() => null) : null;
      if (!checkout || typeof checkout.id !== "string" || typeof checkout.url !== "string"
        || !checkout.url.startsWith("https://checkout.stripe.com/")) {
        await call(rest(`purchases?id=eq.${purchaseId}`), {
          method: "PATCH",
          headers: { ...adminHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({ status: "failed", review_reason: "CHECKOUT_CREATE_FAILED" }),
        });
        return reply(502, "CHECKOUT_UNAVAILABLE");
      }
      // If this link fails, the webhook still finds the purchase through client_reference_id.
      await call(rest(`purchases?id=eq.${purchaseId}`), {
        method: "PATCH",
        headers: { ...adminHeaders, Prefer: "return=minimal" },
        body: JSON.stringify({ stripe_checkout_session_id: checkout.id }),
      });
      return reply(200, "CHECKOUT_CREATED", { url: checkout.url });
    } catch {
      // Never log tokens, Stripe bodies or personal data.
      return reply(503, "NOT_AVAILABLE");
    }
  };
}
