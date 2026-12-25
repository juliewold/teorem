import type { AlgorithmFacts } from "../fakta";

export const QUICKSORT_FACTS = {
  summary: "Sorterer en tabell ved å dele den rundt en pivot, og sortere de to delene hver for seg.",
  problem: "Input er en tabell $A[1 : n]$ med tall som kan sammenlignes med $\\le$. Output er de samme tallene i stigende rekkefølge.",
  idea: "Velger en pivot, og PARTITION flytter elementer mindre enn eller lik pivoten til venstre og større elementer til høyre. Pivoten står da på sin endelige plass, og de to delene sorteres rekursivt.",
  requirements: [
    "Ikke stabil.",
    "For tilfeldig input deler pivoten ofte godt nok.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Theta(n \\lg n)$", why: "pivoten deler tabellen omtrent likt, så det er $\\lg n$ nivåer" },
    { case: "Gjennomsnittlig", time: "$\\Theta(n \\lg n)$", why: "over uniforme permutasjoner av ulike nøkler er forventet antall sammenligninger $\\sum_{k=1}^{n-1} \\frac{2(n - k)}{k + 1} = \\Theta(n \\lg n)$, samme utregning som Randomized-Quicksort" },
    { case: "Verste", time: "$\\Theta(n^2)$", why: "sortert input eller bare like nøkler, med siste element som pivot: $n$ nivåer" },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "PARTITION plasserer pivoten på sin endelige plass, med elementer mindre enn eller lik pivoten til venstre og større elementer til høyre. Er begge delene sortert, er hele tabellen sortert. Ett element eller en tom del er sortert fra start." },
  properties: [
    { text: "Styrke: sorterer på plass, og er ofte raskere i praksis enn Merge-Sort." },
    { text: "Svakhet: $\\Theta(n^2)$ i verste tilfelle, for eksempel på sortert input med siste element som pivot." },
  ],
} satisfies AlgorithmFacts;
