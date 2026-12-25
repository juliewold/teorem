import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const DIRECT_ADDRESS_CODE: readonly CodeLine[] = [
  { hdr: true, t: "DIRECT-ADDRESS-SEARCH(T, k)" },
  { n: 1, ln: 1, t: "return T[k]" },
  { hdr: true, t: "DIRECT-ADDRESS-INSERT(T, x)" },
  { n: 1, ln: 1, t: "T[x.key] = x" },
  { hdr: true, t: "DIRECT-ADDRESS-DELETE(T, x)" },
  { n: 1, ln: 1, t: "T[x.key] = NIL" },
];
