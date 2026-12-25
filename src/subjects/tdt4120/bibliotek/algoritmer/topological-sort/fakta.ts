import type { AlgorithmFacts } from "../fakta";

export const TOPOLOGICAL_SORT_FACTS = {
  summary: "Ordner noder i en rettet asyklisk graf slik at alle kanter peker fremover.",
  problem: "Gitt en rettet asyklisk graf, returner alle nodene i en rekkefølge der $u$ står før $v$ for hver kant $u\\to v$.",
  idea: "Kjør DFS fra alle hvite røtter. Legg noden fremst i lista når den blir svart. Ved håndregning: skriv nodene når de avsluttes, og les listen baklengs.",
  requirements: [
    "Grafen må være en DAG. Den viste prosedyren forutsetter dette. En bakoverkant kan brukes til å avvise en syklisk graf.",
  ],
  runtimes: [
    { case: "Med nabolister", time: "$\\Theta(V+E)$", why: "DFS pluss $V$ innsettinger fremst i en lenket liste, hver i konstant tid." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Når DFS sjekker $u\\to v$, er $v$ enten hvit og blir ferdig før vi vender tilbake til $u$, eller svart og allerede ferdig. Grå ville gitt en sykel. Derfor er $f[u]>f[v]$ for hver kant." },
  properties: [
    { text: "DFS gir rekkefølgen uten å sortere sluttidene separat. Flere løsninger kan være riktige, avhengig av rot- og naborekkefølge." },
  ],
} satisfies AlgorithmFacts;
