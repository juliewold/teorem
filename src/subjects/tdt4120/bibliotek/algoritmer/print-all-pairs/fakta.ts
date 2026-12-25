import type { AlgorithmFacts } from "../fakta";

export const PRINT_ALL_PAIRS_FACTS = {
  summary: "Skriver ut korteste vei mellom to noder ved å følge forgjengermatrisen π bakover fra j til i.",
  problem: "Gitt en ferdig forgjengermatrise og et ordnet par $(i,j)$, skriv ut en korteste sti fra $i$ til $j$ eller meld at den ikke finnes.",
  idea: "Hold rad $i$ fast. Er $i=j$, skriv ut $i$. Er $\\pi_{ij}$ NIL ellers, finnes ingen sti. Ellers kall prosedyren på $(i,\\pi_{ij})$ og skriv ut $j$ på returen. Eksempel: $\\pi_{AD}=C$, $\\pi_{AC}=B$ og $\\pi_{AB}=A$ gir utskriften A, B, C, D.",
  requirements: [
    "Matrisen må beskrive gyldige korteste-vei-trær, for eksempel fra Floyd-Warshall uten negative sykler. Et endelig tall i avstandsmatrisen alene angir ingen forgjenger.",
  ],
  runtimes: [
    { case: "Sti med $\\ell$ noder", time: "$\\Theta(\\ell)$", why: "Ett oppslag og én utskrift per node. Ingen sti tar konstant tid. I verste fall ligger alle $n$ nodene på stien, altså $\\Theta(n)$." },
  ],
  variables: "$n$ = antall noder i grafen, $\\ell$ = antall noder på stien",
  correctness: {
    claim: "Hvert kall forkorter den valgte stien med én kant. Når kilden er skrevet ut, legger hvert returnerende kall til neste node, slik at utskriften går forfra.",
  },
  properties: [
    { text: "Skriver bare ut stien for det valgte paret. Oppslag i matrisen er konstante, mens rekursjonen bruker én ramme per utskrevet node." },
  ],
} satisfies AlgorithmFacts;
