// Læringsmålene for forelesning 5. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 4 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 4 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F5: Laeringsmal[] = [
  { kode: "5.1", tekst: "Forklare har-en-relasjoner mellom klasser, og følge en kjede av punktum gjennom flere objekter.", temaer: [1], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "5.1", tekst: "Forklare hvorfor et felt av klassetype starter som null, og hva som skjer når du kaller en metode på null.", temaer: [1], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "5.2", tekst: "Bruke ArrayList med generisk type, og kjenne igjen add, get, size og for-each.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "5.3", tekst: "Forutsi hva som skjer når flere lister holder referanser til samme objekt, og når en endring i ett objekt synes i alle.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "5.3", tekst: "Skille mellom å kopiere en referanse og å lage en ny liste med de samme objektene.", temaer: [3], kilder: [KILDE_LU], kunnskap: "slaa" },
  { kode: "5.4", tekst: "Forklare forskjellen mellom == og equals, og overstyre equals så contains fungerer med eget objekt.", temaer: [4], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
];
