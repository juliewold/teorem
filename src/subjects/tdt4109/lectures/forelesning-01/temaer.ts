import type { Tema } from "../innhold";
import { TemaEksamen } from "./eksamen";
import { TemaKjoring } from "./kjoring";
import { TemaKonvertering } from "./konvertering";
import { TemaOperatorer } from "./operatorer";
import { OppsummeringF1 } from "./oppsummering";
import { TemaRekkefolge } from "./rekkefolge";
import { TemaTekst } from "./tekst";
import { TemaTyper } from "./typer";
import { TemaVariabler } from "./variabler";

// Temaene i forelesning 1. ID-en er adressen (…/f1/1) og brukes i fremdriften, så den endres ikke.
export const TEMAER_F1: Tema[] = [
  { id: 1, label: "1.1", title: "Slik kjører Python et program", C: TemaKjoring },
  { id: 2, label: "1.2", title: "Verdier og typer", C: TemaTyper },
  { id: 3, label: "1.3", title: "Regneoperatorene", C: TemaOperatorer },
  { id: 4, label: "1.4", title: "Rekkefølgen i et uttrykk", C: TemaRekkefolge },
  { id: 5, label: "1.5", title: "Variabler", C: TemaVariabler },
  { id: 6, label: "1.6", title: "Når typer møtes", C: TemaTekst },
  { id: 7, label: "1.7", title: "Fra én type til en annen", C: TemaKonvertering },
  { id: 8, label: "1.8", title: "Følg koden for hånd", C: TemaEksamen },
  { id: 9, label: "", title: "Oppsummering", C: OppsummeringF1 },
];
