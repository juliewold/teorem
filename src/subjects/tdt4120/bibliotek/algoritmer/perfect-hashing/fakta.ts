import type { AlgorithmFacts } from "../fakta";

export const PERFECT_HASHING_FACTS = {
  summary: "To nivåer med hashing for et fast sett med nøkler, slik at søk alltid tar O(1) i verste tilfelle.",
  idea: "To nivåer med hashing for et fast sett nøkler. Hver bøtte i det ytre nivået får sin egen tabell, og tabellen gjøres stor nok til at det ikke blir kollisjoner.",
  requirements: [
    "Nøklene er statiske: settet endres ikke etter bygging.",
  ],
  runtimes: [
    { case: "Verste", time: "$O(1)$", why: "for et fast sett nøkler: to oppslag" },
  ],
} satisfies AlgorithmFacts;
