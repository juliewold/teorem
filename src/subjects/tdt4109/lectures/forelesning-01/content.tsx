// Innholdet i forelesning 1: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaEksamen } from "./eksamen";
import { TemaKjoring } from "./kjoring";
import { TemaKonvertering } from "./konvertering";
import { TemaOperatorer } from "./operatorer";
import { OppsummeringF1 } from "./oppsummering";
import { TemaRekkefolge } from "./rekkefolge";
import { TemaTekst } from "./tekst";
import { TemaTyper } from "./typer";
import { TemaVariabler } from "./variabler";
import { OversiktF1 } from "./oversikt";
import { LAERINGSMAL_F1 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaKjoring,
    2: TemaTyper,
    3: TemaOperatorer,
    4: TemaRekkefolge,
    5: TemaVariabler,
    6: TemaTekst,
    7: TemaKonvertering,
    8: TemaEksamen,
    9: OppsummeringF1,
  },
  Overview: OversiktF1,
  goals: LAERINGSMAL_F1.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
