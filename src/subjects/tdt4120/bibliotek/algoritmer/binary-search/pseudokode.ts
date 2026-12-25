import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** The recursive version from the curriculum (appendix D). */
export const BISECT_CODE: CodeLine[] = [
  { hdr: true, t: "BISECT(A, p, r, v)" },
  { n: "1", ln: 1, t: "if p ≤ r", m: "Har vi fortsatt et segment å lete i? Hvis ikke, finnes ikke v." },
  { n: "2", ln: 2, t: "  q = ⌊(p + r)/2⌋", m: "Midtpunktet i segmentet A[p…r]." },
  { n: "3", ln: 3, t: "  if v == A[q]", m: "Er midtverdien lik v? Da er vi ferdige." },
  { n: "4", ln: 4, t: "    return q", m: "Fant v på plass q." },
  { n: "5", ln: 5, t: "  elseif v < A[q]", m: "v kan bare ligge til venstre for q." },
  { n: "6", ln: 6, t: "    return BISECT(A, p, q − 1, v)", m: "Fjern høyre halvdel og søk i venstre." },
  { n: "7", ln: 7, t: "  else return BISECT(A, q + 1, r, v)", m: "Fjern venstre halvdel og søk i høyre." },
  { n: "8", ln: 8, t: "return nil", m: "Tomt segment: v finnes ikke i A." },
];

/** The iterative version. */
export const BISECT_ITERATIVE_CODE: CodeLine[] = [
  { hdr: true, t: "BISECT′(A, p, r, v)" },
  ...["while p ≤ r", "  q = ⌊(p + r)/2⌋", "  if v == A[q]", "    return q", "  else if v < A[q]", "    r = q − 1", "  else p = q + 1", "return nil"]
    .map((t, index) => ({ n: String(index + 1), ln: index + 1, t })),
];
