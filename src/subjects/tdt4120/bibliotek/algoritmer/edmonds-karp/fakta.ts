import type { AlgorithmFacts } from "../fakta";

export const EDMONDS_KARP_FACTS = {
  summary: "Ford-Fulkerson der forøkende stier velges med BFS, altså færrest kanter. Pseudokoden er den samme som Ford-Fulkerson. Forskjellen er at stien velges med BFS.",
  problem: "Finn maksimal flyt i et rettet nett med ikke-negative kapasiteter, kilde $s$ og sluk $t$.",
  idea: "Bygg restnettet. Bruk BFS fra $s$ og følg forgjengerne fra $t$ for å finne en sti med færrest kanter. Oppdater flyten med flaskehalsen som i Ford-Fulkerson, og søk på nytt.",
  runtimes: [
    { case: "Alle tilfeller", time: "$O(VE^2)$", why: "Hver runde metter minst én restkant. Samme rettede kant kan bli kritisk $O(V)$ ganger fordi BFS-avstanden til starten må øke med minst 2 mellom gangene. Det gir $O(VE)$ runder. Hver BFS tar $O(V+E)=O(E)$ når $V=O(E)$." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Når BFS ikke finner en sti, beviser snittet rundt de nåbare nodene at flyten er maksimal. BFS-avstandene fra $s$ kan ikke synke etter en økning: nye restkanter er reverser av kanter på en korteste sti og går ett lag bakover. Før en mettet kant kan bli flaskehals igjen, må den motsatte retningen brukes. Da har avstanden til kantens start økt med minst 2." },
  properties: [
    { text: "Stivalget gir en polynomisk grense uavhengig av kapasitetsverdiene, også uten heltall. BFS kan gjøre mer arbeid per runde enn å ta første sti man finner." },
  ],
} satisfies AlgorithmFacts;
