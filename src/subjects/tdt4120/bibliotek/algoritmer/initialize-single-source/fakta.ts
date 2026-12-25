import type { AlgorithmFacts } from "../fakta";

export const INITIALIZE_FACTS = {
  summary: "Setter startverdiene for avstander og forgjengere.",
  problem: "Gitt en graf og en kilde $s$ i grafen, klargjør avstand og forgjenger for hver node.",
  idea: "Sett alle $d$ til $\\infty$ og alle $\\pi$ til NIL. Sett deretter $d[s]=0$. Med kilde A og noder A, B og C blir $d=(0,\\infty,\\infty)$.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(V)$", why: "To felt initialiseres per node, før kildens avstand settes til 0." },
  ],
  variables: "$V$ = antall noder",
  correctness: {
    claim: "Den tomme stien til $s$ har vekt 0. For alle andre noder kjenner vi foreløpig ingen sti. Ingen forgjenger er valgt ennå.",
  },
  properties: [
    { text: "Samme starttilstand for alle tre algoritmene. Avstandene til andre noder beregnes ved Relax." },
  ],
} satisfies AlgorithmFacts;
