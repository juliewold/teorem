import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const RECURSIVE_ACTIVITY_SELECTOR_CODE: readonly CodeLine[] = [
  { hdr: true, t: "Rec-Act-Sel(s, f, k, n)" },
  { n: "1", ln: 1, t: "m = k + 1" },
  { n: "2", ln: 2, t: "while m ≤ n and s[m] < f[k]" },
  { n: "3", ln: 3, t: "  m = m + 1" },
  { n: "4", ln: 4, t: "if m ≤ n" },
  { n: "5", ln: 5, t: "  S = Rec-Act-Sel(s, f, m, n)" },
  { n: "6", ln: 6, t: "  return {a_m} ∪ S" },
  { n: "7", ln: 7, t: "else return ∅" },
];
