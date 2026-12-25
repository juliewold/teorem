import type { AlgorithmFacts } from "../fakta";

export const TABLE_INSERT_FACTS = {
  summary: "Dobler tabellen når den er full. Gir amortisert O(1) per innsetting.",
  idea: "Tabellen dobles når den er full, og alle elementene kopieres over. Det er dyrt når det skjer, men summen av kopieringene er lineær i antall innsettinger.",
  requirements: [
    "Bare innsetting, uten sletting.",
  ],
  runtimes: [
    { case: "Amortisert", time: "$\\Theta(1)$", why: "per innsetting, over en følge av innsettinger" },
    { case: "Verste", time: "$\\Theta(n)$", why: "innsettingen som dobler tabellen kopierer alle elementene" },
  ],
  variables: "$n$ = antall innsettinger",
} satisfies AlgorithmFacts;
