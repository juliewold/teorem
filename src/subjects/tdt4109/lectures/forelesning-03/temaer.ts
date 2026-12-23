import type { Tema } from "../innhold";
import { TemaEksamen } from "./eksamen";
import { TemaElif } from "./elif";
import { TemaIfElse } from "./ifelse";
import { TemaKrav } from "./krav";
import { TemaLogikk } from "./logikk";
import { TemaNostet } from "./nostet";
import { OppsummeringF3 } from "./oppsummering";
import { TemaSammenligninger } from "./sammenligninger";
import { TemaTegn } from "./tegn";
import { TemaTeksttester } from "./teksttester";

// Temaene i forelesning 3. ID-en er adressen (…/f3/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F3: Tema[] = [
  { id: 1, label: "3.1", title: "Still spørsmål med sammenligninger", C: TemaSammenligninger },
  { id: 2, label: "3.2", title: "Velg med if og else", C: TemaIfElse },
  { id: 3, label: "3.3", title: "Flere muligheter med elif", C: TemaElif },
  { id: 4, label: "3.4", title: "and, or og not", C: TemaLogikk },
  { id: 5, label: "3.5", title: "Valg i valg og i funksjoner", C: TemaNostet },
  { id: 6, label: "3.6", title: "Hent ett tegn fra en tekst", C: TemaTegn },
  { id: 7, label: "3.7", title: "Sammenlign tekst", C: TemaTeksttester },
  { id: 8, label: "3.8", title: "Fra krav til kode", C: TemaKrav },
  { id: 9, label: "3.9", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 10, label: "", title: "Oppsummering", C: OppsummeringF3 },
];
