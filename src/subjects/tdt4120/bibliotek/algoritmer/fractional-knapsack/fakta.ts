import type { AlgorithmFacts } from "../fakta";

export const FRACTIONAL_KNAPSACK_FACTS = {
  summary: "Tar gjenstander etter kilopris, og en brøkdel av den siste, slik at sekken fylles best mulig.",
  problem: "Gitt kapasitet $W$ og gjenstander med verdi $v_i$ og vekt $w_i$, velg en andel $x_i$ mellom 0 og 1 av hver. Maksimer $\\sum_i x_i v_i$ med $\\sum_i x_i w_i\\le W$.",
  idea: "Sorter etter synkende $v_i/w_i$. Ta så mye som får plass av hver, og stopp når sekken er full eller alle er brukt.",
  requirements: [
    "Positive vekter, ikke-negative verdier og kapasitet. Deling bevarer verdi per kilo.",
  ],
  runtimes: [
    { case: "Med sortering", time: "$O(n \\lg n)$", why: "Beregn $n$ kilopriser, sorter dem og gå gjennom listen én gang." },
  ],
  variables: "$n$ = antall gjenstander",
  correctness: { claim: "Målet for første gjenstand er $\\min(w_i,W)$ kilo. En optimal løsning kan fylle eventuell ledig plass med mer av den. Mangler det fortsatt noe, bytt like mye vekt fra senere gjenstander. Verdien går ikke ned. Når valget er fast, må gjenværende kapasitet brukes optimalt." },
  properties: [
    { text: "En skanning etter sortering. Med hele gjenstander kan regelen velge vekt 10 og 20 (verdi 160) ved kapasitet 50, selv om vekt 20 og 30 gir 220. Verdiene er henholdsvis 60, 100 og 120. 0-1-varianten kan bruke dynamisk programmering for heltallsvekter." },
  ],
} satisfies AlgorithmFacts;
