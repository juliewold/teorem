import type { AlgorithmFacts } from "../fakta";

export const SCC_FACTS = {
  summary: "Finner grupper av noder der alle kan nå hverandre i rettet graf.",
  problem: "Gitt en rettet graf, del nodene i maksimale grupper der alle par kan nå hverandre begge veier.",
  idea: "Kjør DFS på $G$ og skriv nodene ved avslutning. Snu alle kanter. Start DFS på den snudde grafen med røttene i omvendt sluttidsrekkefølge. Hver gang du starter på en hvit rot, markerer det nye treet én komponent.",
  requirements: [
    "Bruk sluttidene fra første pass til rotvalg i andre pass. Hold nodene adskilt fra komponentene: en enkeltnode kan være en komponent uten en sykel.",
  ],
  runtimes: [
    { case: "Med nabolister", time: "$\\Theta(V+E)$", why: "To DFS-pass og én transponering. Legg hver ferdig node fremst ved første pass, så rotordenen fås uten separat sortering." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "For en kant fra komponent $C$ til en annen $D$ er største sluttid i $C$ større enn i $D$: oppdages $C$ først kan DFS nå og fullføre $D$, mens $D$ ellers fullføres før $C$ oppdages. Neste rot ligger derfor i en komponent uten innkanter fra ubesøkte komponenter i $G$. Etter snuing har den ingen slike utkanter, og hele dens egen komponent er fortsatt nåbar." },
  properties: [
    { text: "To lineære DFS-pass med nabolister. Å bygge den snudde grafen krever $\\Theta(V+E)$ ekstra plass." },
  ],
} satisfies AlgorithmFacts;
