import type { AlgorithmFacts } from "../fakta";

export const HAM_CYCLE_FACTS = {
  summary: "Avgjør om grafen har en sykel som besøker alle nodene.",
  problem: "En enkel urettet graf. Svar ja hvis en sykel besøker alle nodene nøyaktig én gang og vender tilbake til start.",
  idea: "En firkant uten diagonaler har en hamiltonsykel. Sjekk at sertifikatet er en permutasjon og at også siste node har kant til første.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Sjekke sertifikatet", time: "polynomisk", why: "$\\Theta(V)$ med nabomatrise og en tabell for besøkte noder." },
  ],
  variables: "$V$ = antall noder",
  correctness: { claim: "Fra VERTEX-COVER representerer hvert kantstykke én opprinnelig kant. Selektorer begrenser rundturen til høyst $k$ valgte nodelister. Et dekk gir en tur gjennom alle kantstykkene. Omvendt må en slik tur besøke hvert kantstykke via minst én valgt endenode. Konstruksjonen har polynomisk størrelse." },
} satisfies AlgorithmFacts;
