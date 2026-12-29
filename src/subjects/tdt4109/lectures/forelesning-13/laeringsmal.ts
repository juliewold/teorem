// Læringsmålene for forelesning 13. Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F13: Laeringsmal[] = [
  { kode: "13.1", tekst: "Forklare forskjellen mellom en liste og en array, og hva + og * gjør med hver av dem.", temaer: [1], kilder: ["H-8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "13.2", tekst: "Lage arrays med np.array, arange, linspace, zeros og ones.", temaer: [2], kilder: ["H-8", "Øving 6"], kunnskap: "maa" },
  { kode: "13.3", tekst: "Regne på hele arrays, og bruke NumPy-funksjoner som sum, max og sqrt, med axis i tabeller.", temaer: [3], kilder: ["H-8", "Øving 6"], kunnskap: "maa" },
  { kode: "13.3", tekst: "Sammenligne en array med et tall, og telle hvor mange elementer som passer.", temaer: [3], kilder: ["H-8"], kunnskap: "slaa" },
  { kode: "13.4", tekst: "Forklare hva fast lengde og fast type betyr når du legger til eller bytter ut elementer.", temaer: [4], kilder: ["H-8"], kunnskap: "maa" },
  { kode: "13.5", tekst: "Skille mellom reshape, np.resize, tolist og transponering.", temaer: [5], kilder: ["H-9", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "13.6", tekst: "Lese tall fra en fil med loadtxt, og følge en løkke som endrer dem.", temaer: [6], kilder: ["H-11", "Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "13.7", tekst: "Trekke tilfeldig fra en liste, med eller uten gjentakelser, og kontrollere at kravene alltid holder.", temaer: [7], kilder: ["C-3 og C-7", "Øving 5", "Tidligere eksamener"], kunnskap: "maa", merknad: "Navnene i random kan slås opp." },
  { kode: "13.8", tekst: "Tegne grafer av data og funksjoner med tittel, aksenavn og forklaring.", temaer: [8], kilder: ["F-7", "F-8", "Øving 7"], kunnskap: "maa" },
  { kode: "13.9", tekst: "Velge mellom søylediagram, kakediagram og histogram, og tegne dem.", temaer: [9], kilder: ["F-9", "Øving 7"], kunnskap: "slaa" },
  { kode: "13.10", tekst: "Lese, rette og skrive kode som bruker arrays og rutenett.", temaer: [10], kilder: ["Øving 6", "Eksamensøving uke 46"], kunnskap: "maa" },
];
