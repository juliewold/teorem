import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 4. */
export const RADIX_SORT_CODE: CodeLine[] = [
  { hdr: true, t: "RADIX-SORT(A, n, d)" },
  { n: "1", ln: 1, t: "for i = 1 to d", m: "Gå gjennom sifrene, fra det minste (i = 1) til det største (i = d)." },
  { n: "2", ln: 2, t: "  sort A[1 : n] on digit i", m: "Sorter hele tall etter siffer i. Sorteringen må være stabil." }
];

/** The two mistakes from the slides (pages 225 and 235): from the most significant digit, and with an unstable sort. */
export const WRONG_DIRECTION_CODE: CodeLine[] = [
  { hdr: true, t: "RADIX-SORT (feil retning)" },
  { n: "1", ln: 1, t: "for i = d downto 1", m: "Feil retning: starter med det viktigste sifferet." },
  { n: "2", ln: 2, t: "  sort A[1 : n] on digit i", m: "Sorter hele tall etter siffer i." }
];
export const UNSTABLE_CODE: CodeLine[] = [
  { hdr: true, t: "RADIX-SORT (ustabil subrutine)" },
  { n: "1", ln: 1, t: "for i = 1 to d", m: "Riktig retning." },
  { n: "2", ln: 2, t: "  sort A on digit i (unstable)", m: "Subrutinen er ikke stabil." }
];
