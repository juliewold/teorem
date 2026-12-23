import type { Tema } from "../innhold";
import { TemaArgumenter } from "./argumenter";
import { TemaEksamen } from "./eksamen";
import { TemaEndre } from "./endre";
import { TemaFjern } from "./fjern";
import { TemaGjennomga } from "./gjennomga";
import { TemaLagLister } from "./laglister";
import { TemaListerILister } from "./listerilister";
import { TemaMetoder } from "./metoder";
import { OppsummeringF6 } from "./oppsummering";
import { TemaSammeListe } from "./sammeliste";
import { TemaSlicing } from "./slicing";
import { TemaTilfeldig } from "./tilfeldig";
import { TemaTupler } from "./tupler";

// Temaene i forelesning 6. ID-en er adressen (…/f6/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F6: Tema[] = [
  { id: 1, label: "6.1", title: "Lag lister og hent verdier", C: TemaLagLister },
  { id: 2, label: "6.2", title: "Endre en liste", C: TemaEndre },
  { id: 3, label: "6.3", title: "Metodene, og hva de gir tilbake", C: TemaMetoder },
  { id: 4, label: "6.4", title: "Gå gjennom en liste", C: TemaGjennomga },
  { id: 5, label: "6.5", title: "Hent et utdrag med slicing", C: TemaSlicing },
  { id: 6, label: "6.6", title: "To navn på samme liste", C: TemaSammeListe },
  { id: 7, label: "6.7", title: "Lister som argumenter", C: TemaArgumenter },
  { id: 8, label: "6.8", title: "Fjern verdier uten å hoppe over noen", C: TemaFjern },
  { id: 9, label: "6.9", title: "Tupler", C: TemaTupler },
  { id: 10, label: "6.10", title: "Lister i lister", C: TemaListerILister },
  { id: 13, label: "6.11", title: "Trekk tilfeldig fra en liste", C: TemaTilfeldig },
  { id: 11, label: "6.12", title: "Oppgaver på eksamensnivå", C: TemaEksamen },
  { id: 12, label: "", title: "Oppsummering", C: OppsummeringF6 },
];
