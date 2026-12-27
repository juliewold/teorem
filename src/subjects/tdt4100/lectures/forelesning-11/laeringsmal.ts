// Læringsmålene for forelesning 11. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øvingene 4 og 6 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV4 = "Øving 4 i TDT4100 våren 2026 (NTNU)";
const KILDE_OV6 = "Øving 6 i TDT4100 våren 2026 (NTNU)";

export const LAERINGSMAL_F11: Laeringsmal[] = [
  { kode: "11.1", tekst: "Lese og tegne et klassediagram i UML med felt, metoder, synlighet og relasjoner.", temaer: [1], kilder: [KILDE_LU, KILDE_OV4], kunnskap: "maa" },
  { kode: "11.2", tekst: "Tegne et objektdiagram som viser tilstanden til objekter og referanser, og et sekvensdiagram som viser metodekall i rekkefølge.", temaer: [2], kilder: [KILDE_OV4, KILDE_OV6], kunnskap: "maa" },
  { kode: "11.3", tekst: "Forklare delegering: en klasse bruker et internt objekt til å utføre en oppgave, og beholder ansvaret for hva som skjer.", temaer: [3], kilder: [KILDE_LU, KILDE_OV6], kunnskap: "maa" },
  { kode: "11.3", tekst: "Lage en klasse som delegerer til et internt objekt, og forutsi hva programmet skriver ut.", temaer: [3], kilder: [KILDE_OV6], kunnskap: "maa" },
  { kode: "11.4", tekst: "Velge mellom arv og delegering, og forklare hvorfor arv ikke er riktig når du bare vil gjenbruke funksjonalitet.", temaer: [4], kilder: [KILDE_LU, KILDE_OV6], kunnskap: "slaa" },
];
