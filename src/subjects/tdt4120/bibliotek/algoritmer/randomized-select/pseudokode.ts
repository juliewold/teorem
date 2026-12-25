import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 4. */
export const RANDOMIZED_SELECT_CODE: CodeLine[] = [
  { hdr: true, t: "RS(A, p, r, i)" },
  { n: "1", ln: 1, t: "if p == r", m: "Bare ett element: det må være det vi leter etter." },
  { n: "2", ln: 2, t: "  return A[p]", m: "" },
  { n: "3", ln: 3, t: "q = Rand-Partition(A, p, r)", m: "Tilfeldig pivot, og delen rundt pivot. Samme som i Quicksort." },
  { n: "4", ln: 4, t: "k = q − p + 1", m: "Pivots rang i delarrayet A[p : r]." },
  { n: "5", ln: 5, t: "if i == k", m: "Pivot er det vi leter etter." },
  { n: "6", ln: 6, t: "  return A[q]", m: "" },
  { n: "7", ln: 7, t: "elseif i < k", m: "Det vi leter etter er minst pivot, så det er i venstre del." },
  { n: "8", ln: 8, t: "  return RS(A, p, q − 1, i)", m: "Fortsett bare i venstre del. Høyre del forkastes." },
  { n: "9", ln: 9, t: "else return RS(A, q + 1, r, i − k)", m: "Fortsett bare i høyre del. Rangen må trekkes fra med k elementer." }
];
