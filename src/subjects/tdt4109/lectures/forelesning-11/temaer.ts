import type { Tema } from "../innhold";
import { TemaAlgoritme } from "./algoritme";
import { TemaEksamen } from "./eksamen";
import { TemaGalt } from "./galt";
import { TemaLambda } from "./lambda";
import { TemaLokke } from "./lokke";
import { OppsummeringF11 } from "./oppsummering";
import { TemaParameter } from "./parameter";
import { TemaSkrivSelv } from "./skrivselv";
import { TemaSok } from "./sok";
import { TemaSorter } from "./sorter";
import { TemaSvar } from "./svar";
import { TemaTrer } from "./trer";
import { TemaUndersok } from "./undersok";
import { TemaVenter } from "./venter";
import { TemaVerdi } from "./verdi";

// Temaene i forelesning 11. ID-en er adressen (…/f11/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F11: Tema[] = [
  { id: 1, label: "11.1", title: "Hva er en algoritme?", C: TemaAlgoritme },
  { id: 2, label: "11.2", title: "Søk: se på alle eller halver", C: TemaSok },
  { id: 3, label: "11.3", title: "Sorter ved å bytte plass", C: TemaSorter },
  { id: 4, label: "11.4", title: "En funksjon som kaller seg selv", C: TemaVenter },
  { id: 5, label: "11.5", title: "Rekursjon som gir et svar", C: TemaSvar },
  { id: 6, label: "11.6", title: "Skriv en rekursiv funksjon", C: TemaSkrivSelv },
  { id: 7, label: "11.7", title: "Når rekursjonen går galt", C: TemaGalt },
  { id: 8, label: "11.8", title: "Kall som deler seg", C: TemaTrer },
  { id: 9, label: "11.9", title: "Rekursjon eller løkke?", C: TemaLokke },
  { id: 10, label: "11.10", title: "En funksjon er en verdi", C: TemaVerdi },
  { id: 11, label: "11.11", title: "Funksjon som parameter", C: TemaParameter },
  { id: 12, label: "11.12", title: "Undersøk en funksjon punkt for punkt", C: TemaUndersok },
  { id: 13, label: "11.13", title: "lambda og key", C: TemaLambda },
  { id: 14, label: "11.14", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 15, label: "", title: "Oppsummering", C: OppsummeringF11 },
];
