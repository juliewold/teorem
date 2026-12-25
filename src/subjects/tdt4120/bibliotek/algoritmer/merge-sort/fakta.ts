import type { AlgorithmFacts } from "../fakta";

export const MERGE_SORT_FACTS = {
  summary: "Deler tabellen i to, sorterer hver halvdel og flettes sammen.",
  problem: "Input er en tabell $A[1 : n]$ med $n$ tall som kan sammenlignes med $\\le$. Output er de samme tallene i stigende rekkefølge.",
  idea: "Deler tabellen i to like halvdeler, sorterer hver halvdel rekursivt, og fletter de to sorterte halvdelene sammen. Flettingen velger alltid det minste av de to hodene.",
  requirements: [
    "Stabil: like verdier beholder rekkefølgen.",
    "Ikke på plass: bruker hjelpetabeller.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n \\lg n)$", why: "$\\lg n$ nivåer i rekursjonstreet, og hvert nivå koster $\\Theta(n)$" },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "Induksjon over lengden. Ett element er sortert fra start. Er de to halvdelene sortert, gir MERGE en sortert tabell, fordi den alltid tar det minste av de gjenværende elementene." },
  properties: [
    { text: "Styrke: $\\Theta(n\\lg n)$ i alle tilfeller, og stabil." },
    { text: "Svakhet: bruker $\\Theta(n)$ ekstra plass, mens Quicksort sorterer på plass." },
  ],
} satisfies AlgorithmFacts;
