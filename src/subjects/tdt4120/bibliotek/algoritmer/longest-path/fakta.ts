import type { AlgorithmFacts } from "../fakta";

export const LONGEST_PATH_FACTS = {
  summary: "Finnes en enkel sti mellom de oppgitte endepunktene med minst k kanter?",
  problem: "En urettet graf, endepunkter $u,v$ og en grense $k$. Svar ja hvis en enkel sti fra $u$ til $v$ har minst $k$ kanter. Optimeringsvarianten søker lengste slik sti.",
  idea: "A–B–C gir ja fra A til C for $k=2$. Sjekk lengde, endepunkter, kanter og at ingen node gjentas.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-hardt", why: "korteste vei er derimot polynomisk" },
  ],
  correctness: { claim: "Fra HAM-CYCLE: kopier $u$ med samme naboer og krev en sti fra $u$ til kopien med minst $|V|$ kanter, der $V$ er originalens noder. En sykel kan åpnes ved kopien. Omvendt må stien bruke alle nodene, og sammenslåing av endepunktene lukker sykelen. Kopieringen tar polynomisk tid." },
} satisfies AlgorithmFacts;
