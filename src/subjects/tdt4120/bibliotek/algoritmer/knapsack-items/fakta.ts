import type { AlgorithmFacts } from "../fakta";

export const KNAPSACK_ITEMS_FACTS = {
  summary: "Følger verditabellen tilbake for å finne én optimal delmengde.",
  problem: "Gitt en ferdig optimal verditabell $K$, vektene og kapasiteten, finn en delmengde som oppnår $K[n,W]$.",
  idea: "Start ved $(n,W)$. Ved lik verdi som i cellen over kan gjenstanden utelates. Ellers ta den, trekk vekten fra kapasiteten og gå til forrige rad. I figuren går vi $(3,5)\\to(2,5)\\to(1,2)\\to(0,0)$.",
  requirements: [
    "Tabellen må være fylt for de samme gjenstandene og kapasiteten.",
  ],
  runtimes: [
    { case: "Med ferdig tabell", time: "$\\Theta(n)$", why: "Sjekker én gjenstand per rad fra $n$ ned til 1." },
  ],
  variables: "$n$ = antall gjenstander",
  correctness: { claim: "Ved lik verdi finnes en optimal løsning uten gjenstanden. Ved ulik verdi er med-valget bedre, og resten har verdien i den gjenværende kapasiteten på forrige rad." },
  properties: [
    { text: "Bruker den ferdige verditabellen direkte. Ved likhet velger den én optimal delmengde ved å utelate gjenstanden." },
  ],
} satisfies AlgorithmFacts;
