import type { AlgorithmFacts } from "../fakta";

export const DIRECT_ADDRESS_FACTS = {
  summary: "Nøkkelen er indeksen i tabellen, så søk, innsetting og sletting er ett oppslag.",
  idea: "Nøkkelen er indeksen i tabellen: T[k] er elementet med nøkkel k. Ingen kollisjoner, fordi hver nøkkel har sin egen plass.",
  requirements: [
    "Nøklene er små heltall fra et kjent område.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(1)$", why: "ett oppslag i tabellen" },
  ],
} satisfies AlgorithmFacts;
