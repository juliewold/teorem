import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 10. Line 1 compares, and lines 2 and 3 update. */
export const RELAX_CODE: CodeLine[] = [
  { hdr: true, t: "Relax(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)" },
  { n: "3", ln: 3, t: "  v.π = u" },
];
