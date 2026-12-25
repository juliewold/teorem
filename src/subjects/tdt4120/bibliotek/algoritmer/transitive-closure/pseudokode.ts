import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 11 (page 65): one table T, updated in place. */
export const TRANSITIVE_CODE: CodeLine[] = [
  { hdr: true, t: "TRANSITIVE-CLOSURE'(G, n)" },
  { n: "1", t: "initialize T" },
  { n: "2", t: "for k = 1 to n" },
  { n: "3", t: "  for i = 1 to n" },
  { n: "4", t: "    for j = 1 to n" },
  { n: "5", t: "      t_ij = t_ij ∨ (t_ik ∧ t_kj)" },
  { n: "6", t: "return T" },
];
