import { createCheckoutHandler } from "./handler.ts";

Deno.serve(createCheckoutHandler({
  url: Deno.env.get("SUPABASE_URL") ?? "",
  publicKey: Deno.env.get("SUPABASE_ANON_KEY") ?? "",
  secretKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  stripeSecretKey: Deno.env.get("STRIPE_SECRET_KEY") ?? "",
  siteUrl: Deno.env.get("CHECKOUT_SITE_URL") ?? "https://teorem.no",
  enabled: Deno.env.get("PAYMENTS_ENABLED") === "true",
  allowLocal: Deno.env.get("PAYMENTS_ALLOW_LOCAL") === "true",
}));
