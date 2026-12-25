import type { AlgorithmFacts } from "../fakta";

export const ARRAY_ADDRESSING_FACTS = {
  summary: "Tabeller ligger i sammenhengende minne, så et element finnes ved å regne ut adressen: adresse(A[i]) = a + b·(i − s), der a er startadressen, b er størrelsen per element og s er startindeksen. Oppslag er O(1).",
  idea: "Elementet A[i] ligger på adressen a + b · (i − s), der a er startadressen, b er størrelsen per element og s er startindeksen. Oppslag er én beregning.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(1)$", why: "én formel for adressen" },
  ],
} satisfies AlgorithmFacts;
