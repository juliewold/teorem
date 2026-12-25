import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 5, like the rest of the code for heaps. */
export const MAX_HEAPIFY_CODE: CodeLine[] = [
  { hdr: true, t: "MAX-HEAPIFY(A, i)" },
  { n: "1", ln: 1, t: "l = LEFT(i)", m: "Venstre barn av i ligger på plass 2i." },
  { n: "2", ln: 2, t: "r = RIGHT(i)", m: "Høyre barn av i ligger på plass 2i + 1." },
  { n: "3", ln: 3, t: "if l ≤ A.size and A[l] > A[i]", m: "Finnes venstre barn i heapen, og er det større enn forelderen?" },
  { n: "4", ln: 4, t: "  m = l", m: "Ja: det største så langt er venstre barn." },
  { n: "5", ln: 5, t: "else m = i", m: "Nei: forelderen er størst så langt." },
  { n: "6", ln: 6, t: "if r ≤ A.size and A[r] > A[m]", m: "Finnes høyre barn i heapen, og er det større enn det største så langt?" },
  { n: "7", ln: 7, t: "  m = r", m: "Ja: høyre barn er det største." },
  { n: "8", ln: 8, t: "if m ≠ i", m: "Er det største et barn? Da er heapegenskapen brutt." },
  { n: "9", ln: 9, t: "  exchange A[i] with A[m]", m: "Bytt forelderen med det største barnet." },
  { n: "10", ln: 10, t: "  MAX-HEAPIFY(A, m)", m: "Forelderen er nå på riktig plass. Det bytte barnet kan ha brutt heapen lenger ned, så vi fortsetter der." }
];
