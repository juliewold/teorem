// Innholdet i forelesning 9: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaOppslag } from "./oppslag";
import { TemaEndre } from "./endre";
import { TemaMangler } from "./mangler";
import { TemaGjennom } from "./gjennom";
import { TemaNostet } from "./nostet";
import { TemaGrupper } from "./grupper";
import { TemaMengder } from "./mengder";
import { TemaOperasjoner } from "./operasjoner";
import { TemaJson } from "./json";
import { TemaJsonfil } from "./jsonfil";
import { TemaVelg } from "./velg";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF9 } from "./oppsummering";
import { OversiktF9 } from "./oversikt";
import { LAERINGSMAL_F9 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaOppslag,
    2: TemaEndre,
    3: TemaMangler,
    4: TemaGjennom,
    5: TemaNostet,
    6: TemaGrupper,
    7: TemaMengder,
    8: TemaOperasjoner,
    9: TemaJson,
    10: TemaJsonfil,
    11: TemaVelg,
    12: TemaEksamen,
    13: OppsummeringF9,
  },
  Overview: OversiktF9,
  goals: LAERINGSMAL_F9.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
