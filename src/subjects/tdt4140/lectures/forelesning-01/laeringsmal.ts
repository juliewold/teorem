// Læringsmålene for forelesning 1. Kilden er læringsmålene på Canvas for TDT4140 vår 2027 (nummer 1 og 2 der det gjelder)
// og pensumlisten. Kunnskapsmerkene er Teorems vurdering: Ø1 Teoritest er en nettbasert flervalgsprøve, men hjelpemidlene
// er ikke bekreftet. Merkene må kontrolleres mot teoritesten før publisering.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

export const LAERINGSMAL_F1: Laeringsmal[] = [
  {
    kode: "1.1",
    tekst: "Forklare forskjellen mellom et programvareprodukt og prosessen som lager det, og hvorfor begge må planlegges.",
    temaer: [1],
    kilder: ["Læringsmål 1 og 2 på Canvas", "Sommerville, Software Engineering, kap. 1 og 2"],
    kunnskap: "maa",
  },
  {
    kode: "1.2",
    tekst: "Forklare hva smidige prinsipper går ut på, og sammenligne en prosess der alt planlegges først med en iterativ prosess.",
    temaer: [2],
    kilder: ["Læringsmål 2 på Canvas", "Sommerville, Software Engineering, kap. 3 (unntatt 3.4)", "Artikkel 1 og 2"],
    kunnskap: "maa",
  },
  {
    kode: "1.3",
    tekst: "Forklare hvordan teamets størrelse, tid og veiledning påvirker valget av prosess.",
    temaer: [3],
    kilder: ["Læringsmål 1 og 2 på Canvas", "Sommerville, Software Engineering, kap. 2", "Artikkel 3"],
    kunnskap: "grunn",
  },
];
