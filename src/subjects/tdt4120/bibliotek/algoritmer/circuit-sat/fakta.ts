import type { AlgorithmFacts } from "../fakta";

export const CIRCUIT_SAT_FACTS = {
  summary: "Beslutningsproblemet spør om en boolsk krets har en tilordning som gir utgang 1. NP-kompletthetsbeviset tar utgangspunkt i en vilkårlig NP-verifikator.",
  problem: "Input er en kodet boolsk krets uten sykler, med innganger og én utgang. Svar ja akkurat når en tilordning av inngangsbitene gjør utgangen lik 1.",
  idea: "For en foreslått tilordning, evaluer portene i avhengighetsrekkefølge. For kretsen $x\\land\\neg y$ er $(x,y)=(1,0)$ et ja-sertifikat.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
  ],
  correctness: { claim: "Dette gir medlemskap i NP. For NP-hardhet, ta en polynomisk verifikator for et vilkårlig NP-språk. Bygg en krets for beregningen i polynomisk tid, med instansen fast og sertifikatbitene frie. Kretsen kan gi 1 akkurat når verifikatoren godtar et sertifikat." },
} satisfies AlgorithmFacts;
