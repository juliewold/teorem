import type { AlgorithmFacts } from "../fakta";

export const DAG_FACTS = {
  summary: "Korteste vei i en rettet asyklisk graf, ved å gå gjennom noder i topologisk rekkefølge. Hver kant behandles bare én gang.",
  problem: "Gitt en rettet asyklisk graf med vekter og kilde $s$, finn alle avstander fra $s$ og forgjengerne. Unåbare noder har $d=\\infty$.",
  idea: "Sorter topologisk. Initialiser og skann nodene i sortert rekkefølge. Relakser utkantene til noden du står ved. Eksempel: $s\\to a$ med 3 og $a\\to b$ med −2 gir $d[a]=3$, så $d[b]=1$.",
  runtimes: [
    { case: "Nabolister", time: "$\\Theta(V+E)$", why: "CLRS 4, s. 617. Topologisk sortering og én RELAX per kant." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: {
    claim: "Når en node behandles, er alle inn-naboene allerede behandlet. Siste kant på en korteste sti er derfor relaksert fra et riktig estimat. Dette er bottom-up DP: behold minimum fra innkantene, med $d[s]=0$ og $\\infty$ der ingen vei finnes.",
  },
  properties: [
    { text: "Én gjennomgang etter topologisk sortering, også med negative vekter. Krever en DAG." },
  ],
} satisfies AlgorithmFacts;
