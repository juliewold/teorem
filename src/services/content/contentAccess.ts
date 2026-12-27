import { supabase } from "../../lib/supabase";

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
    case "OFFER_NOT_FOUND": return "Tilbudet finnes ikke lenger.";
    case "FREE_OFFER": return "Dette er gratis, og krever ikke kjøp.";
    case "NOT_AVAILABLE": return "Betaling er ikke tilgjengelig akkurat nå.";
    default: return "Noe gikk galt. Prøv igjen.";
  }
}

// Paid offers that include one lecture, published only. Free offers are not sold.
export async function listBuyableOffers(subjectId: string, featureId: string, itemId: string): Promise<ContentOffer[]> {
  const { data, error } = await supabase.from("content_offer_items")
    .select("offer:content_offers(id, title, description, price_ore, is_published)")
    .eq("subject_id", subjectId)
    .or(`feature_id.is.null,feature_id.eq.${featureId}`)
    .or(`item_id.is.null,item_id.eq.${itemId}`);
  if (error || !data) throw new Error("Tilbudene kunne ikke hentes.");
  const offers = data.map(row => row.offer as unknown as ContentOffer | null).filter((offer): offer is ContentOffer => Boolean(offer));
  const unique = new Map(offers.filter(offer => offer.is_published && offer.price_ore > 0).map(offer => [offer.id, offer]));
  return [...unique.values()];
}

// Which lectures of a feature are locked for the signed-in user. Offers the database hides from this user are not known
// here; a locked lecture that the list misses is still refused by the server, and its page says so.
export async function getLockedLectures(subjectId: string, featureId: string, keys: string[]): Promise<Set<string>> {
  const [items, grants] = await Promise.all([
    supabase.from("content_offer_items")
      .select("item_id, feature_id, offer:content_offers(id, price_ore, is_published)")
      .eq("subject_id", subjectId)
      .or(`feature_id.is.null,feature_id.eq.${featureId}`),
    supabase.from("content_access_grants").select("offer_id").eq("status", "active"),
  ]);
  if (items.error || !items.data || grants.error || !grants.data) throw new Error("Tilgangen kunne ikke sjekkes.");
  const granted = new Set(grants.data.map(grant => grant.offer_id as string));
  const rows = items.data.map(row => ({ itemId: row.item_id as string | null, offer: row.offer as unknown as { id: string; price_ore: number; is_published: boolean } | null }));
  const entitled = (offer: { id: string; price_ore: number; is_published: boolean }) =>
    granted.has(offer.id) || (offer.price_ore === 0 && offer.is_published);
  return new Set(keys.filter(key => rows.some(row => row.offer && (row.itemId === null || row.itemId === key) && !entitled(row.offer))));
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

export type MyAccess = { id: string; source_type: string; granted_at: string; offer: { id: string; title: string } | null };

// The signed-in user's active access. Row level security limits the result to their own rows.
export async function listMyAccess(): Promise<MyAccess[]> {
  const { data, error } = await supabase.from("content_access_grants")
    .select("id, source_type, granted_at, offer:content_offers(id, title)")
    .eq("status", "active")
    .order("granted_at", { ascending: false });
  if (error || !data) throw new Error("Tilgangen din kunne ikke hentes.");
  return data as unknown as MyAccess[];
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
