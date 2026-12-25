import type { AlgorithmFacts } from "../fakta";

export const VERTEX_COVER_FACTS = {
  summary: "Avgjør om det finnes et nodedekke med k noder.",
  problem: "En enkel urettet graf og et heltall $k$. Svar ja hvis høyst $k$ noder treffer alle kantene.",
  idea: "I stien A–B–C dekker B begge kantene. Sjekk om hver kant har minst ett endepunkt i sertifikatet.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Sjekke sertifikatet", time: "polynomisk", why: "Skann kantlista i $\\Theta(E)$ tid etter at de valgte nodene er markert." },
  ],
  variables: "$k$ = størrelsen på dekket, $E$ = antall kanter",
  correctness: { claim: "Fra CLIQUE: bygg komplementgrafen og sett grensen til $|V|-k$. En klikk i originalen er uavhengig i komplementet, så nodene utenfor dekker kantene. Omvendt gir nodene utenfor dekket en klikk i originalen. Test alle nodepar for å bygge komplementet." },
} satisfies AlgorithmFacts;
