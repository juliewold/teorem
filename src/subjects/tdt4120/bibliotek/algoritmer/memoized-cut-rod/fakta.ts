import type { AlgorithmFacts } from "../fakta";

export const MEMOIZED_CUT_ROD_FACTS = {
  summary: "Samme rekursjon som Stavkapping, men svaret for hver lengde lagres. Et kall som er i cachen, slås opp.",
  problem: "Gitt prisene $p[1:n]$ og en stav på $n$, returner den største samlede prisen for en full oppdeling av staven.",
  idea: "Bruk samme rekurrens som CUT-ROD. Slå opp lengden før løkka. Beregn og lagre maksimum ved bom. Lengde 0 returnerer 0.",
  requirements: [
    "Bruk en tom cache for hver pristabell. Nøkkelen er gjenværende lengde, og en tabell gir konstant oppslagstid.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n^2)$", why: "Første beregning av lengde $j$ prøver $j$ biter. Alle lengder nås, så vi får $1+2+\\cdots+n=n(n+1)/2$ kandidater, inkludert cache-oppslag." },
  ],
  variables: "$n$ = lengden på stangen",
  correctness: { claim: "Alle rekursive kall har mindre lengde. Et svar lagres først etter at alle første biter er vurdert, så et oppslag gir samme optimale verdi som rekursjonen." },
  properties: [
    { text: "Beregner bare delinstanser som nås. I stavkapping nås alle lengder. Bruker $O(n)$ til lagring og rekursjonsstakk." },
  ],
} satisfies AlgorithmFacts;
