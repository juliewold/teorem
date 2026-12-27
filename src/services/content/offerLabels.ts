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

// A short text for what an offer includes, such as "Inkluderer forelesning 2–12". Lectures are keyed as "f<number>" in
// the pilot; other keys are counted. Null when the offer has no items.
export function offerScopeText(items: readonly OfferItemState[]): string | undefined {
  if (items.length === 0) return undefined;
  if (items.some(item => item.feature_id === null && item.item_id === null)) return "Inkluderer hele faget";
  const lectureKeys = [...new Set(items.flatMap(item => (item.item_id === null ? [] : [item.item_id])))];
  if (lectureKeys.length === 0) return "Inkluderer alt innhold i valgte deler av faget";
  const numbers = lectureKeys.map(key => /^f(\d+)$/.exec(key)?.[1]).filter((n): n is string => n !== undefined).map(Number);
  if (numbers.length !== lectureKeys.length) {
    return `Inkluderer ${lectureKeys.length} ${lectureKeys.length === 1 ? "forelesning" : "forelesninger"}`;
  }
  numbers.sort((a, b) => a - b);
  const contiguous = numbers.every((n, i) => i === 0 || n === numbers[i - 1] + 1);
  if (numbers.length === 1) return `Inkluderer forelesning ${numbers[0]}`;
  if (contiguous) return `Inkluderer forelesning ${numbers[0]}–${numbers[numbers.length - 1]}`;
  return `Inkluderer forelesning ${numbers.join(", ")}`;
}
