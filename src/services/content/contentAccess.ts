import { supabase } from "../../lib/supabase";
import type { OfferState } from "./offerLabels.ts";

export { lockedFeatureIds, offerScopeText, type OfferItemState, type OfferState } from "./offerLabels.ts";

// Content offers and access, shared by every subject. The server decides every access question; the browser only asks
// and shows the answer. The same tables and functions cover a whole subject, one feature, one lecture and future packages.

export type ContentOffer = {
  id: string;
  title: string;
  description: string;
  price_ore: number;
  is_published: boolean;
};

export type OfferItem = {
  id: string;
  offer_id: string;
  subject_id: string;
  feature_id: string | null;
  item_id: string | null;
};

export type OfferWithItems = ContentOffer & { content_offer_items: OfferItem[] };

export class ContentLockedError extends Error {
  readonly code = "CONTENT_ACCESS_DENIED";
  constructor() {
    super("Innholdet er låst.");
    this.name = "ContentLockedError";
  }
}

export class CheckoutError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(checkoutMessage(code));
    this.name = "CheckoutError";
    this.code = code;
  }
}

export function formatPrice(priceOre: number) {
  if (priceOre === 0) return "Gratis";
  return new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK", maximumFractionDigits: 0 }).format(priceOre / 100);
}

export function checkoutMessage(code: string) {
  switch (code) {
    case "UNAUTHENTICATED": return "Logg inn for å kjøpe tilgang.";
    case "REGISTERED_ACCOUNT_REQUIRED": return "Du må ha en vanlig konto for å kjøpe tilgang.";
    case "ALREADY_HAS_ACCESS": return "Du har allerede tilgang til dette.";
    case "CHECKOUT_IN_PROGRESS": return "Det finnes allerede en betaling i gang for dette. Fullfør eller avbryt den først.";
    case "OFFER_NOT_FOUND": return "Tilbudet finnes ikke lenger.";
    case "FREE_OFFER": return "Dette er gratis, og krever ikke kjøp.";
    case "NOT_AVAILABLE": return "Betaling er ikke tilgjengelig akkurat nå.";
    default: return "Noe gikk galt. Prøv igjen.";
  }
}

// The published offers of one subject, with what the signed-in user has. The server decides each answer.
export type SubjectOffer = OfferState & { title: string; description: string };

export async function listSubjectOffers(subjectId: string): Promise<SubjectOffer[]> {
  const { data, error } = await supabase.rpc("subject_offers", { p_subject_id: subjectId });
  if (error || !Array.isArray(data)) throw new Error("Tilbudene kunne ikke hentes.");
  return data as SubjectOffer[];
}

// Which of the given lectures are locked for the caller, and which are covered by a free offer.
export type LectureAccess = { locked: ReadonlySet<string>; free: ReadonlySet<string> };

export const NO_LECTURE_ACCESS: LectureAccess = { locked: new Set(), free: new Set() };

export async function getLectureAccess(subjectId: string, featureId: string, keys: string[]): Promise<LectureAccess> {
  if (keys.length === 0) return NO_LECTURE_ACCESS;
  const { data, error } = await supabase.rpc("subject_access_state", { p_subject_id: subjectId, p_feature_id: featureId, p_item_ids: keys });
  if (error || !data || typeof data !== "object") throw new Error("Tilgangen kunne ikke sjekkes.");
  const state = data as { locked?: string[]; free?: string[] };
  return { locked: new Set(state.locked ?? []), free: new Set(state.free ?? []) };
}

export async function startCheckout(offerId: string, returnPath: string) {
  const { data, error } = await supabase.functions.invoke<{ url?: string }>("create-checkout-session", {
    body: { offerId, returnPath },
  });
  if (error) {
    const body = await (error as { context?: Response }).context?.json?.().catch(() => null) as { code?: string } | null;
    throw new CheckoutError(body?.code ?? "UNKNOWN");
  }
  if (typeof data?.url !== "string") throw new CheckoutError("NOT_AVAILABLE");
  window.location.assign(data.url);
}

// The subjects the signed-in user has paid for or been given access to, whether or not they are chosen on Min side.
export async function listPurchasedSubjectIds(): Promise<string[]> {
  const { data, error } = await supabase.rpc("purchased_subject_ids");
  if (error || !Array.isArray(data)) throw new Error("Tilgangen din kunne ikke hentes.");
  return data as string[];
}

export type MyPurchase = {
  id: string;
  status: "pending" | "paid" | "failed" | "expired" | "refunded" | "review";
  amount_ore: number;
  created_at: string;
  paid_at: string | null;
  refunded_at: string | null;
  offer: { title: string } | null;
};

// The signed-in user's purchases, newest first. Row level security limits the result to their own rows.
export async function listMyPurchases(): Promise<MyPurchase[]> {
  const { data, error } = await supabase.from("purchases")
    .select("id, status, amount_ore, created_at, paid_at, refunded_at, offer:content_offers(title)")
    .order("created_at", { ascending: false });
  if (error || !data) throw new Error("Kjøpshistorikken din kunne ikke hentes.");
  return data as unknown as MyPurchase[];
}

export async function listOffersWithItems(): Promise<OfferWithItems[]> {
  const { data, error } = await supabase.from("content_offers")
    .select("id, title, description, price_ore, is_published, content_offer_items(id, offer_id, subject_id, feature_id, item_id)")
    .order("sort_order", { ascending: true });
  if (error || !data) throw new Error("Tilbudene kunne ikke hentes.");
  return data as unknown as OfferWithItems[];
}

export async function createOffer(offer: { id: string; title: string; price_ore: number; is_published: boolean }) {
  const { error } = await supabase.from("content_offers").insert(offer);
  if (error) throw new Error(error.code === "23505" ? "Det finnes allerede et tilbud med denne ID-en." : "Tilbudet kunne ikke lagres.");
}

export async function updateOffer(id: string, patch: Partial<Pick<ContentOffer, "title" | "price_ore" | "is_published">>) {
  const { error } = await supabase.from("content_offers").update(patch).eq("id", id);
  if (error) throw new Error("Tilbudet kunne ikke oppdateres.");
}

export async function addOfferItem(item: { offer_id: string; subject_id: string; feature_id: string | null; item_id: string | null }) {
  const { error } = await supabase.from("content_offer_items").insert(item);
  if (error) throw new Error(error.code === "23505" ? "Dette innholdet ligger allerede i tilbudet." : "Innholdet kunne ikke legges til.");
}

export async function removeOfferItem(id: string) {
  const { error } = await supabase.from("content_offer_items").delete().eq("id", id);
  if (error) throw new Error("Innholdet kunne ikke fjernes.");
}

export type AdminGrant = { id: string; username: string | null; source_type: string; status: string; note: string | null; granted_at: string };

export async function adminGrantOfferAccess(username: string, offerId: string, note: string) {
  const { error } = await supabase.rpc("admin_grant_offer_access", { p_username: username, p_offer_id: offerId, p_note: note });
  if (error) throw new Error(grantMessage(error.message));
}

export async function adminRevokeOfferAccess(grantId: string) {
  const { error } = await supabase.rpc("admin_revoke_offer_access", { p_grant_id: grantId });
  if (error) throw new Error("Tilgangen kunne ikke fjernes.");
}

export async function adminListOfferGrants(offerId: string): Promise<AdminGrant[]> {
  const { data, error } = await supabase.rpc("admin_list_offer_grants", { p_offer_id: offerId });
  if (error || !data) throw new Error("Tilgangene kunne ikke hentes.");
  return data as AdminGrant[];
}

function grantMessage(message: string) {
  if (message.includes("USER_NOT_FOUND")) return "Fant ingen bruker med dette brukernavnet.";
  if (message.includes("OFFER_NOT_FOUND")) return "Tilbudet finnes ikke.";
  return "Tilgangen kunne ikke gis.";
}
