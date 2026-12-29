// Læringsmålene for forelesning 3. Kilder viser hvor målet kommer fra: «Tidligere eksamener» betyr at målet
// er hentet fra oppgaver som har vært på eksamen. «Laget av Teorem» betyr at oppgavene ikke er hentet fra en eksamen.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F3: Laeringsmal[] = [
  { kode: "3.1", tekst: "Sammenligne verdier med ==, !=, <, <=, > og >=, og bruke in på tekst. Avgjøre om svaret blir True eller False.", temaer: [1], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.1", tekst: "Skille mellom = og ==, og finne skrivefeil som gir en syntaksfeil.", temaer: [1, 5], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.2", tekst: "Regne ut and og or, og avgjøre når hver av dem er sann.", temaer: [2], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.2", tekst: "Forklare når Python hopper over høyre side, og ordne sjekkene slik at de ikke gir feil.", temaer: [2], kilder: ["Laget av Teorem"], kunnskap: "maa" },
  { kode: "3.3", tekst: "Bruke not, og forklare hva not gjelder. Bruke parenteser når hele uttrykket skal snus.", temaer: [3], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.3", tekst: "Regne ut uttrykk med flere operatorer i riktig rekkefølge, og bruke parenteser der de endrer svaret.", temaer: [3], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.4", tekst: "Avgjøre om en verdi som ikke er True eller False, er sann eller usann i en betingelse, og si hva and og or gir tilbake.", temaer: [4], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  { kode: "3.4", tekst: "Forklare hvorfor if x == 1 or 2 alltid er sann.", temaer: [4], kilder: ["Laget av Teorem"], kunnskap: "maa" },
  { kode: "3.5", tekst: "Svare på oppgaver der hvert uttrykk skal krysses av som True, False eller Error, uten å kjøre programmet.", temaer: [5], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
];
