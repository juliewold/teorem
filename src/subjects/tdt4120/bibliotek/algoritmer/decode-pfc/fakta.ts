import type { AlgorithmFacts } from "../fakta";

export const DECODE_PFC_FACTS = {
  summary: "Leser den kodede teksten bit for bit fra roten: venstre ved 0, høyre ved 1. Når vi når et blad, skriver vi ut tegnet og starter på nytt fra roten.",
  problem: "Gitt et binært prefikskodetre og en gyldig sekvens av kodeord som biter, skriv ut symbolene i samme rekkefølge.",
  idea: "Les én bit. Følg venstre peker ved 0, høyre ved 1. Skriv symbolet når du når et blad, og gå tilbake til roten.",
  requirements: [
    "Bitstrengen må være gyldig og bruke samme tre som ved koding. Med tomt kodeord for et alfabet med ett symbol brukes den separat lagrede meldingslengden.",
  ],
  runtimes: [
    { case: "Med gitt tre", time: "$\\Theta(n)$", why: "For en gyldig bitstreng med ikke-tomme kodeord: én peker per bit og høyst én utskrift per bit." },
  ],
  variables: "$n$ = antall bit i den kodede teksten",
  correctness: { claim: "Siden kodeordene er bladstier, kan et kodeord aldri være starten på et annet. Hvert nådd blad avslutter derfor nøyaktig ett kodeord." },
  properties: [
    { text: "Kan dekode fortløpende med én nodepeker. Treet må være tilgjengelig for dekoderen." },
  ],
} satisfies AlgorithmFacts;
