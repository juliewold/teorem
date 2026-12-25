import type { AlgorithmFacts } from "../fakta";

export const GRAPH_REPRESENTATIONS_FACTS = {
  summary: "Samme graf lagret som nabolister og nabomatrise.",
  problem: "Representer en graf med $V$ noder og $E$ kanter. For en node $u$ skal vi kunne teste om $u\\to v$ finnes og finne alle utgående naboer.",
  idea: "En tabell med $V$ plasser peker til én naboliste per node. Hver listeoppføring lagrer mål og peker til neste oppføring. Nabomatrisen er en $V$ ganger $V$ tabell der celle $[u,v]$ lik 1 når kanten finnes. For urettede kanter lagres begge retninger, og matrisen er symmetrisk.",
  runtimes: [
    { case: "Alle kanter, nabolister", time: "$\\Theta(V+E)$", why: "Les alle nabolistene. En rettet kant har én listeoppføring, og en urettet kant har to." },
    { case: "Alle kanter, nabomatrise", time: "$\\Theta(V^2)$", why: "Skann alle cellene i matrisen." },
    { case: "Ett kantoppslag, nabolister", time: "$O(V)$", why: "Søk etter $v$ i nabolista til $u$, som i verste fall har rundt $V$ oppføringer i en enkel graf." },
    { case: "Ett kantoppslag, nabomatrise", time: "$\\Theta(1)$", why: "Les cellen $A[u,v]$ direkte." },
  ],
  correctness: { claim: "Hver kant lagres ved kilden i nabolista eller i matrisecellen for riktig kilde og mål. I figuren kan $A\\to C$ dermed leses i lista til A eller i rad A, kolonne C." },
  properties: [
    { text: "Nabolister bruker $\\Theta(V+E)$ plass og leser bare faktiske naboer. Nabomatriser bruker $\\Theta(V^2)$ plass og gir direkte kantoppslag. Ved vekter kan listeoppføringen eller cellen også lagre vekten, med en egen verdi for manglende kant." },
  ],
} satisfies AlgorithmFacts;
