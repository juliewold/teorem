import type { Tema } from "../innhold";
import { TemaEgne } from "./egne";
import { TemaEksamen } from "./eksamen";
import { TemaFerdige } from "./ferdige";
import { TemaFormatering } from "./formatering";
import { TemaFStrenger } from "./fstrenger";
import { TemaKallrekkefolge } from "./kallrekkefolge";
import { TemaLeseInn } from "./lesinn";
import { OppsummeringF2 } from "./oppsummering";
import { TemaReturnPrint } from "./returnprint";
import { TemaSkriveUt } from "./skriveut";

// Temaene i forelesning 2. ID-en er adressen (…/f2/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F2: Tema[] = [
  { id: 1, label: "2.1", title: "Skriv ut med print", C: TemaSkriveUt },
  { id: 2, label: "2.2", title: "Les inn med input", C: TemaLeseInn },
  { id: 3, label: "2.3", title: "Sett verdier inn i tekst", C: TemaFStrenger },
  { id: 4, label: "2.4", title: "Bestem hvordan tall vises", C: TemaFormatering },
  { id: 5, label: "2.5", title: "Bruk ferdige funksjoner", C: TemaFerdige },
  { id: 6, label: "2.6", title: "Lag dine egne funksjoner", C: TemaEgne },
  { id: 7, label: "2.7", title: "return og print", C: TemaReturnPrint },
  { id: 8, label: "2.8", title: "Følg kallene", C: TemaKallrekkefolge },
  { id: 9, label: "2.9", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 10, label: "", title: "Oppsummering", C: OppsummeringF2 },
];
