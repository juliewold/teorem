import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const STACK_CODE: readonly CodeLine[] = [
  { hdr: true, t: "STACK-EMPTY(S)" },
  { n: "SE1", ln: 1, t: "if S.top == 0" },
  { n: "SE2", ln: 2, t: "  return TRUE" },
  { n: "SE3", ln: 3, t: "else return FALSE" },
  { hdr: true, t: "PUSH(S, x)" },
  { n: "PU1", ln: 1, t: "if S.top == S.size" },
  { n: "PU2", ln: 2, t: "  error \"overflow\"" },
  { n: "PU3", ln: 3, t: "else S.top = S.top + 1" },
  { n: "PU4", ln: 4, t: "  S[S.top] = x" },
  { hdr: true, t: "POP(S)" },
  { n: "PO1", ln: 1, t: "if STACK-EMPTY(S)" },
  { n: "PO2", ln: 2, t: "  error \"underflow\"" },
  { n: "PO3", ln: 3, t: "else S.top = S.top − 1" },
  { n: "PO4", ln: 4, t: "  return S[S.top + 1]" },
];
