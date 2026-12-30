// Innholdet i forelesning 2: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaTyper } from "./typer";
import { TemaOperatorer } from "./operatorer";
import { TemaRekkefolge } from "./rekkefolge";
import { TemaTekst } from "./tekst";
import { TemaKonvertering } from "./konvertering";
import { TemaLeseInn } from "./lesinn";
import { TemaSkriveUt } from "./skriveut";
import { TemaFStrenger } from "./fstrenger";
import { TemaFormatering } from "./formatering";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF2 } from "./oppsummering";
import { OversiktF2 } from "./oversikt";
import { LAERINGSMAL_F2 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaTyper,
    2: TemaOperatorer,
    3: TemaRekkefolge,
    4: TemaTekst,
    5: TemaKonvertering,
    6: TemaLeseInn,
    7: TemaSkriveUt,
    8: TemaFStrenger,
    9: TemaFormatering,
    10: TemaEksamen,
    11: OppsummeringF2,
  },
  Overview: OversiktF2,
  goals: LAERINGSMAL_F2.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
