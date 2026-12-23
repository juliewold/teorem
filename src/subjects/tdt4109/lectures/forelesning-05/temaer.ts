import type { Tema } from "../innhold";
import { TemaDelOpp } from "./delopp";
import { TemaEksamen } from "./eksamen";
import { TemaFlereVerdier } from "./flereverdier";
import { TemaGlobale } from "./globale";
import { TemaLokale } from "./lokale";
import { TemaNarSlutter } from "./narslutter";
import { OppsummeringF5 } from "./oppsummering";
import { TemaSamarbeid } from "./samarbeid";
import { TemaStandardverdier } from "./standardverdier";
import { TemaTestOgFinn } from "./testogfinn";

// Temaene i forelesning 5. ID-en er adressen (…/f5/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F5: Tema[] = [
  { id: 1, label: "5.1", title: "Lokale variabler", C: TemaLokale },
  { id: 2, label: "5.2", title: "Globale variabler", C: TemaGlobale },
  { id: 3, label: "5.3", title: "Returner flere verdier", C: TemaFlereVerdier },
  { id: 4, label: "5.4", title: "Standardverdier og navngitte argumenter", C: TemaStandardverdier },
  { id: 5, label: "5.5", title: "Når slutter funksjonen?", C: TemaNarSlutter },
  { id: 6, label: "5.6", title: "Funksjoner som bruker hverandre", C: TemaSamarbeid },
  { id: 7, label: "5.7", title: "Del problemet i funksjoner", C: TemaDelOpp },
  { id: 8, label: "5.8", title: "Test funksjonen og finn feilen", C: TemaTestOgFinn },
  { id: 9, label: "5.9", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 10, label: "", title: "Oppsummering", C: OppsummeringF5 },
];
