import { chipStep, indexOf, valueOf, type ChipStep } from "../../visninger/brikkesteg";

/** 457 and 451 have the same first two digits, so only a stable sort gets them in the right order. */
export const RADIX_SORT_EXAMPLE = [457, 329, 451, 839];

/** Digit 1 is the ones, digit 2 the tens, and so on. */
export const digitOf = (value: number, digit: number) => Math.floor(value / 10 ** (digit - 1)) % 10;

/** Sorts on one digit. Numbers with the same digit keep their order. */
export function sortByDigit(values: readonly number[], digit: number) {
  return groupByDigit(values, digit).flat();
}
/** Numbers with the same digit get the opposite order. This shows what goes wrong without stability. */
export function sortByDigitUnstable(values: readonly number[], digit: number) {
  return groupByDigit(values, digit).flatMap(group => group.reverse());
}
function groupByDigit(values: readonly number[], digit: number) {
  const groups: number[][] = Array.from({ length: 10 }, () => []);
  for (const value of values) groups[digitOf(value, digit)].push(value);
  return groups;
}

/** `ties` are the numbers with the same digit in this round. */
export type RadixSortView = { rowIn: number[]; rowOut?: number[]; digit?: number; label: string; ties: number[]; isSorted?: boolean };
/** The correct one, and the two mistakes: "feil" starts with the hundreds, and "ustabil" sorts the tens with an unstable sort. */
export type RadixVariant = "riktig" | "feil" | "ustabil";

const DIGIT_NAMES = ["enere", "tiere", "hundrere"];

/** Runs Radix-Sort on the example. */
export function radixSortSteps(variant: RadixVariant): ChipStep<RadixSortView>[] {
  const steps: ChipStep<RadixSortView>[] = [];
  let row = RADIX_SORT_EXAMPLE;
  const list = (values: readonly number[], role = "b") => `⟨${values.map(value => valueOf(role, value)).join(", ")}⟩`;

  steps.push(chipStep({
    line: "1", heading: `A = ${list(row)}`,
    text: variant === "feil" ? "Feil variant: vi sorterer fra venstre siffer mot høyre." : "Vi sorterer etter ett siffer om gangen, fra det minste.",
    vars: [["n", row.length, "n"], ["d", 3, "d"]], figure: { rowIn: row, label: "Start", ties: [] },
  }));
  for (const digit of variant === "feil" ? [3, 2, 1] : [1, 2, 3]) {
    const before = row, isUnstable = variant === "ustabil" && digit === 2;
    const ties = before.filter(value => before.some(other => other !== value && digitOf(other, digit) === digitOf(value, digit)));
    row = (isUnstable ? sortByDigitUnstable : sortByDigit)(before, digit);
    steps.push(chipStep({
      line: "1", vars: [["i", digit, "i"]], counters: [["Siffer", digit]],
      heading: `Sorter på ${DIGIT_NAMES[digit - 1]} (siffer ${indexOf("i", digit)}):   ${before.map(value => `${valueOf("b", value)}→${valueOf("i", digitOf(value, digit))}`).join(",  ")}`,
      text: ties.length ? `${ties.map(value => valueOf("b", value)).join(" og ")} har samme siffer. Stabil sortering beholder rekkefølgen mellom dem.` : "Alle tall har ulikt siffer her, så rekkefølgen er klar.",
      figure: { rowIn: before, digit, label: `Siffer ${digit}`, ties },
    }), chipStep({
      line: "2", vars: [["i", digit, "i"]], counters: [["Siffer", digit]],
      heading: `Ny rekkefølge: ${list(row)}`,
      text: isUnstable ? "Ustabil sortering snudde rekkefølgen mellom like sifre. Det ble feil." : "Resultatet etter denne runden.",
      figure: { rowIn: before, rowOut: row, digit, label: `Etter siffer ${digit}`, ties: [] },
    }));
  }

  const isSorted = row.every((value, index) => index === 0 || row[index - 1] <= value);
  // The last sorting is still the active line.
  steps.push(chipStep({
    line: "2", final: true, heading: `Resultat: ${list(row, isSorted ? "g" : "b")}`,
    text: variant === "riktig"
      ? `Algoritmen har sortert etter alle tre siffer. Stabiliteten gjorde at ${valueOf("b", 451)} og ${valueOf("b", 457)} er i riktig rekkefølge.`
      : isSorted ? "Denne varianten ga riktig resultat for dette eksemplet." : "Algoritmen har ikke sortert tallene, så svaret er feil.",
    figure: { rowIn: row, rowOut: row, label: "Resultat", ties: [], isSorted },
  }));
  return steps;
}
