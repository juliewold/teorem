import type { AlgorithmFacts } from "../fakta";

export const CHAINED_HASH_FACTS = {
  summary: "Hashfunksjon velger bøtte, og kollisjoner legges i en kjede i bøtta.",
  idea: "Hashfunksjonen h(k) velger bøtte, og kollisjoner legges i en kjede i bøtta. Søk går bare gjennom kjeden i den bøtta.",
  requirements: [
    "Forventet søketid forutsetter uniform hashing. Innsetting uten duplikatsjekk bruker konstant tid med konstant tid for hashing.",
  ],
  runtimes: [
    { case: "Insert", time: "$\\Theta(1)$", why: "Hash i konstant tid og sett noden først uten duplikatsjekk." },
    { case: "Søk, forventet", time: "$\\Theta(1+\\alpha)$", why: "Med uniform hashing, også over uniformt valgte lagrede nøkler ved vellykket søk. Hashingen tar konstant tid." },
    { case: "Søk, verste", time: "$\\Theta(n)$", why: "Alle nøklene kan ligge i samme bøtte." },
    { case: "Delete", time: "$\\Theta(1)$", why: "Med konstant tid for hashing, gitt node og dobbeltlenket kjede." },
  ],
  variables: "$n$ = antall nøkler, $m$ = antall bøtter, $\\alpha = n/m$ er lastfaktoren",
} satisfies AlgorithmFacts;
