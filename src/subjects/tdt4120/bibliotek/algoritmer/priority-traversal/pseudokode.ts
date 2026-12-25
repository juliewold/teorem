import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const PRIORITY_TRAVERSAL_CODE: CodeLine[] = [
  { hdr: true, t: "Generell traversering (appendiks F)" },
  ...[
    "merk s oppdaget og legg s i Q",
    "while Q ≠ ∅",
    "  u = ta ut noden med lavest prioritetstall",
    "  for each v ∈ G.Adj[u]",
    "    if v ikke er oppdaget",
    "      merk v oppdaget og legg v i Q",
    "  merk u ferdig"
  ].map((t, i) => ({ n: String(i + 1), ln: i + 1, t }))
];
