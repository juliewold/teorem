import type { AlgorithmFacts } from "../fakta";

export const MINIMUM_CUT_FACTS = {
  summary: "Snittet med minst kapasitet. Nodene som kan nås fra s i restnettet, gir snittet.",
  problem: "Del nodene i $S,T$ med $s\\in S$ og $t\\in T$, slik at summen av kapasitetene fra $S$ til $T$ er minst mulig.",
  idea: "Etter at maks-flyt er funnet, kjør BFS fra $s$ i restnettet. Legg nåbare noder i $S$ og resten i $T$. Summer kapasitetene på opprinnelige kanter fra $S$ til $T$.",
  requirements: [
    "Bruk restnettet etter maksimal flyt. Før det kan $t$ fortsatt ligge blant de nåbare nodene.",
  ],
  runtimes: [
    { case: "Etter maks-flyt", time: "$O(E)$", why: "Ett søk fra $s$ i restnettet finner nodene i $S$. Restnettet har høyst $2E$ kanter, og $E\\ge V-1$ når alle noder ligger på en sti fra $s$ til $t$ (CLRS sin antakelse)." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Når vi summerer nettoflyt ut av $S$, kanselleres interne bidrag og flytbevaring gir $|f|$. Dermed er $|f|\\le c(S,T)$ for alle snitt. For det nåbare $S$ er hver kant ut mettet og hver kant inn uten flyt, ellers ville en positiv restkant krysset fra $S$ til $T$. Her oppnås likhet." },
} satisfies AlgorithmFacts;
