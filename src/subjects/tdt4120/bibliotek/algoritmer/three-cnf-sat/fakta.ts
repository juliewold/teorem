import type { AlgorithmFacts } from "../fakta";

export const THREE_CNF_SAT_FACTS = {
  summary: "SAT der hvert ledd har nøyaktig tre literaler.",
  problem: "En konjunksjon av klausuler med tre literaler hver. Svar ja hvis en tilordning gjør alle klausulene sanne.",
  idea: "Klausulen $(x\\vee y\\vee\\neg z)$ er sann når $z=0$. Sjekk at hvert ledd har minst én sann literal.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Sjekke sertifikatet", time: "polynomisk", why: "tilordningen evalueres" },
  ],
  correctness: { claim: "Fra SAT: bruk én hjelpevariabel per delformel og krev at roten er sann. Skriv hver lokale portlikhet med et konstant antall klausuler, og fyll korte klausuler med hjelpevariabler. En tilfredsstillende tilordning kan utvides. Omvendt må en tilordning som passer de nye klausulene gjøre originalen sann." },
} satisfies AlgorithmFacts;
