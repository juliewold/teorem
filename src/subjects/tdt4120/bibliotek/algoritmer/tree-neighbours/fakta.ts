import type { AlgorithmFacts } from "../fakta";

export const TREE_NEIGHBOURS_FACTS = {
  summary: "Finner minste og største nøkkel, og nøkkelen som kommer rett etter (Successor) eller rett før (Predecessor) i et binært søketre.",
  problem: "Gitt en node $x$ i et binært søketre, returner minimum eller maksimum i deltreet, eller noden rett etter eller før $x$ i inorder. Hvis ingen nabo finnes, returner NIL.",
  idea: "Minimum følger venstre barn så lenge det finnes, maksimum høyre. Successor tar minimum i høyre deltre hvis det finnes. Ellers følger den foreldrepekere til den først kommer opp fra et venstre barn. Predecessor bytter høyre og venstre.",
  requirements: [
    "Inputnoden er forskjellig fra NIL. Søk oppover bruker foreldrepekere.",
  ],
  runtimes: [
    { case: "Verste", time: "$O(h)$", why: "Følger én sti ned eller opp. I et skjevt tre kan en slik sti inneholde alle $n$ noder." },
  ],
  variables: "$h$ = høyden målt i kanter, $n$ = antall noder",
  correctness: { claim: "Inorder besøker venstre deltre, noden og høyre deltre. Etter noden kommer derfor først venstre ytterkant av høyre deltre. Uten høyre deltre er det den første ubesøkte forfaren. Forgjengeren følger den omvendte rekkefølgen." },
  properties: [
    { text: "Finner nærmeste nabo i inorder ved å følge én sti. En haug gir rask tilgang til ekstremverdien, men har ingen tilsvarende søketreorden." },
  ],
} satisfies AlgorithmFacts;
