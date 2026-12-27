// Læringsmålene for forelesning 9. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen.
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_EKS = "Eksamen TDT4100 2016, del 4 om IO (NTNU), brukt til kalibrering";

export const LAERINGSMAL_F9: Laeringsmal[] = [
  { kode: "9.1", tekst: "Lese tekst linje for linje med Scanner, og forklare hva hasNextLine og nextLine gjør.", temaer: [1], kilder: [KILDE_LU, KILDE_EKS], kunnskap: "maa" },
  { kode: "9.2", tekst: "Dele en linje med split og gjøre om deler til tall med Integer.parseInt eller Double.parseDouble.", temaer: [2], kilder: [KILDE_LU, KILDE_EKS], kunnskap: "maa" },
  { kode: "9.2", tekst: "Forklare hvorfor heltallsdivisjon og cast må skrives riktig når et gjennomsnitt beregnes.", temaer: [2], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "9.3", tekst: "Skrive tekst med PrintWriter, og forklare at Writer og Reader er felles grensesnitt for tekst fra fil, tekst i minnet og andre kilder.", temaer: [3], kilder: [KILDE_LU, KILDE_EKS], kunnskap: "slaa" },
  { kode: "9.4", tekst: "Håndtere FileNotFoundException, og bruke try med ressurser slik at filen alltid lukkes.", temaer: [4], kilder: [KILDE_LU], kunnskap: "maa" },
];
