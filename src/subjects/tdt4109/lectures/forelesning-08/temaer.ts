import type { Tema } from "../innhold";
import { TemaArray } from "./array";
import { TemaDiagram } from "./diagram";
import { TemaEksamen } from "./eksamen";
import { TemaFast } from "./fast";
import { TemaFil } from "./fil";
import { TemaForm } from "./form";
import { TemaGrafer } from "./grafer";
import { TemaKopi } from "./kopi";
import { TemaLag } from "./lag";
import { TemaLokker } from "./lokker";
import { OppsummeringF8 } from "./oppsummering";
import { TemaRader } from "./rader";
import { TemaRegn } from "./regn";
import { TemaRutenett } from "./rutenett";
import { TemaSok } from "./sok";

// Temaene i forelesning 8. ID-en er adressen (…/f8/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F8: Tema[] = [
  { id: 1, label: "8.1", title: "Array eller liste?", C: TemaArray },
  { id: 2, label: "8.2", title: "Lag arrays", C: TemaLag },
  { id: 3, label: "8.3", title: "Regn på mange tall samtidig", C: TemaRegn },
  { id: 4, label: "8.4", title: "Fast lengde og fast type", C: TemaFast },
  { id: 5, label: "8.5", title: "Rader og kolonner", C: TemaRutenett },
  { id: 6, label: "8.6", title: "Hent rader, kolonner og blokker", C: TemaRader },
  { id: 7, label: "8.7", title: "To løkker over et rutenett", C: TemaLokker },
  { id: 8, label: "8.8", title: "Søk i et rutenett", C: TemaSok },
  { id: 9, label: "8.9", title: "Utdrag og kopier", C: TemaKopi },
  { id: 10, label: "8.10", title: "Endre formen", C: TemaForm },
  { id: 11, label: "8.11", title: "Tall fra en fil", C: TemaFil },
  { id: 12, label: "8.12", title: "Tegn grafer", C: TemaGrafer },
  { id: 13, label: "8.13", title: "Søyler, kaker og histogram", C: TemaDiagram },
  { id: 14, label: "8.14", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 15, label: "", title: "Oppsummering", C: OppsummeringF8 },
];
