import type { AlgorithmFacts } from "../fakta";

export const LIST_INSERT_FACTS = {
  summary: "Innsetting først, eller etter en node vi allerede har en peker til. Pekerne endres i en bestemt rekkefølge.",
  idea: "Nye noder settes inn ved å endre pekerne. Ved innsetting etter y peker den nye noden til y.next, og y.next peker til den nye noden.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(1)$", why: "endrer et fast antall pekere" },
  ],
} satisfies AlgorithmFacts;
