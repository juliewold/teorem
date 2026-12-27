// Læringsmålene for forelesning 12. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen og øving 6 for 2026.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV6 = "Øving 6 i TDT4100 våren 2026 (NTNU)";
const KILDE_EKS = "Eksamen TDT4100 2017, del 4 om lyttere (NTNU), brukt til kalibrering";

export const LAERINGSMAL_F12: Laeringsmal[] = [
  { kode: "12.1", tekst: "Forklare hvorfor en observert klasse ikke bør kjenne til alle klassene som trenger å vite om endringer.", temaer: [1], kilder: [KILDE_LU, KILDE_OV6], kunnskap: "maa" },
  { kode: "12.2", tekst: "Definere et lytter-grensesnitt, og la en observert klasse holde en liste av lyttere (observatører) som den varsler.", temaer: [2], kilder: [KILDE_LU, KILDE_OV6, KILDE_EKS], kunnskap: "maa" },
  { kode: "12.2", tekst: "Forklare hva som skjer steg for steg når den observerte klassen varsler observatørene.", temaer: [2], kilder: [KILDE_OV6], kunnskap: "maa" },
  { kode: "12.3", tekst: "Legge til og fjerne observatører, og forutsi output når flere observatører er registrert.", temaer: [3], kilder: [KILDE_OV6], kunnskap: "maa" },
  { kode: "12.4", tekst: "Kombinere observatør-observert med delegering, og kjenne til feilen der en observatør endrer listen mens den gjennomgås.", temaer: [4], kilder: [KILDE_LU, KILDE_OV6], kunnskap: "slaa" },
];
