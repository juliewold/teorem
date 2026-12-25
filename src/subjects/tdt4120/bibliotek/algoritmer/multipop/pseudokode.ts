import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const MULTIPOP_CODE: readonly CodeLine[] = [
  { hdr: true, t: "MULTIPOP(S, k)" },
  { n: 1, ln: 1, t: "while not STACK-EMPTY(S) and k > 0" },
  { n: 2, ln: 2, t: "  POP(S)" },
  { n: 3, ln: 3, t: "  k = k − 1" },
];
