// Læringsmålene for forelesning 2. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øvingene for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 0 og 1 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F2: Laeringsmal[] = [
  { kode: "2.1", tekst: "Skrive if, else if og else med boolske uttrykk, og forklare forskjellen på = og ==.", temaer: [1], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "2.1", tekst: "Kombinere betingelser med &&, || og !, og vite at && regnes før ||.", temaer: [1], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "2.2", tekst: "Skrive while- og for-løkker, og følge hvordan en teller endrer seg for hver runde.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "2.2", tekst: "Unngå den vanlige feilen med av-by-én i løkker.", temaer: [2], kilder: [KILDE_LU], kunnskap: "slaa" },
  { kode: "2.3", tekst: "Skrive metoder med parametre og returverdi, og kalle dem fra main.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "2.3", tekst: "Forklare at primitive verdier kopieres når de sendes inn i en metode.", temaer: [3], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "2.4", tekst: "Forklare hvorfor main og hjelpemetoder må være static, og kjenne igjen feilen static context.", temaer: [4], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
];
