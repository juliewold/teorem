// Læringsmålene for forelesning 6. Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F6: Laeringsmal[] = [
  { kode: "6.1", tekst: "Kalle ferdige funksjoner med riktige argumenter, og bruke returverdien videre.", temaer: [1], kilder: ["H-4", "ØF1"], kunnskap: "maa" },
  { kode: "6.1", tekst: "Importere en modul og bruke funksjoner og verdier fra den.", temaer: [1], kilder: ["H-4", "ØF2"], kunnskap: "maa" },
  { kode: "6.2", tekst: "Lage egne funksjoner med parametre og return.", temaer: [2], kilder: ["H-4", "H-5"], kunnskap: "maa" },
  { kode: "6.2", tekst: "Skille mellom å definere og å kalle en funksjon, og mellom parameter og argument.", temaer: [2], kilder: ["H-4", "H-6"], kunnskap: "maa" },
  { kode: "6.3", tekst: "Forklare forskjellen på return og print, og hva None betyr.", temaer: [3], kilder: ["H-5"], kunnskap: "maa" },
  { kode: "6.4", tekst: "Følge rekkefølgen når funksjoner kaller hverandre.", temaer: [4], kilder: ["H-6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.4", tekst: "Forklare at variabler i en funksjon er lokale.", temaer: [4, 5], kilder: ["H-6"], kunnskap: "maa" },
  { kode: "6.5", tekst: "Forklare hvilke variabler som er lokale, og følge et program der samme navn brukes flere steder.", temaer: [5], kilder: ["F-10", "H-6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.6", tekst: "Lese en global variabel i en funksjon, og forklare hvorfor en tilordning ikke endrer den.", temaer: [6], kilder: ["F-10"], kunnskap: "maa" },
  { kode: "6.6", tekst: "Forklare hva global gjør, og hvorfor argumenter og return vanligvis er bedre.", temaer: [6], kilder: ["F-10", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.7", tekst: "Returnere flere verdier og pakke dem ut.", temaer: [7], kilder: ["F-10", "ØF uke 40", "Øving 4"], kunnskap: "maa" },
  { kode: "6.7", tekst: "Bytte om verdiene til to variabler.", temaer: [7], kilder: ["Øving 4"], kunnskap: "maa" },
  { kode: "6.8", tekst: "Lage parametre med standardverdi, og kalle med navngitte argumenter.", temaer: [8], kilder: ["H-4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.8", tekst: "Finne hvilken parameter hvert argument havner i.", temaer: [8], kilder: ["H-4"], kunnskap: "maa" },
  { kode: "6.8", tekst: "Lese typehint i funksjonshodet, og vite at Python ikke sjekker dem.", temaer: [8], kilder: ["Øving 7", "Tidligere eksamener"], kunnskap: "grunn" },
  { kode: "6.9", tekst: "Plassere return riktig i løkker og betingelser.", temaer: [9], kilder: ["H-5", "Øving 4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "6.9", tekst: "Forklare når en funksjon gir None.", temaer: [9], kilder: ["H-5"], kunnskap: "maa" },
  { kode: "6.10", tekst: "Bruke en funksjon inne i en annen, og følge kallene.", temaer: [10], kilder: ["H-6", "Øving 4", "ØF uke 40"], kunnskap: "maa" },
  { kode: "6.10", tekst: "Forklare hvordan Euklids metode finner største felles faktor.", temaer: [10], kilder: ["Øving 4"], kunnskap: "grunn" },
  { kode: "6.11", tekst: "Bruke betingelser i funksjoner, slik at alle tilfeller får en returverdi.", temaer: [11], kilder: ["G-6", "ØF2"], kunnskap: "maa" },
  { kode: "6.12", tekst: "Oversette krav med ord til kode, og prøve grenseverdiene.", temaer: [12], kilder: ["Øving 2", "ØF2"], kunnskap: "maa" },
  { kode: "6.13", tekst: "Vurdere om en funksjon med valg gir riktig svar i alle tilfeller.", temaer: [13], kilder: ["Tidligere eksamener", "G-6"], kunnskap: "maa" },
  { kode: "6.14", tekst: "Lese, fullføre og skrive programmer med flere funksjoner.", temaer: [14], kilder: ["Tidligere eksamener", "Øving 4"], kunnskap: "maa" },
];
