// Læringsmålene for forelesning 14. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og forelesning 12.
// JavaFX er ikke kontrollert mot øvingstekst eller eksamen for 2026: øving 8 og 9 var ikke tilgjengelige ved utarbeidelsen.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_F12 = "Forelesning 12 i denne modulen (observatør-observert)";
const MERKNAD_JAVAFX = "Ikke kontrollert mot øving 8 eller 9 for 2026. Sjekk mot øvingene ved semesterstart og juster ved behov.";

export const LAERINGSMAL_F14: Laeringsmal[] = [
  { kode: "14.1", tekst: "Forklare hvordan et JavaFX-program starter: en klasse som utvider Application, start-metoden og launch.", temaer: [1], kilder: [KILDE_LU], kunnskap: "slaa", merknad: MERKNAD_JAVAFX },
  { kode: "14.2", tekst: "Bygge et enkelt vindu med Scene, en layout og komponentene Label og Button.", temaer: [2], kilder: [KILDE_LU], kunnskap: "slaa", merknad: MERKNAD_JAVAFX },
  { kode: "14.3", tekst: "Gi en knapp oppførsel med en hendelse, og skrive hendelsen som en lambda.", temaer: [3], kilder: [KILDE_LU], kunnskap: "slaa", merknad: MERKNAD_JAVAFX },
  { kode: "14.4", tekst: "Forklare hvordan et vindu er en lytter til modellen: modellen endres, og visningen oppdateres ved varsling.", temaer: [4], kilder: [KILDE_F12, KILDE_LU], kunnskap: "maa" },
];
