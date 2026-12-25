import type { AlgorithmFacts } from "../fakta";

export const BUILD_MAX_HEAP_FACTS = {
  summary: "Gjør en vilkårlig tabell om til en maks-heap ved å kalle MAX-HEAPIFY fra midten og bakover.",
  problem: "Gitt en vilkårlig tabell $A[1:n]$, omorganiser de samme elementene til en maks-haug og sett haugstørrelsen til $n$.",
  idea: "Bladene står etter $\\lfloor n/2\\rfloor$. Kjør Max-Heapify fra $\\lfloor n/2\\rfloor$ ned til 1.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n)$", why: "Det er høyst $\\lceil n/2^{h+1}\\rceil$ noder med høyde $h$. Arbeidet per indre node er $O(h)$, og $\\sum_{h\\ge 1} h/2^h=2$. Avrundingen legger til høyst $O((\\lg n)^2)$. Løkka kaller Heapify på $\\lfloor n/2\\rfloor$ noder, som også gir $\\Omega(n)$." },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "Før hver runde er alle deltrær med rotindeks større enn $i$ maks-hauger. Begge barna har større indeks, så Max-Heapify kan reparere $i$. Til slutt er roten reparert." },
  properties: [
    { text: "Bygger i $\\Theta(n)$ nedenfra. Ved gjentatt Insert kan hver ny nøkkel stige helt til roten, totalt $\\Theta(n\\lg n)$ i verste tilfelle." },
  ],
} satisfies AlgorithmFacts;
