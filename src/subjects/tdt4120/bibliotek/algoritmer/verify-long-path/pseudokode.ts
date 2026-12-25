import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

// The slides only check the length, the ends and the edges. The lines after «utvidelse» are ours: a long path must be simple.
export const VERIFY_LONG_PATH_CODE: readonly CodeLine[] = [
  { hdr: true, t: "VERIFY-LONG-PATH(G, u, v, k; p, n)" },
  { n: "1", ln: 1, t: "if n − 1 < k" },
  { n: "2", ln: 2, t: "  return FALSE" },
  { n: "3", ln: 3, t: "if p[1] ≠ u or p[n] ≠ v" },
  { n: "4", ln: 4, t: "  return FALSE" },
  { n: "5", ln: 5, t: "for i = 1 to n − 1" },
  { n: "6", ln: 6, t: "  if (p[i], p[i + 1]) ∉ G.E" },
  { n: "7", ln: 7, t: "    return FALSE" },
  { n: "8", ln: 8, t: "// utvidelse: stien må være enkel" },
  { n: "9", ln: 9, t: "for i = 1 to n − 1" },
  { n: "10", ln: 10, t: "  for j = i + 1 to n" },
  { n: "11", ln: 11, t: "    if p[i] = p[j]" },
  { n: "12", ln: 12, t: "      return FALSE" },
  { n: "13", ln: 13, t: "return TRUE" },
];
