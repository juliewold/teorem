// Læringsmålene for forelesning 2. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F2: Laeringsmal[] = [
  { kode: "2.1", tekst: "Skrive ut flere verdier på en linje, og forklare forskjellen på komma og pluss.", temaer: [1], kilder: ["I-9 og I-10", "Øving 1"], kunnskap: "maa" },
  { kode: "2.1", tekst: "Styre mellomrom og linjeskift med sep, end og \\n.", temaer: [1], kilder: ["I-9 og I-10", "Øving 1"], kunnskap: "slaa", merknad: "Du må forstå koden når du ser den." },
  { kode: "2.2", tekst: "Lese inn verdier med input, ta vare på dem og gjøre dem om til riktig type.", temaer: [2], kilder: ["I-9 og I-10", "ØF1", "Øving 1"], kunnskap: "maa" },
  { kode: "2.2", tekst: "Dele et program i innlesing, utregning og utskrift.", temaer: [2], kilder: ["Øving 1", "ØF1"], kunnskap: "maa" },
  { kode: "2.3", tekst: "Sette variabler og uttrykk inn i tekst med f-strenger.", temaer: [3], kilder: ["I-11", "ØF2", "Øving 1"], kunnskap: "maa" },
  { kode: "2.4", tekst: "Vise tall med et bestemt antall desimaler, og forklare hvorfor verdien ikke endres.", temaer: [4], kilder: ["I-11", "ØF2", "Øving 1"], kunnskap: "maa" },
  { kode: "2.4", tekst: "Forstå formatkoder for bredde, justering, prosent og tusenskille.", temaer: [4], kilder: ["I-11", "ØF2"], kunnskap: "slaa", merknad: "Kodene kan slås opp på eksamen." },
  { kode: "2.5", tekst: "Kalle ferdige funksjoner med riktige argumenter, og bruke returverdien videre.", temaer: [5], kilder: ["H-4", "ØF1"], kunnskap: "maa" },
  { kode: "2.5", tekst: "Importere en modul og bruke funksjoner og verdier fra den.", temaer: [5], kilder: ["H-4", "ØF2"], kunnskap: "maa" },
  { kode: "2.6", tekst: "Lage egne funksjoner med parametre og return.", temaer: [6], kilder: ["H-4", "H-5"], kunnskap: "maa" },
  { kode: "2.6", tekst: "Skille mellom å definere og å kalle en funksjon, og mellom parameter og argument.", temaer: [6], kilder: ["H-4", "H-6"], kunnskap: "maa" },
  { kode: "2.7", tekst: "Forklare forskjellen på return og print, og hva None betyr.", temaer: [7], kilder: ["H-5"], kunnskap: "maa" },
  { kode: "2.8", tekst: "Følge rekkefølgen når funksjoner kaller hverandre.", temaer: [8], kilder: ["H-6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "2.8", tekst: "Forklare at variabler i en funksjon er lokale.", temaer: [8], kilder: ["H-6"], kunnskap: "maa", merknad: "Forelesning 5 går grundigere inn på dette." },
  { kode: "2.9", tekst: "Lese, rette og skrive korte programmer med egne funksjoner.", temaer: [9], kilder: ["Tidligere eksamener", "ØF1", "Øving 1"], kunnskap: "maa" },
];
