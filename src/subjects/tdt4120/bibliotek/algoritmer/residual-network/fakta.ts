import type { AlgorithmFacts } from "../fakta";

export const RESIDUAL_NETWORK_FACTS = {
  summary: "Flytnett og restnett side om side. Bakoverkanter opphever flyt.",
  problem: "Gitt et flytnett og en gyldig flyt, finn restkantene med positiv kapasitet. En forøkende sti går fra $s$ til $t$ langs slike kanter.",
  idea: "For $u\\to v$ med kapasitet 5 og flyt 3 kan du øke flyten med opptil 2 via $u\\to v$, eller redusere flyten med opptil 3 via $v\\to u$. Restkanter med kapasitet 0 utelates. Minste restkapasitet langs stien bestemmer økningen.",
  runtimes: [
    { case: "Finne en forøkende sti", time: "$O(E)$", why: "Ett BFS- eller DFS-søk i restnettet, som har høyst $2E$ kanter. $O(V+E)=O(E)$ når alle noder ligger på en vei fra $s$ til $t$." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "På en framoverkant setter $c-f$ grensen før kapasiteten overskrides. På en bakoverkant setter $f$ grensen før flyten blir negativ. Å bruke bakoverkanten er å trekke fra tidligere flyt på den opprinnelige kanten." },
  properties: [
    { text: "Med nabolister lagrer hver opprinnelig kant opptil to restoppføringer med mål, restkapasitet og referanse til kanten som oppdateres. Det gjør søk og oppdatering mulig uten å skanne en matrise." },
  ],
} satisfies AlgorithmFacts;
