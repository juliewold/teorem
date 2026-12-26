// Læringsmålene for forelesning 6. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F6: Laeringsmal[] = [
  { kode: "6.1", tekst: "Lage lister og hente verdier med positive og negative plassnumre.", temaer: [1], kilder: ["H-3", "Øving 5"], kunnskap: "maa" },
  { kode: "6.1", tekst: "Avgjøre hva +, *, in, len, sum, min og max gir med lister.", temaer: [1], kilder: ["H-3", "F-7", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.2", tekst: "Endre et element, legge til nye og bygge en liste i en løkke.", temaer: [2], kilder: ["F-7", "Øving 5", "ØF uke 40"], kunnskap: "maa" },
  { kode: "6.3", tekst: "Forklare hvilke metoder som endrer listen, og hvilke som gir en verdi tilbake.", temaer: [3], kilder: ["F-8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.3", tekst: "Velge mellom append og extend, sort og sorted, og pop og remove.", temaer: [3], kilder: ["F-8", "Øving 5"], kunnskap: "maa", merknad: "Navnene kan slås opp, men ikke forskjellene." },
  { kode: "6.4", tekst: "Velge mellom å gå gjennom verdiene og å gå gjennom plassene.", temaer: [4], kilder: ["F-9", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.4", tekst: "Plukke ut, sammenligne og regne med elementer i en eller to lister.", temaer: [4], kilder: ["F-9", "Øving 5"], kunnskap: "maa" },
  { kode: "6.4", tekst: "Lese sum(...) med et uttrykk for ... i uten klammer, og si hva den gir.", temaer: [4], kilder: ["Tidligere eksamener"], kunnskap: "grunn" },
  { kode: "6.4", tekst: "Lese og skrive enumerate og list comprehension, og gjøre om en løkke som bygger en liste til én setning.", temaer: [4], kilder: ["B-9", "F-9", "Øving 6"], kunnskap: "maa" },
  { kode: "6.5", tekst: "Hente utdrag av lister, tekst og tupler med start, stopp og steg, også baklengs.", temaer: [5], kilder: ["H-7", "C-2", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.5", tekst: "Bytte ut og slette deler av en liste.", temaer: [5], kilder: ["H-7", "F-8"], kunnskap: "slaa" },
  { kode: "6.6", tekst: "Avgjøre om to navn viser til samme liste, og lage en kopi når det trengs.", temaer: [6], kilder: ["D-1 og D-2", "ØF uke 40"], kunnskap: "maa" },
  { kode: "6.7", tekst: "Forklare når en funksjon endrer listen den får inn.", temaer: [7], kilder: ["D-3", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.7", tekst: "Skrive funksjoner som enten endrer en liste eller returnerer en ny.", temaer: [7], kilder: ["D-3", "Øving 5"], kunnskap: "maa" },
  { kode: "6.8", tekst: "Fjerne elementer uten å hoppe over noen.", temaer: [8], kilder: ["F-9", "Øving 5"], kunnskap: "maa" },
  { kode: "6.9", tekst: "Bruke tupler, pakke dem ut, og forklare hvordan de skiller seg fra lister.", temaer: [9], kilder: ["E-6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.10", tekst: "Hente verdier fra lister i lister, og gå gjennom dem rad for rad.", temaer: [10], kilder: ["F-9", "Øving 5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.11", tekst: "Trekke tilfeldig fra en liste, med eller uten gjentakelser, og kontrollere at kravene alltid holder.", temaer: [13], kilder: ["C-3 og C-7", "Øving 5", "Tidligere eksamener"], kunnskap: "maa", merknad: "Navnene i random kan slås opp." },
  { kode: "6.12", tekst: "Løse sammensatte oppgaver med lister, løkker og funksjoner.", temaer: [11], kilder: ["Tidligere eksamener", "Øving 5"], kunnskap: "maa" },
];
