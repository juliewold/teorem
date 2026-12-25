import type { AlgorithmFacts } from "../fakta";

export const HUFFMAN_FACTS = {
  summary: "Bygger et optimalt binært prefikskodetre ved å slå sammen de to letteste trærne.",
  problem: "Gitt et ikke-tomt alfabet med symbolfrekvenser, bygg et binært prefikskodetre som minimerer $\\sum_c f(c)d(c)$. Hvert blad er ett symbol, og $d(c)$ er bladets dybde.",
  idea: "Legg ett blad per symbol i en min-haug. Ta ut to trær med lavest frekvens, koble dem som barn av en ny node, og sett den tilbake med summen av frekvensene. Gjenta til én rot gjenstår. Les koder fra rot til blad med venstre 0 og høyre 1.",
  requirements: [
    "Bruk ikke-negative frekvenser. Ved lik vekt kan flere trær være optimale. For ett symbol gir treet tomt kodeord, så antallet symboler i meldingen må være kjent separat.",
  ],
  runtimes: [
    { case: "Øvre grense", time: "$O(n \\lg n)$", why: "Bygg min-haugen i $\\Theta(n)$. Hver av de $n-1$ sammenslåingene gjør to uttak og én innsetting, hver i høyst $O(\\lg n)$." },
  ],
  variables: "$n$ = antall ulike symboler i alfabetet",
  correctness: { claim: "Et optimalt tre kan være fullt: en node med bare ett barn kan trekkes sammen. Et dypeste blad har da et søsken på samme dybde. Bytt inn de to sjeldneste på disse plassene. Hvert bytte gir den sjeldnere større dybde og øker ikke kostnaden. Slå sammen paret til ett symbol. Å utvide paret igjen legger alltid til summen av frekvensene, så et billigere tre for resten ville gitt et billigere helt tre." },
  properties: [
    { text: "Siden symboler bare ligger i blader, er ingen kode prefiks til en annen. Optimaliteten gjelder binære prefikskoder for de gitte frekvensene." },
  ],
} satisfies AlgorithmFacts;
