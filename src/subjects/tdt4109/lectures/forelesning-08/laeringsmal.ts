// Læringsmålene for forelesning 8. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F8: Laeringsmal[] = [
  { kode: "8.1", tekst: "Forklare forskjellen mellom en liste og en array, og hva + og * gjør med hver av dem.", temaer: [1], kilder: ["H-8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "8.2", tekst: "Lage arrays med np.array, arange, linspace, zeros og ones.", temaer: [2], kilder: ["H-8", "Øving 6"], kunnskap: "maa" },
  { kode: "8.3", tekst: "Regne på hele arrays, og bruke NumPy-funksjoner som sum, max og sqrt, med axis i tabeller.", temaer: [3], kilder: ["H-8", "Øving 6"], kunnskap: "maa" },
  { kode: "8.3", tekst: "Sammenligne en array med et tall, og telle hvor mange elementer som passer.", temaer: [3], kilder: ["H-8"], kunnskap: "slaa" },
  { kode: "8.4", tekst: "Forklare hva fast lengde og fast type betyr når du legger til eller bytter ut elementer.", temaer: [4], kilder: ["H-8"], kunnskap: "maa" },
  { kode: "8.5", tekst: "Bruke rad og kolonne til å slå opp i et rutenett, og finne formen.", temaer: [5], kilder: ["H-9", "H-10", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "8.6", tekst: "Hente ut og endre rader, kolonner og blokker med slicing.", temaer: [6], kilder: ["H-9", "H-10", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "8.7", tekst: "Skrive doble løkker som gir ett svar per rad eller per kolonne.", temaer: [7], kilder: ["E-5", "H-7", "Øving 5"], kunnskap: "maa" },
  { kode: "8.8", tekst: "Søke radvis, kolonnevis og langs diagonaler i et rutenett, også etter like verdier på rad.", temaer: [8], kilder: ["H-7", "Øving 7", "Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "8.9", tekst: "Forklare når en endring i et utdrag eller en kopi også endrer originalen.", temaer: [9], kilder: ["H-3", "H-8"], kunnskap: "maa" },
  { kode: "8.10", tekst: "Skille mellom reshape, resize, tolist og transponering.", temaer: [10], kilder: ["H-9", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "8.11", tekst: "Lese tall fra en fil med loadtxt, og følge en løkke som endrer dem.", temaer: [11], kilder: ["H-11", "Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "8.12", tekst: "Tegne grafer av data og funksjoner med tittel, aksenavn og forklaring.", temaer: [12], kilder: ["F-7", "F-8", "Øving 7"], kunnskap: "maa" },
  { kode: "8.13", tekst: "Velge mellom søylediagram, kakediagram og histogram, og tegne dem.", temaer: [13], kilder: ["F-9", "Øving 7"], kunnskap: "slaa" },
  { kode: "8.14", tekst: "Lese, rette og skrive kode som bruker arrays og rutenett.", temaer: [14], kilder: ["Øving 6", "Eksamensøving uke 46"], kunnskap: "maa" },
];
