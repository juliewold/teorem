// Læringsmålene for forelesning 8. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 2 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 2 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F8: Laeringsmal[] = [
  { kode: "8.1", tekst: "Forklare hva et unntak er, og lese en feilmelding med meldingen og linjenummeret.", temaer: [1], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "8.2", tekst: "Fange et unntak med try og catch, og forutsi hvilke linjer som hoppes over.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "8.3", tekst: "Lage et eget unntak, kaste det med throw og erklære det med throws.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "8.3", tekst: "Skille mellom unntak som må håndteres (checked) og unntak som ikke må (unchecked).", temaer: [3], kilder: [KILDE_LU], kunnskap: "slaa" },
  { kode: "8.4", tekst: "Forklare hva finally gjør, og når det kjører.", temaer: [4], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "8.4", tekst: "Velge om en feil skal håndteres der den oppstår, eller sendes videre til den som kaller metoden.", temaer: [4], kilder: [KILDE_LU, KILDE_OV], kunnskap: "slaa" },
];
