import { createStripeWebhookHandler } from "./handler.ts";

Deno.serve(createStripeWebhookHandler({
  url: Deno.env.get("SUPABASE_URL") ?? "",
  secretKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  webhookSecret: Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "",
  enabled: Deno.env.get("PAYMENTS_ENABLED") === "true",
  allowLocal: Deno.env.get("PAYMENTS_ALLOW_LOCAL") === "true",
}));
