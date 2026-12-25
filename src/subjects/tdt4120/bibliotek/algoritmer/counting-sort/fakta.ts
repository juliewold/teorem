import type { AlgorithmFacts } from "../fakta";

export const COUNTING_SORT_FACTS = {
  summary: "Teller forekomster av hver verdi i et lite verdiområde 0 til k.",
  problem: "Gitt $A[1 : n]$ med heltallsnøkler i $0, \\ldots, k$, returner en ny tabell $B$ med de samme elementene i stigende nøkkelrekkefølge.",
  idea: "Tell forekomstene i $C$. Summer tellingene fra venstre. Les så $A$ fra høyre og legg hvert element på plassen $C[v]$ for nøkkelen $v$. Trekk 1 fra $C[v]$ etter hver plassering.",
  requirements: [
    "$k$ er en kjent øvre grense.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n + k)$", why: "Nullstilling og summering går over $k+1$ tellere. Telling og plassering går hver over $n$ elementer." },
  ],
  variables: "$n$ = antall elementer, $k$ = største verdi",
  correctness: { claim: "Etter summeringen er $C[v]$ antallet nøkler $\\le v$. Det avgrenser én blokk per nøkkel i $B$. Under plasseringen peker $C[v]$ på siste ledige plass i blokken så lenge det gjenstår en $v$. Vi fyller bakfra, så like nøkler beholder rekkefølgen." },
  properties: [
    { text: "Lineær når $k = O(n)$. Telletabellen trenger $k+1$ plasser, så en stor øvre grense gjør metoden dyr." },
    { text: "Direkte oppslag i $C$ gir mer informasjon enn en sammenligning. Et binært sammenligningstre må ha minst $n!$ blader for ulike nøkler. Med høyst $2^h$ blader ved høyde $h$ får vi $h \\ge \\lg(n!) = \\Theta(n\\lg n)$ i verste tilfelle." },
  ],
} satisfies AlgorithmFacts;
