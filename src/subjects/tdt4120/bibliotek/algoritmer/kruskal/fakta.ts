import type { AlgorithmFacts } from "../fakta";

export const KRUSKAL_FACTS = {
  summary: "Legger til den letteste kanten som ikke lager en sykel.",
  problem: "Gitt en sammenhengende, urettet, vektet graf, returner kantene i et minimalt spenntre.",
  idea: "Sorter alle kantene i ikke-synkende vekt. Start med én mengde per node. For hver kant $uv$, sammenlign røttene. Er de ulike, ta kanten og slå sammen mengdene. Er de like, hopp over kanten.",
  requirements: [
    "Vekter kan være like eller negative. På en usammenhengende graf gir algoritmen en minimal spennskog.",
  ],
  runtimes: [
    { case: "Sammenhengende, enkel graf", time: "$O(E \\lg V)$", why: "Sortering i $O(E\\lg E)$, deretter $O((V+E)\\alpha(V))$ for skogen. Sammenheng gir $V\\le E+1$. For en enkel graf gir $E=O(V^2)$ også grensen $O(E\\lg V)$." },
  ],
  variables: "$E$ = antall kanter, $V$ = antall noder",
  correctness: { claim: "Mengdene er komponentene dannet av valgte kanter. Når $uv$ velges, respekterer snittet rundt komponenten til $u$ de valgte kantene. En lettere kant over snittet ville blitt behandlet før. Den ville blitt valgt, fordi endene ligger i ulike komponenter, og da ville den vært blant de valgte kantene og krysset snittet. Det strider mot at snittet respekterer de valgte kantene. Dermed er $uv$ lett over snittet og trygg." },
  properties: [
    { text: "Kantlisten og en disjunkt-mengde-skog holder orden på flere deltrær samtidig. Til forskjell fra Prim må kantene sorteres, med mindre de allerede er i riktig rekkefølge." },
  ],
} satisfies AlgorithmFacts;
