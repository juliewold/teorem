// Læringsmålene for forelesning 11. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F11: Laeringsmal[] = [
  { kode: "11.1", tekst: "Beskrive en algoritme med ord og oversette den til kode.", temaer: [1], kilder: ["Øving 8"], kunnskap: "maa" },
  { kode: "11.1", tekst: "Lese pseudokode og flytskjemaer.", temaer: [1], kilder: ["Emneplanen"], kunnskap: "grunn" },
  { kode: "11.1", tekst: "Prøve alle muligheter med en dobbel løkke.", temaer: [1], kilder: ["Øving 8"], kunnskap: "maa" },
  { kode: "11.2", tekst: "Forklare lineært søk og binærsøk, og følge grensene i et binærsøk.", temaer: [2], kilder: ["Øving 8"], kunnskap: "maa" },
  { kode: "11.3", tekst: "Bytte to plasser i en liste, og følge en enkel sortering steg for steg.", temaer: [3], kilder: ["Øving 6"], kunnskap: "maa" },
  { kode: "11.4", tekst: "Forklare hva som kjøres før og etter et rekursivt kall.", temaer: [4], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.5", tekst: "Finne svaret fra en rekursiv funksjon ved å skrive opp kallene.", temaer: [5], kilder: ["Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.6", tekst: "Skrive en rekursiv funksjon for tall, lister og tekst.", temaer: [6], kilder: ["Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.6", tekst: "Samle opp en liste eller en ordbok gjennom rekursive kall ved å sende den med som parameter.", temaer: [6], kilder: ["Eksamensøving uke 46", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.7", tekst: "Finne feilen i en rekursiv funksjon som ikke stopper eller gir galt svar.", temaer: [7], kilder: ["Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.8", tekst: "Tegne kallene når en funksjon kaller seg selv flere ganger, og gå gjennom nøstede lister.", temaer: [8], kilder: ["Øving 8"], kunnskap: "maa" },
  { kode: "11.9", tekst: "Velge mellom løkke og rekursjon, og skrive det samme på begge måter.", temaer: [9], kilder: ["Øving 8"], kunnskap: "grunn" },
  { kode: "11.10", tekst: "Skille mellom en funksjon og svaret den gir.", temaer: [10], kilder: ["B-4"], kunnskap: "maa" },
  { kode: "11.11", tekst: "Skrive og kalle funksjoner som tar inn en annen funksjon.", temaer: [11], kilder: ["B-4", "B-5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.12", tekst: "Undersøke en matematisk funksjon i en liste med x-verdier.", temaer: [12], kilder: ["B-5", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "11.13", tekst: "Lese lambda, og bruke key=lambda i sorted, min og max for å sortere etter noe annet enn elementet selv.", temaer: [13], kilder: ["B-4", "Tidligere eksamener"], kunnskap: "maa", merknad: "Sorted med key=lambda er brukt i løsningsforslaget til eksamen H25." },
  { kode: "11.14", tekst: "Lese, rette og skrive kode med rekursjon og funksjoner som parameter.", temaer: [14], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
];
