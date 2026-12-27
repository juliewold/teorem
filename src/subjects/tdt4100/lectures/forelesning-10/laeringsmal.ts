// Læringsmålene for forelesning 10. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 3 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV = "Øving 3 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F10: Laeringsmal[] = [
  { kode: "10.1", tekst: "Forklare hvorfor en test skal ha et forventet resultat, og skille mellom manuell og automatisk testing.", temaer: [1], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "10.2", tekst: "Velge testtilfeller som dekker vanlige tilfeller, grensetilfeller og ugyldig input.", temaer: [2], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
  { kode: "10.3", tekst: "Skrive enhetstester med JUnit, med @Test, assertEquals og assertThrows, og forklare hvorfor testen er uavhengig av resten av programmet.", temaer: [3], kilder: [KILDE_LU, KILDE_OV], kunnskap: "slaa" },
  { kode: "10.4", tekst: "Feilsøke med breakpoint, steg for steg og spor av verdier, og finne forskjellen mellom forventet og faktisk verdi.", temaer: [4], kilder: [KILDE_LU, KILDE_OV], kunnskap: "maa" },
];
