import type { AlgorithmFacts } from "../fakta";

export const BFS_PRINT_PATH_FACTS = {
  summary: "Skriver en korteste sti i antall kanter fra BFS-treet.",
  problem: "Gitt $s$, mål $v$ og BFS-pekere fra $s$, skriv ut én korteste sti fra $s$ til $v$, eller meld at den mangler.",
  idea: "Ved $v=s$ skriv startnoden. Ved NIL-forgjenger utenfor roten finnes ingen sti. Ellers følg $\\pi[v]$ rekursivt, og skriv $v$ på returen. Eksempel: følg D → C → A og skriv A → C → D.",
  requirements: [
    "Forgjengerne må være ferdig beregnet fra samme startnode.",
  ],
  runtimes: [
    { case: "Med ferdig BFS-tre", time: "$\\Theta(k)$ for en sti med $k$ noder, $\\Theta(1)$ uten sti", why: "Ett kall per node på stien. En unåbar node har ingen forgjenger." },
  ],
  variables: "$k$ = antall noder på stien",
  correctness: { claim: "Hver forgjenger langs BFS-treet reduserer avstanden med 1. Rekursjonen når derfor roten og skriver nodene i riktig rekkefølge." },
  properties: [
    { text: "Bruker bare forgjengerstien og ingen ny traversering. Rekursjonen bruker én stakkramme per node på stien." },
  ],
} satisfies AlgorithmFacts;
