import type { Tema } from "../innhold";
import { TemaBeste } from "./beste";
import { TemaDatasett } from "./datasett";
import { TemaDel } from "./del";
import { TemaEksamen } from "./eksamen";
import { TemaEndre } from "./endre";
import { TemaFast } from "./fast";
import { TemaForHand } from "./forhand";
import { TemaGit } from "./git";
import { TemaGrenser } from "./grenser";
import { TemaKi } from "./ki";
import { TemaKontroll } from "./kontroll";
import { TemaLes } from "./les";
import { TemaMonster } from "./monster";
import { TemaObjekter } from "./objekter";
import { OppsummeringF12 } from "./oppsummering";
import { TemaProgram } from "./program";
import { TemaRegn } from "./regn";
import { TemaSteg } from "./steg";

// Temaene i forelesning 12. ID-en er adressen (…/f12/1) og brukes i fremdriften, så den endres ikke.
// Nummer 6 er flyttet til forelesning 9 og brukes ikke igjen. De tre siste er pensum utenom oppgavesettet.
export const TEMAER_F12: Tema[] = [
  { id: 1, label: "12.1", title: "Les oppgaveteksten", C: TemaLes },
  { id: 2, label: "12.2", title: "Løs et eksempel for hånd", C: TemaForHand },
  { id: 3, label: "12.3", title: "Skriv funksjonen i små steg", C: TemaSteg },
  { id: 4, label: "12.4", title: "Kjenn igjen mønsteret", C: TemaMonster },
  { id: 5, label: "12.5", title: "Del opp et større problem", C: TemaDel },
  { id: 7, label: "12.6", title: "Grensetilfeller", C: TemaGrenser },
  { id: 8, label: "12.7", title: "Kontroller uten å kjøre koden", C: TemaKontroll },
  { id: 9, label: "12.8", title: "Ett datasett, mange funksjoner", C: TemaDatasett },
  { id: 10, label: "12.9", title: "Slå opp, regn og tell", C: TemaRegn },
  { id: 11, label: "12.10", title: "Endre dataene riktig", C: TemaEndre },
  { id: 12, label: "12.11", title: "Samle og finn den beste", C: TemaBeste },
  { id: 13, label: "12.12", title: "Fra fil til helt program", C: TemaProgram },
  { id: 14, label: "12.13", title: "Når du står fast", C: TemaFast },
  { id: 15, label: "12.14", title: "Et oppgavesett på eksamensnivå", C: TemaEksamen },
  { id: 17, label: "12.15", title: "Ta vare på koden med Git", C: TemaGit },
  { id: 18, label: "12.16", title: "Objekter og klasser", C: TemaObjekter },
  { id: 19, label: "12.17", title: "KI som hjelpemiddel", C: TemaKi },
  { id: 16, label: "", title: "Oppsummering", C: OppsummeringF12 },
];
