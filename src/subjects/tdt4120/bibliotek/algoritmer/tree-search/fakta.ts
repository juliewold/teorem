import type { AlgorithmFacts } from "../fakta";

export const TREE_SEARCH_FACTS = {
  summary: "Søker etter en nøkkel i et binært søketre ved å gå til venstre eller høyre. Den iterative versjonen bruker en løkke, og den rekursive kaller seg selv på deltreet.",
  problem: "Gitt roten $x$ til et binært søketre og en nøkkel $k$, returner en peker til en node med nøkkel $k$, eller NIL.",
  idea: "Sammenlign $k$ med nøkkelen i noden. Gå til venstre for mindre og høyre for større. Stopp ved treff eller NIL. Bruk en løkke eller rekursjon.",
  requirements: [
    "I minnet har treet en rotpeker, og hver node har key, left, right og p. NIL markerer en manglende peker.",
    "Alle nøkler i venstre deltre er høyst nodens nøkkel, og alle i høyre deltre er minst like store.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Theta(1)$", why: "Nøkkelen står i roten." },
    { case: "Verste", time: "$O(h)$", why: "Én sti på høyst $h+1$ noder. Dette kan bli $\\Theta(n)$ i et skjevt tre. Ved uniformt tilfeldig innsettingsrekkefølge av ulike nøkler er forventet høyde $\\Theta(\\lg n)$, som gir en forventet øvre grense for søk." },
  ],
  variables: "$h$ = høyden målt i kanter, $n$ = antall noder",
  correctness: { claim: "Hvis $k$ finnes, ligger den i deltreet vi søker i. Søketre-egenskapen utelukker det andre deltreet ved hvert steg." },
  properties: [
    { text: "Iterativt søk bruker konstant ekstra plass. Rekursivt søk kan bruke én stakkramme per besøkt nivå." },
    { text: "Søk følger treets høyde. Sortert innsetting av ulike nøkler kan gi en kjede. Balanserte søketrær kan garantere logaritmisk høyde." },
  ],
} satisfies AlgorithmFacts;
