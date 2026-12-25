import type { AlgorithmFacts } from "../fakta";

export const REDUCTIONS_FACTS = {
  summary: "Oversetter en instans av ett problem til et annet, slik at svaret blir det samme. Viser retningen av vanskelighet.",
  idea: "Oversetter en instans av X til en instans av Y, slik at svaret blir det samme. Da kan vi bruke en løser for Y til å løse X.",
  requirements: [
    "Reduksjonen er polynomisk.",
  ],
  runtimes: [
    { case: "Ikke en algoritme", time: "Ingen kjøretid", why: "en reduksjon må være polynomisk, og det er det som gjør beviset gyldig" },
  ],
} satisfies AlgorithmFacts;
