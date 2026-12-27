// Stripe webhook. It verifies the signature on the raw body, then passes the whole event to the database,
// which applies it in one transaction. Any failure returns 5xx so Stripe retries the event.
// Stripe reference: https://docs.stripe.com/webhooks (signature scheme v1, tolerance 5 minutes).

export type WebhookConfig = {
  url: string;
  secretKey: string;
  webhookSecret: string;
  enabled: boolean;
  allowLocal?: boolean;
};

type Fetch = typeof fetch;

const TOLERANCE_SECONDS = 300;
const MAX_BODY_BYTES = 1024 * 1024;
const encoder = new TextEncoder();

function hex(bytes: ArrayBuffer): string {
  return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}

/** True when the Stripe-Signature header matches the raw body and is recent. Only v1 signatures are read. */
export async function verifyStripeSignature(
  payload: string,
  header: string | null,
  secret: string,
  nowSeconds: number,
  toleranceSeconds = TOLERANCE_SECONDS,
): Promise<boolean> {
  if (!header || !secret) return false;
  const parts = header.split(",").map(part => part.trim().split("=", 2));
  const timestamp = parts.find(([key]) => key === "t")?.[1];
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value ?? "");
  if (!timestamp || !/^\d+$/.test(timestamp) || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - Number(timestamp)) > toleranceSeconds) return false;

  const key = await crypto.subtle.importKey(
    "raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const expected = hex(await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${payload}`)));
  // Every v1 value is checked, so a rolled secret that is still active also verifies.
  return signatures.some(signature => constantTimeEqual(signature, expected));
}

// Never log the body, the signature or the secret. Stripe sends personal data in events.
export function createStripeWebhookHandler(
  config: WebhookConfig,
  transport: Fetch = fetch,
  now = () => Date.now(),
) {
  return async (request: Request): Promise<Response> => {
    const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" });
    const reply = (status: number, code: string) => new Response(JSON.stringify({ code }), { status, headers });

    if (request.method !== "POST") return reply(405, "METHOD_NOT_ALLOWED");
    if (!config.enabled || !config.webhookSecret.startsWith("whsec_") || !config.secretKey) return reply(503, "NOT_AVAILABLE");
    let base: URL;
    try {
      base = new URL(config.url);
      const local = config.allowLocal && base.protocol === "http:"
        && ["localhost", "127.0.0.1", "kong", "host.docker.internal"].includes(base.hostname);
      if ((!local && base.protocol !== "https:") || base.username || base.password || base.search || base.hash || base.pathname !== "/") throw Error();
    } catch { return reply(503, "NOT_AVAILABLE"); }

    if (Number(request.headers.get("Content-Length")) > MAX_BODY_BYTES) return reply(413, "PAYLOAD_TOO_LARGE");
    const payload = await request.text();
    if (encoder.encode(payload).length > MAX_BODY_BYTES) return reply(413, "PAYLOAD_TOO_LARGE");

    const verified = await verifyStripeSignature(payload, request.headers.get("Stripe-Signature"), config.webhookSecret, now() / 1000);
    if (!verified) return reply(400, "INVALID_SIGNATURE");

    let event: { id?: unknown; type?: unknown; livemode?: unknown };
    try {
      event = JSON.parse(payload);
    } catch { return reply(400, "INVALID_REQUEST"); }
    if (typeof event.id !== "string" || !/^evt_[A-Za-z0-9]+$/.test(event.id) || typeof event.type !== "string") {
      return reply(400, "INVALID_REQUEST");
    }
    // Test mode only in this phase. A live event is refused before it reaches the database.
    if (event.livemode !== false) return reply(400, "LIVEMODE_REJECTED");

    const adminHeaders: Record<string, string> = { apikey: config.secretKey, "Content-Type": "application/json" };
    // Modern secret keys are API keys. Legacy service-role keys are JWTs and also go in the Bearer header.
    if (!config.secretKey.startsWith("sb_secret_")) adminHeaders.Authorization = `Bearer ${config.secretKey}`;
    try {
      const response = await transport(`${base.origin}/rest/v1/rpc/process_stripe_event`, {
        method: "POST",
        headers: adminHeaders,
        body: JSON.stringify({ p_event: event }),
        redirect: "error",
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return reply(500, "PROCESSING_FAILED");
      const outcome = await response.json().catch(() => null);
      if (typeof outcome !== "string") return reply(500, "PROCESSING_FAILED");
      return reply(200, outcome);
    } catch {
      return reply(500, "PROCESSING_FAILED");
    }
  };
}
