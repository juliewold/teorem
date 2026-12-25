// Innholdet i forelesning 2: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaSkriveUt } from "./skriveut";
import { TemaLeseInn } from "./lesinn";
import { TemaFStrenger } from "./fstrenger";
import { TemaFormatering } from "./formatering";
import { TemaFerdige } from "./ferdige";
import { TemaEgne } from "./egne";
import { TemaReturnPrint } from "./returnprint";
import { TemaKallrekkefolge } from "./kallrekkefolge";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF2 } from "./oppsummering";
import { OversiktF2 } from "./oversikt";
import { LAERINGSMAL_F2 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaSkriveUt,
    2: TemaLeseInn,
    3: TemaFStrenger,
    4: TemaFormatering,
    5: TemaFerdige,
    6: TemaEgne,
    7: TemaReturnPrint,
    8: TemaKallrekkefolge,
    9: TemaEksamen,
    10: OppsummeringF2,
  },
  Overview: OversiktF2,
  goals: LAERINGSMAL_F2.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
