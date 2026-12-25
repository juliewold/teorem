import type { AlgorithmFacts } from "../fakta";

export const VERIFY_LONG_PATH_FACTS = {
  summary: "Sjekker et sertifikat: er p en enkel sti fra u til v med minst k kanter? Sjekken for enkel sti er vår utvidelse til lysark 115.",
  runtimes: [
    { case: "Verste (konstant kantoppslag)", time: "$\\Theta(n^2)$", why: "Lysark 115 sjekker bare lengde, endepunkter og kanter, som tar $\\Theta(n)$ med konstant tid per oppslag. Utvidelsen vår sammenligner alle $\\binom{n}{2}$ nodepar for å sikre en enkel sti, og det gir $\\Theta(n^2)$." },
  ],
  variables: "$n$ = antall noder i stien",
} satisfies AlgorithmFacts;
