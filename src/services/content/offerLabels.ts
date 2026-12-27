// Pure helpers for the offers on the pages of a subject. No imports, so the node tests can load them directly.

export type OfferItemState = { feature_id: string | null; item_id: string | null; unlocked: boolean };
export type OfferState = { id: string; price_ore: number; owned: boolean; items: OfferItemState[] };

// The features that are locked as a whole: an offer covers the whole feature and the caller has not unlocked it.
export function lockedFeatureIds(offers: readonly OfferState[]): Set<string> {
  const locked = new Set<string>();
  for (const offer of offers) {
    for (const item of offer.items) {
      if (item.feature_id && item.item_id === null && !item.unlocked) locked.add(item.feature_id);
    }
  }
  return locked;
}
