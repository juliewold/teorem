import type { AlgorithmFacts } from "../fakta";

export const QUEUE_FACTS = {
  summary: "Legger inn bakerst og tar ut først (FIFO), i en sirkulær tabell.",
  idea: "En sirkulær tabell med head og tail. ENQUEUE legger til bakerst, og DEQUEUE tar fra forrest.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(1)$", why: "ingen løkke, fast antall steg" },
  ],
} satisfies AlgorithmFacts;
