import type { Tema } from "../innhold";
import { TemaBygg } from "./bygg";
import { TemaEksamen } from "./eksamen";
import { TemaLet } from "./let";
import { TemaMetoder } from "./metoder";
import { OppsummeringF7 } from "./oppsummering";
import { TemaRekke } from "./rekke";
import { TemaSett } from "./sett";
import { TemaSjekk } from "./sjekk";
import { TemaSok } from "./sok";
import { TemaSpesialtegn } from "./spesialtegn";
import { TemaSplitt } from "./splitt";
import { TemaTall } from "./tall";

// Temaene i forelesning 7. ID-en er adressen (…/f7/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F7: Tema[] = [
  { id: 1, label: "7.1", title: "Hent tegn og utdrag", C: TemaRekke },
  { id: 2, label: "7.2", title: "Linjeskift, spesialtegn og mønstre", C: TemaSpesialtegn },
  { id: 3, label: "7.3", title: "Metodene gir en ny tekst", C: TemaMetoder },
  { id: 4, label: "7.4", title: "Let i en tekst, og klipp", C: TemaLet },
  { id: 5, label: "7.5", title: "Sjekk hva teksten inneholder", C: TemaSjekk },
  { id: 6, label: "7.6", title: "Bygg en ny tekst tegn for tegn", C: TemaBygg },
  { id: 7, label: "7.7", title: "Søk og sammenlign med egne løkker", C: TemaSok },
  { id: 8, label: "7.8", title: "Del en tekst med split", C: TemaSplitt },
  { id: 9, label: "7.9", title: "Sett sammen med join", C: TemaSett },
  { id: 10, label: "7.10", title: "Fra tekst til tall", C: TemaTall },
  { id: 11, label: "7.11", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 12, label: "", title: "Oppsummering", C: OppsummeringF7 },
];
