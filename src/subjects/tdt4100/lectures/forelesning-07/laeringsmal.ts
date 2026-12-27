// Læringsmålene for forelesning 7. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 5 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 5 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F7: Laeringsmal[] = [
  { kode: "7.1", tekst: "Skrive et grensesnitt med metodesignaturer, og lage en klasse som implements grensesnittet.", temaer: [1], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "7.1", tekst: "Bruke et grensesnitt som variabeltype og som elementtype i en samling, og forklare hvorfor det gir polymorfi.", temaer: [1], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "7.1", tekst: "Forklare at en klasse kan implementere flere grensesnitt, men bare arve fra én superklasse.", temaer: [1], kilder: [KILDE_LU], kunnskap: "slaa" },
  { kode: "7.2", tekst: "Implementere Comparable<T> med compareTo, og forklare hva fortegnet på returverdien betyr.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "7.3", tekst: "Skrive en Comparator for en annen rekkefølge enn compareTo, og bruke den i Collections.sort.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "7.4", tekst: "Implementere Iterable<T> og Iterator<T>, og forklare hva for-each gjør steg for steg.", temaer: [4], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
];
