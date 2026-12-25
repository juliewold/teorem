import type { AlgorithmFacts } from "../fakta";

export const BIPARTITE_MATCHING_FACTS = {
  summary: "Gjør en bipartitt graf om til et flytnett med kapasitet 1. Antall par er maks-flyten.",
  problem: "Gitt en bipartitt graf, finn en matching med flest mulig kanter. Hver node kan brukes høyst én gang.",
  idea: "Rett kantene fra venstre til høyre. Legg til kanter fra $s$ til venstresiden og fra høyresiden til $t$. Gi alle kantene kapasitet 1. Finn heltallig maks-flyt og velg kantene mellom sidene som har flyt 1.",
  runtimes: [
    { case: "Alle tilfeller", time: "$O(VE)$", why: "I det reduserte nettet er $V=O(E)$. En enhet per runde og høyst $V$ par gir $O(VE)$ totalt." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "En matching på $k$ kanter sender én enhet langs hver av $k$ stier fra $s$ til $t$. Omvendt gir en heltallig flyt på $k$ akkurat $k$ par: enhetskapasitetene ved $s,t$ og flytbevaring hindrer at en node brukes to ganger. Derfor svarer en maksimal flytverdi til størst mulig matching." },
  properties: [
    { text: "Reduksjonen lar en generell flytalgoritme omgjøre tidligere par via bakoverkanter. Heltallsteoremet sikrer at Ford-Fulkerson gir flyt 0 eller 1, slik at parene kan leses ut direkte." },
  ],
} satisfies AlgorithmFacts;
