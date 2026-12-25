import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 3: MERGE-SORT (pages 278–284) and MERGE with sentinels (pages 191–198). */
export const MERGE_SORT_CODE: CodeLine[] = [
  { hdr: true, t: "MERGE-SORT(A, p, r)" },
  { n: "1", ln: 1, t: "if p ≥ r", m: "Tomt segment eller ett element? Da er det allerede sortert." },
  { n: "2", ln: 2, t: "  return", m: "Grunntilfellet: ingenting å gjøre." },
  { n: "3", ln: 3, t: "q = ⌊(p + r)/2⌋", m: "Finn midten. Segmentet deles i A[p : q] og A[q + 1 : r]." },
  { n: "4", ln: 4, t: "MERGE-SORT(A, p, q)", m: "Sorter venstre halvdel. Et rekursivt kall, som deler den enda en gang." },
  { n: "5", ln: 5, t: "MERGE-SORT(A, q + 1, r)", m: "Sorter høyre halvdel. Også et rekursivt kall." },
  { n: "6", ln: 6, t: "MERGE(A, p, q, r)", m: "Begge halvdelene er sortert. Flett dem sammen." },
  { hdr: true, t: "MERGE(A, p, q, r)" },
  { n: "M1", ln: 1, t: "copy into L and R", m: "Kopier A[p : q] til L og A[q + 1 : r] til R. Sett ∞ sist i begge: vaktposten." },
  { n: "M2", ln: 2, t: "for k = p to r", m: "Fyll A[p : r] med ett element per runde." },
  { n: "M3", ln: 3, t: "  if L[i] ≤ R[j]", m: "Sammenlign de to minste elementene som ikke er brukt." },
  { n: "M4", ln: 4, t: "    A[k] = L[i]", m: "Venstre er minst (eller lik). Skriv det til A[k]." },
  { n: "M5", ln: 5, t: "    i = i + 1", m: "Neste element i L rykker frem." },
  { n: "M6", ln: 6, t: "  else A[k] = R[j]", m: "Ellers er høyre minst. Skriv det til A[k]." },
  { n: "M7", ln: 7, t: "    j = j + 1", m: "Neste element i R rykker frem." },
];
