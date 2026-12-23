import type { Tema } from "../innhold";
import { TemaAvbryt } from "./avbryt";
import { TemaEksamen } from "./eksamen";
import { TemaFor } from "./for";
import { TemaKjenteLokker } from "./kjente";
import { TemaNostedeLokker } from "./nostet";
import { TemaOppdater } from "./oppdater";
import { OppsummeringF4 } from "./oppsummering";
import { TemaRange } from "./range";
import { TemaSamleOpp } from "./samleopp";
import { TemaTilNoeSkjer } from "./tilnoeskjer";
import { TemaWhile } from "./while";

// Temaene i forelesning 4. ID-en er adressen (…/f4/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F4: Tema[] = [
  { id: 1, label: "4.1", title: "Oppdater en variabel", C: TemaOppdater },
  { id: 2, label: "4.2", title: "Gjenta med while", C: TemaWhile },
  { id: 3, label: "4.3", title: "Gå gjennom verdier med for", C: TemaFor },
  { id: 4, label: "4.4", title: "Rekker av tall med range", C: TemaRange },
  { id: 5, label: "4.5", title: "Samle opp et svar", C: TemaSamleOpp },
  { id: 6, label: "4.6", title: "Fortsett til noe skjer", C: TemaTilNoeSkjer },
  { id: 7, label: "4.7", title: "Avbryt en løkke", C: TemaAvbryt },
  { id: 8, label: "4.8", title: "Løkker i løkker", C: TemaNostedeLokker },
  { id: 9, label: "4.9", title: "Løkker du bør kjenne igjen", C: TemaKjenteLokker },
  { id: 10, label: "4.10", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 11, label: "", title: "Oppsummering", C: OppsummeringF4 },
];
