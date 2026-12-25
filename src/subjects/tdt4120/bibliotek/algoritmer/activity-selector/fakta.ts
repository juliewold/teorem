import type { AlgorithmFacts } from "../fakta";

export const ACTIVITY_SELECTOR_FACTS = {
  summary: "Velger flest mulig aktiviteter som ikke overlapper, ved alltid å ta den som slutter tidligst.",
  problem: "Gitt $n$ intervaller $[s_i,f_i)$, velg en delmengde med flest mulig aktiviteter uten overlapp. En aktivitet kan starte idet den forrige slutter.",
  idea: "Start med tidligste slutt. Skann de øvrige i stigende sluttid. Ta en aktivitet når $s_i$ er minst sluttiden til den sist valgte.",
  requirements: [
    "Bruk $s_i<f_i$, sorter etter sluttid, og håndter tom liste separat før den iterative pseudokoden velger aktivitet 1.",
  ],
  runtimes: [
    { case: "Med sortering", time: "$O(n \\lg n)$", why: "Sorteringen etter sluttid dominerer utvalget." },
    { case: "Etter sortering", time: "$\\Theta(n)$", why: "Pseudokoden forutsetter sortert input: $n-1$ kompatibilitetstester og høyst én innsetting per aktivitet." },
  ],
  variables: "$n$ = antall aktiviteter",
  correctness: { claim: "Bytt første aktivitet i en optimal plan med den som slutter tidligst. De andre kan fortsatt starte som før, og antallet er uendret. Resten må være optimal blant intervallene som starter etter valget, ellers kunne vi byttet ut resten med en større plan." },
  properties: [
    { text: "En lineær skanning etter sortering. Regelen maksimerer antall, og kan feile hvis aktivitetene har ulik verdi." },
  ],
} satisfies AlgorithmFacts;
