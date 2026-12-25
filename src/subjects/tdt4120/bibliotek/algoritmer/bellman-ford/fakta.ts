import type { AlgorithmFacts } from "../fakta";

export const BELLMAN_FORD_FACTS = {
  summary: "Korteste vei fra én node, også med negative kantvekter. Går gjennom alle kantene |V| − 1 ganger, og sjekker en ekstra runde for negative sykler.",
  problem: "Gitt en rettet, vektet graf og kilde $s$, returner FALSE ved en nåbar negativ sykel. Ellers returner TRUE med avstander og forgjengere.",
  idea: "Initialiser og relakser alle kanter i $V-1$ runder. Test deretter alle kanter for en mulig forbedring. En runde uten endringer kan brukes til tidlig stopp i en implementasjon.",
  requirements: [
    "Kilden $s$ må være en node i grafen. En negativ sykel oppdages bare hvis den kan nås fra $s$. Grafen trenger ikke være sammenhengende. Med kantliste er kjøretiden $\\Theta(VE)$ når $E\\ge 1$; uten kanter er den $\\Theta(V)$, fordi bare initialiseringen gjenstår. Med nabolister må hver runde også besøke alle nodene, og da blir kjøretiden $O(V^2+VE)$.",
  ],
  runtimes: [
    { case: "Kantliste (som i pseudokoden)", time: "$\\Theta(VE)$", why: "Lysarkene oppgir $\\Theta(VE)$: $V-1$ runder gjennom alle $E$ kantene. Initialisering tar $\\Theta(V)$ og kontrollrunden $\\Theta(E)$." },
    { case: "Nabolister", time: "$O(V^2+VE)$", why: "CLRS oppgir denne grensen for nabolister: hver runde besøker også alle $V$ listene. Den er $O(VE)$ når $E\\ge V$." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: {
    claim: "Etter runde $i$ er avstanden riktig for noder med en korteste sti på høyst $i$ kanter: forgjengeren på en slik sti var riktig før runden. Uten nåbar negativ sykel har hver nåbar node en korteste sti med høyst $V-1$ kanter, så etter $V-1$ runder er alle avstandene riktige. Hvis en kant fortsatt kan forbedres etter kontrollrunden, finnes en nåbar negativ sykel. Ellers gir ulikhetene $d(v)\\le d(u)+w(u,v)$ langs en sykel at $w(\\text{sykel})\\ge 0$.",
  },
  properties: [
    { text: "Tåler negative vekter og oppdager nåbare negative sykler. Den oppgitte prosedyren bruker flere gjennomganger og returnerer et boolsk svar ved sykel, uten å klassifisere alle berørte noder." },
  ],
} satisfies AlgorithmFacts;
