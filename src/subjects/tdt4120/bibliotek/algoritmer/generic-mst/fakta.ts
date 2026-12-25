import type { AlgorithmFacts } from "../fakta";

export const GENERIC_MST_FACTS = {
  summary: "Den generelle metoden som Kruskal og Prim bygger på. Legger til trygge kanter.",
  problem: "Gitt en sammenhengende, urettet, vektet graf, finn et tre som dekker alle nodene og har minst mulig sum av kantvekter.",
  idea: "Start med $A=\\varnothing$. Et snitt deler nodene i to. Det respekterer $A$ hvis ingen valgt kant krysser det. Velg en kant med minst vekt blant dem som krysser snittet. Fortsett til $A$ har $|V|-1$ kanter.",
  requirements: [
    "En trygg kant er en kant som kan legges til $A$ slik at resultatet fortsatt er del av et MST. Snittregelen gir en måte å finne en slik kant. Ved lik vekt er alle de letteste kantene over snittet trygge.",
  ],
  runtimes: [
    { case: "Ingen egen kjøretid", time: "Se Kruskal og Prim", why: "generisk metode: kjøretiden avhenger av hvordan de trygge kantene finnes" },
  ],
  correctness: { claim: "Invarianten er at et MST $T$ inneholder $A$. Hvis den lette kanten $uv$ ikke er i $T$, lager den en sykel med stien fra $u$ til $v$ i $T$. Stien må krysse snittet, så den har en kant $xy$ utenfor $A$. Fjern $xy$ fra sykelen. Vi har fortsatt et spenntre som inneholder $A$ og $uv$, med vekt høyst den til $T$." },
  properties: [
    { text: "Gir et korrekthetsargument for både Kruskal og Prim. Den konkrete fremgangsmåten og kjøretiden avhenger av hvordan den trygge kanten velges." },
  ],
} satisfies AlgorithmFacts;
