// Input for the binary search simulation: a sorted list of whole numbers and the value to search for.
// The note editor and the lecture page both use these rules, so an invalid list is rejected in the same way everywhere.
export const BS_DEFAULT_VALUES = "2,5,8,12,16,23,38";
export const BS_DEFAULT_TARGET = "38";
export const BS_MAX_LENGTH = 12;

export type BsInput =
  | { ok: true; values: number[]; target: number }
  | { ok: false; error: string };

export function parseBsInput(valuesText: string, targetText: string): BsInput {
  const parts = valuesText
    .split(",")
    .map(part => part.trim())
    .filter(part => part !== "");
  if (parts.length === 0) {
    return { ok: false, error: "Listen er tom." };
  }
  if (parts.length > BS_MAX_LENGTH) {
    return { ok: false, error: `Listen kan ha høyst ${BS_MAX_LENGTH} tall.` };
  }
  const values = parts.map(Number);
  if (values.some(value => !Number.isInteger(value))) {
    return { ok: false, error: "Listen må bare inneholde hele tall, skilt med komma." };
  }
  if (values.some((value, index) => index > 0 && value < values[index - 1])) {
    return { ok: false, error: "Tallene i listen må stå i stigende rekkefølge." };
  }
  const trimmedTarget = targetText.trim();
  const target = Number(trimmedTarget);
  if (trimmedTarget === "" || !Number.isInteger(target)) {
    return { ok: false, error: "Søkeverdien må være et helt tall." };
  }
  return { ok: true, values, target };
}
