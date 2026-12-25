import type { AlgorithmFacts } from "../fakta";

export const RANDOMIZED_SELECT_FACTS = {
  summary: "Finner det k-te minste elementet ved å dele tabellen rundt en tilfeldig pivot.",
  problem: "Gitt $A[p:r]$ og $1 \\le i \\le r-p+1$, returner verdien som ville stått på plass $i$ i den sorterte deltabellen.",
  idea: "Velg en uniformt tilfeldig pivot og partisjoner. Med pivot på indeks $q$ er rangen $k=q-p+1$. Returner pivoten ved $i=k$. Fortsett til venstre med $i$ ved $i<k$, eller til høyre med $i-k$ ved $i>k$.",
  requirements: [
    "Analysen av forventet lineær tid forutsetter ulike nøkler med denne partisjoneringen.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Theta(n)$", why: "Pivoten kan treffe rangen direkte etter én partisjonering." },
    { case: "Forventet", time: "$\\Theta(n)$", why: "Med ulike nøkler og uniformt pivotvalg er sannsynligheten minst $1/2$ for at høyst $3/4$ av området gjenstår. Det tar i snitt høyst to forsøk per slik reduksjon. Lineært arbeid per deltabell gir en geometrisk sum $O(n)$, og første partisjonering tar $\\Theta(n)$." },
    { case: "Verste", time: "$\\Theta(n^2)$", why: "Pivoten er alltid det minste elementet, og vi søker etter det største. Da forkastes bare pivoten i hver runde, og partisjoneringene over størrelsene $n,n-1,\\ldots,2$ gir kvadratisk tid." },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "Én verdi igjen gir svaret direkte. Etter partisjonering ligger de $k$ minste verdiene til og med pivoten. Derfor kan vi forkaste høyre del ved $i<k$. Ved $i>k$ forkaster vi de første $k$ og trekker $k$ fra rangen. Hvert kall bevarer svaret og søker i et mindre område." },
  properties: [
    { text: "Én del undersøkes videre, så vi sparer arbeidet med full sortering." },
    { text: "Uheldige pivoter kan gi kvadratisk tid. Select gir en lineær garanti." },
  ],
} satisfies AlgorithmFacts;
