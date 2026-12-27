// Læringsmålene for forelesning 13. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen, øving 5 for 2026
// og eksamen 2016 del 5. Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_OV5 = "Øving 5 i TDT4100 våren 2026 (NTNU)";
const KILDE_EKS = "Eksamen TDT4100 2016, del 5 om funksjonelle grensesnitt (NTNU), brukt til kalibrering";

export const LAERINGSMAL_F13: Laeringsmal[] = [
  { kode: "13.1", tekst: "Forklare hva et funksjonelt grensesnitt er, og at det har én abstrakt metode som kan implementeres med en lambda.", temaer: [1], kilder: [KILDE_LU, KILDE_OV5, KILDE_EKS], kunnskap: "maa" },
  { kode: "13.2", tekst: "Skrive en lambda med parametere og kropp, og bruke variabler fra omgivelsene som er effektivt endelige.", temaer: [2], kilder: [KILDE_OV5, KILDE_EKS], kunnskap: "maa" },
  { kode: "13.3", tekst: "Forklare strategi-mønsteret og lage en klasse som tar en strategi i konstruktøren og bruker den.", temaer: [3], kilder: [KILDE_LU, KILDE_OV5], kunnskap: "maa" },
  { kode: "13.4", tekst: "Velge mellom strategi, arv og delegering ut fra om oppførselen skal kunne byttes mens programmet kjører.", temaer: [4], kilder: [KILDE_LU, KILDE_OV5], kunnskap: "slaa" },
];
