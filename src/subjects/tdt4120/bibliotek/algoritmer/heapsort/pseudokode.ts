import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const HEAPSORT_CODE: CodeLine[] = [
  { hdr: true, t: "HEAPSORT(A, n)" },
  { n: "H1", ln: 1, t: "BUILD-MAX-HEAP(A, n)", m: "Gjør hele tabellen om til en maks-heap." },
  { n: "H2", ln: 2, t: "for i = n downto 2", m: "Hent ut det største elementet én gang for hver plass, bakfra." },
  { n: "H3", ln: 3, t: "  exchange A[1] with A[i]", m: "Det største står på toppen. Flytt det til plass i." },
  { n: "H4", ln: 4, t: "  A.size = A.size − 1", m: "Plass i er ferdig sortert, så den er ikke lenger en del av heapen." },
  { n: "H5", ln: 5, t: "  MAX-HEAPIFY(A, 1)", m: "Det nye elementet på toppen kan være for lite. Heapify fra roten." }
];
