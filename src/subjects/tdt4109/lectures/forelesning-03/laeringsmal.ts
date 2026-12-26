// Læringsmålene for forelesning 3. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F3: Laeringsmal[] = [
  { kode: "3.1", tekst: "Bruke de seks sammenligningsoperatorene, og skille mellom = og ==.", temaer: [1], kilder: ["G-1", "Øving 2"], kunnskap: "maa" },
  { kode: "3.1", tekst: "Avgjøre når en sammenligning gir True, False eller feil.", temaer: [1], kilder: ["G-1", "G-4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.2", tekst: "Styre hvilke linjer som kjøres med if, else og innrykk.", temaer: [2], kilder: ["G-5", "ØF2", "Øving 2"], kunnskap: "maa" },
  { kode: "3.3", tekst: "Lage en if-elif-else-kjede med riktig rekkefølge.", temaer: [3], kilder: ["G-6", "Øving 2"], kunnskap: "maa" },
  { kode: "3.3", tekst: "Velge mellom elif og en ny if.", temaer: [3, 8], kilder: ["G-6", "G-9"], kunnskap: "maa" },
  { kode: "3.4", tekst: "Regne ut uttrykk med and, or og not i riktig rekkefølge.", temaer: [4], kilder: ["G-7 og G-8", "Øving 2"], kunnskap: "maa" },
  { kode: "3.4", tekst: "Forklare når Python lar være å regne ut høyre side.", temaer: [4], kilder: ["C-8"], kunnskap: "maa" },
  { kode: "3.4", tekst: "Skrive om en betingelse uten å endre meningen.", temaer: [4], kilder: ["G-9"], kunnskap: "grunn" },
  { kode: "3.4", tekst: "Sjekke om en verdi er None med is, og gjøre sjekken før verdien brukes.", temaer: [4], kilder: ["B-5", "Øving 7"], kunnskap: "maa" },
  { kode: "3.5", tekst: "Følge og skrive nøstede betingelser.", temaer: [5], kilder: ["G-5", "Øving 2"], kunnskap: "maa" },
  { kode: "3.5", tekst: "Bruke betingelser i funksjoner, slik at alle tilfeller får en returverdi.", temaer: [5], kilder: ["G-6", "ØF2"], kunnskap: "maa" },
  { kode: "3.6", tekst: "Hente ut ett tegn med positiv eller negativ indeks, og se når det gir feil.", temaer: [6], kilder: ["G-2 og G-3", "Tidligere eksamener"], kunnskap: "maa", merknad: "Mer om tekst kommer i forelesning 7." },
  { kode: "3.7", tekst: "Sammenligne tekster, også når store og små bokstaver er blandet.", temaer: [7], kilder: ["G-2 og G-3", "Øving 2"], kunnskap: "maa" },
  { kode: "3.7", tekst: "Forklare rekkefølgen til tegn, og bruke ord og chr.", temaer: [7], kilder: ["G-2 og G-3"], kunnskap: "slaa", merknad: "Rekkefølgen må du kunne, men ikke numrene." },
  { kode: "3.8", tekst: "Oversette krav med ord til betingelser, og prøve grenseverdiene.", temaer: [8], kilder: ["Øving 2", "ØF2"], kunnskap: "maa" },
  { kode: "3.8", tekst: "Trekke tilfeldige verdier med random.", temaer: [8], kilder: ["G-10"], kunnskap: "slaa" },
  { kode: "3.9", tekst: "Vurdere om en ferdig if-kjede gir riktig svar i alle tilfeller.", temaer: [9], kilder: ["Tidligere eksamener", "G-6"], kunnskap: "maa" },
];
