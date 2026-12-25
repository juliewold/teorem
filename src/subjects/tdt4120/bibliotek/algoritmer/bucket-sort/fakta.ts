import type { AlgorithmFacts } from "../fakta";

export const BUCKET_SORT_FACTS = {
  summary: "Fordeler tall i bøtter over intervallet [0, 1) og sorterer hver bøtte.",
  problem: "Gitt $n$ tall i $[0,1)$, returner en liste med de samme tallene i stigende rekkefølge.",
  idea: "Lag $n$ tomme lister. Legg $x$ i liste $B[\\lfloor nx\\rfloor]$. Sorter hver liste med Insertion-Sort, og les dem ut fra $B[0]$ til $B[n-1]$.",
  requirements: [
    "Korrekt for alle verdier i $[0,1)$.",
    "Uavhengig, uniform trekking gir forventet lineær tid.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Theta(n)$", why: "Én verdi per bøtte gir trivielle sorteringer. Fordeling og samling tar lineær tid." },
    { case: "Gjennomsnittlig", time: "$\\Theta(n)$", why: "For uavhengige, uniformt fordelte verdier i $[0,1)$: Bøtte $i$ med $b_i$ tall koster $O(1+b_i^2)$ å sortere. Hvert av de $\\binom n2$ parene deler bøtte med sannsynlighet $1/n$, så $E[\\sum_i b_i^2]=n+2\\binom n2/n=2n-1$. Fordeling og samling tar $\\Theta(n)$." },
    { case: "Verste", time: "$\\Theta(n^2)$", why: "Alle tall kan havne i samme bøtte i omvendt rekkefølge. Insertion-Sort der bruker $\\Theta(n^2)$." },
  ],
  variables: "$n$ = antall tall i $[0, 1)$",
  correctness: { claim: "Bøtte $b$ inneholder bare tall i $[b/n,(b+1)/n)$. Tall i en tidligere bøtte er mindre, og sorteringen ordner hvert intervall for seg." },
  properties: [
    { text: "Store bøtter gjør Insertion-Sort dyr. Bevar innsettingsrekkefølgen i hver bøtte og bruk en stabil subrutine hvis resultatet skal være stabilt." },
  ],
} satisfies AlgorithmFacts;
