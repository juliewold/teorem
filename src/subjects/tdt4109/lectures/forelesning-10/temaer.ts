import type { Tema } from "../innhold";
import { TemaApi } from "./api";
import { TemaApiTilFil } from "./apitilfil";
import { TemaData } from "./data";
import { TemaEksamen } from "./eksamen";
import { TemaFeiltyper } from "./feiltyper";
import { TemaLesFil } from "./lesfil";
import { TemaLinjer } from "./linjer";
import { TemaLokker } from "./lokker";
import { TemaNettfeil } from "./nettfeil";
import { OppsummeringF10 } from "./oppsummering";
import { TemaRaise } from "./raise";
import { TemaRequests } from "./requests";
import { TemaRobust } from "./robust";
import { TemaSkriv } from "./skriv";
import { TemaUnntak } from "./unntak";

// Temaene i forelesning 10. ID-en er adressen (…/f10/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F10: Tema[] = [
  { id: 1, label: "10.1", title: "Les en fil", C: TemaLesFil },
  { id: 2, label: "10.2", title: "Linje for linje", C: TemaLinjer },
  { id: 3, label: "10.3", title: "Fra linjer til data", C: TemaData },
  { id: 4, label: "10.4", title: "Skriv til en fil", C: TemaSkriv },
  { id: 5, label: "10.5", title: "Når noe går galt: try og except", C: TemaUnntak },
  { id: 6, label: "10.6", title: "Fang riktig feil", C: TemaFeiltyper },
  { id: 7, label: "10.7", title: "Unntak i løkker", C: TemaLokker },
  { id: 8, label: "10.8", title: "Si fra selv med raise", C: TemaRaise },
  { id: 9, label: "10.9", title: "Filer med feil i", C: TemaRobust },
  { id: 10, label: "10.10", title: "Hent data fra nettet med requests", C: TemaRequests },
  { id: 11, label: "10.11", title: "Spør et API", C: TemaApi },
  { id: 12, label: "10.12", title: "Når svaret ikke er som ventet", C: TemaNettfeil },
  { id: 13, label: "10.13", title: "Fra nettet til en fil", C: TemaApiTilFil },
  { id: 14, label: "10.14", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 15, label: "", title: "Oppsummering", C: OppsummeringF10 },
];
