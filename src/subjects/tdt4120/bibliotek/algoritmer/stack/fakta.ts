import type { AlgorithmFacts } from "../fakta";

export const STACK_FACTS = {
  summary: "Legger inn og tar ut elementer øverst i en stakk (LIFO).",
  idea: "Toppen er enden av tabellen. PUSH legger til på toppen, og POP fjerner fra toppen.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(1)$", why: "ingen løkke, fast antall steg" },
  ],
} satisfies AlgorithmFacts;
