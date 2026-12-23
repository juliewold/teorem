import type { Tema } from "../innhold";
import { TemaEksamen } from "./eksamen";
import { TemaEndre } from "./endre";
import { TemaGjennom } from "./gjennom";
import { TemaGrupper } from "./grupper";
import { TemaJson } from "./json";
import { TemaJsonfil } from "./jsonfil";
import { TemaMangler } from "./mangler";
import { TemaMengder } from "./mengder";
import { TemaNostet } from "./nostet";
import { TemaOperasjoner } from "./operasjoner";
import { OppsummeringF9 } from "./oppsummering";
import { TemaOppslag } from "./oppslag";
import { TemaVelg } from "./velg";

// Temaene i forelesning 9. ID-en er adressen (…/f9/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F9: Tema[] = [
  { id: 1, label: "9.1", title: "Fra nøkkel til verdi", C: TemaOppslag },
  { id: 2, label: "9.2", title: "Sett inn, endre og fjern", C: TemaEndre },
  { id: 3, label: "9.3", title: "Når nøkkelen kan mangle", C: TemaMangler },
  { id: 4, label: "9.4", title: "Gå gjennom en ordbok", C: TemaGjennom },
  { id: 5, label: "9.5", title: "Nøstede data", C: TemaNostet },
  { id: 6, label: "9.6", title: "Grupper og bygg ordbøker", C: TemaGrupper },
  { id: 7, label: "9.7", title: "Mengder", C: TemaMengder },
  { id: 8, label: "9.8", title: "Felles, ulikt og alt til sammen", C: TemaOperasjoner },
  { id: 9, label: "9.9", title: "JSON er tekst", C: TemaJson },
  { id: 10, label: "9.10", title: "JSON i filer", C: TemaJsonfil },
  { id: 11, label: "9.11", title: "Velg riktig samling", C: TemaVelg },
  { id: 12, label: "9.12", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 13, label: "", title: "Oppsummering", C: OppsummeringF9 },
];
