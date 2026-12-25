import type { AlgorithmFacts } from "../fakta";

export const TSP_FACTS = {
  summary: "Finnes en rundtur som besøker hver node én gang, med total vekt høyst k?",
  problem: "En komplett urettet graf med heltallskostnader og en grense $k$. Svar ja hvis en rundtur besøker hver node én gang, returnerer til start og koster høyst $k$.",
  idea: "En trekant med kostnad 1 på hver kant gir ja for $k=3$. Sjekk permutasjonen og summer også returkanten. Optimeringsvarianten finner billigste tur.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Sjekke sertifikatet", time: "polynomisk", why: "$\\Theta(V)$ oppslag og addisjoner med vektmatrise, inkludert returkanten. Heltallsaritmetikken tar polynomisk tid i bitlengden." },
  ],
  variables: "$V$ = antall noder",
  correctness: { claim: "Fra HAM-CYCLE: gi opprinnelige kanter kostnad 0, andre par kostnad 1 og sett grensen til 0. En hamiltonsykel gir en tur med kostnad 0, og en slik tur bruker bare opprinnelige kanter. Bygg vektmatrisen ved å teste alle par." },
} satisfies AlgorithmFacts;
