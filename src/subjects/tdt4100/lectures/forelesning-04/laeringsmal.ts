// Læringsmålene for forelesning 4. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 2 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 2 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F4: Laeringsmal[] = [
  { kode: "4.1", tekst: "Forklare hva innkapsling er, og hvorfor felt bør være private.", temaer: [1], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "4.2", tekst: "Skrive gettere, og bare lage settere der verdien skal kunne endres fra utsiden.", temaer: [2], kilder: [KILDE_OV], kunnskap: "maa" },
  { kode: "4.3", tekst: "Validere argumenter i en metode og kaste IllegalArgumentException ved ugyldige verdier.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "4.3", tekst: "Forklare hva en gyldig tilstand er, og hvordan klassen sikrer den.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "4.4", tekst: "Kombinere private felt, validering i konstruktøren og metoder i en klasse med flere felt.", temaer: [4], kilder: [KILDE_OV], kunnskap: "maa" },
];
