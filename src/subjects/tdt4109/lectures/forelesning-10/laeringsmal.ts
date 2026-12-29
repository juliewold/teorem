// Læringsmålene for forelesning 10. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F10: Laeringsmal[] = [
  { kode: "10.1", tekst: "Åpne en fil med with og lese innholdet som tekst.", temaer: [1], kilder: ["D-6"], kunnskap: "maa" },
  { kode: "10.2", tekst: "Gå gjennom en fil linje for linje, og velge mellom read, readline og readlines.", temaer: [2], kilder: ["D-6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.2", tekst: "Forklare hvor linjeskiftet kommer fra, og fjerne det.", temaer: [2], kilder: ["D-6"], kunnskap: "maa" },
  { kode: "10.3", tekst: "Gjøre linjene i en fil om til lister eller ordbøker med riktige typer.", temaer: [3], kilder: ["D-6", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.4", tekst: "Skrive data til en fil, og velge mellom w og a.", temaer: [4], kilder: ["D-6", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.5", tekst: "Si hvilke linjer som kjøres når en feil oppstår i en try-blokk.", temaer: [5], kilder: ["D-7", "D-8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.5", tekst: "Velge mellom if og try.", temaer: [5], kilder: ["D-7"], kunnskap: "grunn" },
  { kode: "10.6", tekst: "Kjenne igjen de vanlige unntakene, og fange dem med riktig except.", temaer: [6], kilder: ["D-7", "D-8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.7", tekst: "Plassere try riktig i forhold til en løkke, og spørre på nytt etter ugyldig inndata.", temaer: [7], kilder: ["D-7", "D-8", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.7", tekst: "Forklare hva else og finally gjør etter en try.", temaer: [7], kilder: ["D-8"], kunnskap: "grunn" },
  { kode: "10.8", tekst: "Skrive funksjoner som sier fra om feil med raise.", temaer: [8], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.9", tekst: "Lese filer med manglende eller ugyldige data, og data som går over flere linjer.", temaer: [9], kilder: ["D-6", "D-7", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "10.10", tekst: "Hente data med requests.get, og forklare hva status_code, text og json() gir.", temaer: [10], kilder: ["ØF uke 42", "Øving 6"], kunnskap: "slaa", merknad: "Ikke med i H25 eller K26. Øving 7 bruker det." },
  { kode: "10.11", tekst: "Forklare delene av en adresse, og gi valg med params.", temaer: [11], kilder: ["ØF uke 42", "Øving 7"], kunnskap: "slaa" },
  { kode: "10.11", tekst: "Finne ut hvordan et svar fra et API er bygget opp, og hente ut det du trenger.", temaer: [11], kilder: ["ØF uke 41", "Øving 7"], kunnskap: "maa" },
  { kode: "10.12", tekst: "Skille mellom en dårlig statuskode og et unntak, og håndtere begge.", temaer: [12], kilder: ["ØF uke 42", "Øving 7"], kunnskap: "maa", merknad: "Navnene på unntakene kan slås opp." },
  { kode: "10.13", tekst: "Sette sammen henting, utvalg og lagring i egne funksjoner.", temaer: [13], kilder: ["Øving 7"], kunnskap: "grunn" },
  { kode: "10.14", tekst: "Lese, rette og skrive kode som bruker filer, unntak og svar fra nettet.", temaer: [14], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
];
