// Læringsmålene for forelesning 3. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øvingene for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 1 og 3 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F3: Laeringsmal[] = [
  { kode: "3.1", tekst: "Forklare forskjellen på en klasse og et objekt, og lage objekter med new.", temaer: [1], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "3.2", tekst: "Skrive felt og en konstruktør som setter startverdier.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "3.2", tekst: "Bruke this for å skille felt fra parametere med samme navn.", temaer: [2], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "3.3", tekst: "Skrive instansmetoder som leser og endrer tilstanden til et objekt, og kalle dem med punktum.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "3.3", tekst: "Tegne et enkelt tilstandsdiagram for et objekt.", temaer: [3], kilder: [KILDE_OV], kunnskap: "slaa" },
  { kode: "3.4", tekst: "Forklare at en variabel av klassetype holder en referanse, og forutsi hva som skjer når to variabler peker på samme objekt.", temaer: [4], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "3.4", tekst: "Forklare at == sammenligner referanser, ikke innholdet i objektene.", temaer: [4], kilder: [KILDE_LU], kunnskap: "maa" },
];
