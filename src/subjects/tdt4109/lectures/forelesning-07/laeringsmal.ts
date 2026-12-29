// Læringsmålene for forelesning 7. Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F7: Laeringsmal[] = [
  { kode: "7.1", tekst: "Hente tegn og utdrag av en tekst, også baklengs.", temaer: [1, 2], kilder: ["C-2", "H-7", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.1", tekst: "Forklare at en tekst ikke kan endres, og lage en ny i stedet.", temaer: [1, 2], kilder: ["D-4"], kunnskap: "maa" },
  { kode: "7.1", tekst: "Hente ut ett tegn med positiv eller negativ indeks, og se når det gir feil.", temaer: [1], kilder: ["G-2 og G-3", "Tidligere eksamener"], kunnskap: "maa", merknad: "Mer om tekst kommer i forelesning 7." },
  { kode: "7.3", tekst: "Sammenligne tekster, også når store og små bokstaver er blandet.", temaer: [3], kilder: ["G-2 og G-3", "Øving 2"], kunnskap: "maa" },
  { kode: "7.3", tekst: "Forklare rekkefølgen til tegn, og bruke ord og chr.", temaer: [3], kilder: ["G-2 og G-3"], kunnskap: "slaa", merknad: "Rekkefølgen må du kunne, men ikke numrene." },
  { kode: "7.4", tekst: "Bruke linjeskift og andre spesialtegn, og vite at de teller som ett tegn.", temaer: [4], kilder: ["D-4", "Øving 5"], kunnskap: "maa" },
  { kode: "7.4", tekst: "Tegne mønstre med * og en løkke.", temaer: [4], kilder: ["Øving 5", "ØF uke 40"], kunnskap: "maa" },
  { kode: "7.5", tekst: "Forklare hva en tekstmetode gir, og ta vare på svaret.", temaer: [5], kilder: ["D-4", "D-5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.5", tekst: "Rense og bytte ut deler av en tekst med strip, replace, upper og lower.", temaer: [5], kilder: ["D-5", "Øving 5"], kunnskap: "maa" },
  { kode: "7.6", tekst: "Finne plassen til en del av teksten, og klippe ut det som står foran, bak eller mellom.", temaer: [6], kilder: ["D-5", "G-2", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.6", tekst: "Velge mellom in, find og index, og håndtere at teksten ikke finnes.", temaer: [6], kilder: ["D-5", "G-3"], kunnskap: "maa" },
  { kode: "7.7", tekst: "Sjekke om en tekst har riktig innhold, med metodene som starter på is.", temaer: [7], kilder: ["D-5", "Øving 5"], kunnskap: "maa" },
  { kode: "7.8", tekst: "Telle, ta bort og bytte ut tegn med en løkke som bygger en ny tekst.", temaer: [8], kilder: ["G-2", "Øving 5", "ØF uke 40"], kunnskap: "maa" },
  { kode: "7.8", tekst: "Regne med tegn ved hjelp av ord og chr.", temaer: [8], kilder: ["C-2", "Øving 5"], kunnskap: "slaa" },
  { kode: "7.9", tekst: "Finne alle treff og sammenligne to tekster uten ferdige metoder.", temaer: [9], kilder: ["G-3", "Øving 5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.10", tekst: "Dele en tekst med split, og forutsi når listen får tomme tekster.", temaer: [10], kilder: ["D-5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.10", tekst: "Gjøre et fast antall tall i en tekst om til tall med map(int, ...), og pakke dem ut i variabler.", temaer: [10], kilder: ["Tidligere eksamener", "ØF uke 47"], kunnskap: "maa" },
  { kode: "7.11", tekst: "Sette sammen en liste til én tekst med join.", temaer: [11], kilder: ["D-5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.12", tekst: "Hente tall ut av en tekst, også når deler mangler.", temaer: [12], kilder: ["G-2", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.13", tekst: "Finne tegnet som står på en gitt plass i en tekst, også når indeksen er et uttrykk, og se når det gir Error.", temaer: [13], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "7.14", tekst: "Lese, rette og skrive funksjoner som behandler tekst.", temaer: [14], kilder: ["Tidligere eksamener", "Øving 5"], kunnskap: "maa" },
];
