import type { AlgorithmFacts } from "../fakta";

export const CLIQUE_FACTS = {
  summary: "Beslutningsproblemet: har grafen en klikk med minst k noder, der alle parene er kanter? Optimeringsproblemet MAX-CLIQUE finner den største klikken.",
  problem: "En enkel urettet graf og et heltall $k$. Svar ja hvis minst $k$ ulike noder er parvis naboer.",
  idea: "En trekant gir ja for $k=3$. Sjekk én kant per nodepar i sertifikatet.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Sjekke sertifikatet", time: "$\\binom{k}{2}$ kantoppslag", why: "en klikk med $k$ noder har $\\binom{k}{2}$ kanter" },
  ],
  variables: "$k$ = størrelsen på klikken",
  correctness: { claim: "Fra 3-CNF-SAT: én node per literalforekomst. Koble bare forekomster i ulike ledd som ikke motsier hverandre. Én sann literal per ledd gir en klikk. Omvendt velger en klikk med én node per ledd konsistente literaler. Med $m$ ledd testes $O(m^2)$ par." },
} satisfies AlgorithmFacts;
