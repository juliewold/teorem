import type { AlgorithmFacts } from "../fakta";

export const RECURSIVE_ACTIVITY_SELECTOR_FACTS = {
  summary: "Finner tidligste lovlige aktivitet og løser resten rekursivt.",
  problem: "Gitt aktivitetsintervaller sortert etter sluttid, returner flest mulig kompatible aktiviteter som kan følge etter $a_k$.",
  idea: "Start ved $k+1$. Hopp over aktiviteter med $s_m<f_k$. Ta den første som får plass og kall rekursivt med $k=m$. Uten en kandidat returneres tom mengde. For hele problemet start med en fiktiv aktivitet som slutter før alle starter. I forelesningseksemplet velges $a_1$, så $a_4$ som starter etter $f_1=4$, og deretter $a_8$ og $a_{11}$.",
  requirements: [
    "Bruk $s_i<f_i$ og append eller konstanttids innsetting i resultatet.",
  ],
  runtimes: [
    { case: "Etter sortering", time: "$\\Theta(n)$", why: "Hvert kall fortsetter der det forrige stoppet, så hver aktivitet undersøkes én gang." },
  ],
  variables: "$n$ = antall aktiviteter",
  correctness: { claim: "Tidligste lovlige slutt kan erstatte første aktivitet i en optimal restplan. Ingen av de senere aktivitetene mister plassen. En bedre løsning for den nye resten ville også forbedret hele planen." },
  properties: [
    { text: "Samme valg som den iterative varianten. Rekursjonen kan bruke lineær stakkplass." },
  ],
} satisfies AlgorithmFacts;
