// Læringsmålene for forelesning 6. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 7 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 7 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F6: Laeringsmal[] = [
  { kode: "6.1", tekst: "Lage en underklasse med extends, og kalle superklassens konstruktør med super(...).", temaer: [1], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "6.1", tekst: "Forklare at en underklasse arver felt og metoder, og at en underklasse er en type superklassen.", temaer: [1], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "6.2", tekst: "Overstyre en metode med @Override, og forklare hvorfor signaturen må være lik.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "6.3", tekst: "Forklare forskjellen på variabeltype og objekttype, og avgjøre hvilken metode som kjøres ved et kall.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "6.3", tekst: "Forklare dynamisk metodebinding stegvis: hva kompilatoren sjekker, og hva som skjer ved kjøring.", temaer: [3], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "6.4", tekst: "Skrive abstrakte klasser og abstrakte metoder, og forklare hvorfor en abstrakt klasse ikke kan lages med new.", temaer: [4], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
];
