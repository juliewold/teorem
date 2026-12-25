import type { AlgorithmFacts } from "../fakta";

export const SAT_FACTS = {
  summary: "Avgjør om en logisk formel kan gjøres sann.",
  problem: "En boolsk formel. Svar ja hvis noen tilordning gjør hele formelen sann.",
  idea: "For $x\\land\\neg y$ er $x=1,y=0$ et sertifikat. Evaluer hele formelen under tilordningen.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Sjekke sertifikatet", time: "polynomisk", why: "tilordningen evalueres" },
  ],
  correctness: { claim: "Fra CIRCUIT-SAT: lag én variabel per signal og en likhet per port, og krev utgang 1. En godtatt kjøring oppfyller likhetene. Omvendt tvinger likhetene alle signaler til korrekte portverdier. Ved konstant antall innganger per port trengs bare konstant formelstørrelse per port." },
} satisfies AlgorithmFacts;
