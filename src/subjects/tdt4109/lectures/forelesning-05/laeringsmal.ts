// Læringsmålene for forelesning 5. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F5: Laeringsmal[] = [
  { kode: "5.1", tekst: "Forklare hvilke variabler som er lokale, og følge et program der samme navn brukes flere steder.", temaer: [1], kilder: ["F-10", "H-6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "5.2", tekst: "Lese en global variabel i en funksjon, og forklare hvorfor en tilordning ikke endrer den.", temaer: [2], kilder: ["F-10"], kunnskap: "maa" },
  { kode: "5.2", tekst: "Forklare hva global gjør, og hvorfor argumenter og return vanligvis er bedre.", temaer: [2], kilder: ["F-10", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "5.3", tekst: "Returnere flere verdier og pakke dem ut.", temaer: [3], kilder: ["F-10", "ØF uke 40", "Øving 4"], kunnskap: "maa" },
  { kode: "5.3", tekst: "Bytte om verdiene til to variabler.", temaer: [3], kilder: ["Øving 4"], kunnskap: "maa" },
  { kode: "5.4", tekst: "Lage parametre med standardverdi, og kalle med navngitte argumenter.", temaer: [4], kilder: ["H-4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "5.4", tekst: "Finne hvilken parameter hvert argument havner i.", temaer: [4], kilder: ["H-4"], kunnskap: "maa" },
  { kode: "5.4", tekst: "Lese typehint i funksjonshodet, for eksempel tall: list og -> int, og vite at Python ikke sjekker dem.", temaer: [4], kilder: ["Øving 7", "Tidligere eksamener"], kunnskap: "grunn" },
  { kode: "5.5", tekst: "Plassere return riktig i løkker og betingelser.", temaer: [5], kilder: ["H-5", "Øving 4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "5.5", tekst: "Forklare når en funksjon gir None.", temaer: [5], kilder: ["H-5"], kunnskap: "maa" },
  { kode: "5.6", tekst: "Bruke en funksjon inne i en annen, og følge kallene.", temaer: [6], kilder: ["H-6", "Øving 4", "ØF uke 40"], kunnskap: "maa" },
  { kode: "5.6", tekst: "Forklare hvordan Euklids metode finner største felles faktor.", temaer: [6], kilder: ["Øving 4"], kunnskap: "grunn" },
  { kode: "5.7", tekst: "Dele en oppgavetekst i funksjoner med tydelig inn og ut.", temaer: [7], kilder: ["H-6", "Øving 4", "ØF uke 40"], kunnskap: "maa" },
  { kode: "5.7", tekst: "Forklare en funksjon med en dokstreng.", temaer: [7], kilder: ["H-6"], kunnskap: "slaa" },
  { kode: "5.8", tekst: "Velge testverdier som avslører feil, og finne feilen.", temaer: [8], kilder: ["Øving 4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "5.8", tekst: "Kjøre et program linje for linje i en debugger.", temaer: [8], kilder: ["Emneplanen"], kunnskap: "grunn" },
  { kode: "5.9", tekst: "Lese, fullføre og skrive programmer med flere funksjoner.", temaer: [9], kilder: ["Tidligere eksamener", "Øving 4"], kunnskap: "maa" },
];
