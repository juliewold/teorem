import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const ACTIVITY_SELECTOR_CODE: readonly CodeLine[] = [
  { hdr: true, t: "Greedy-Activity-Selector(s, f, n)" },
  { n: "1", ln: 1, t: "A = {a1}", m: "Det lønner seg alltid å ta med første element. a1 slutter tidligst." },
  { n: "2", ln: 2, t: "k = 1", m: "k er indeksen til den siste valgte aktiviteten." },
  { n: "3", ln: 3, t: "for m = 2 to n", m: "Gå gjennom de andre aktivitetene (sortert etter sluttid)." },
  { n: "4", ln: 4, t: "  if s[m] ≥ f[k]", m: "Starter aₘ etter at aₖ er ferdig? Da overlapper de ikke." },
  { n: "5", ln: 5, t: "    A = A ∪ {a_m}", m: "Vi fant et lovlig intervall, og legger det til i løsningen." },
  { n: "6", ln: 6, t: "    k = m", m: "aₘ er nå det som slutter sist av de valgte." },
  { n: "7", ln: 7, t: "return A", m: "Den grådige løsningen er ferdig." },
];
