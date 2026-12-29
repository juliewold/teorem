// Innholdet i forelesning 10: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaOppslag } from "./oppslag";
import { TemaEndre } from "./endre";
import { TemaMangler } from "./mangler";
import { TemaGjennom } from "./gjennom";
import { TemaNostet } from "./nostet";
import { TemaGrupper } from "./grupper";
import { TemaMengder } from "./mengder";
import { TemaOperasjoner } from "./operasjoner";
import { TemaVelg } from "./velg";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF10 } from "./oppsummering";
import { OversiktF10 } from "./oversikt";
import { LAERINGSMAL_F10 } from "./laeringsmal";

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
    9: TemaVelg,
    10: TemaEksamen,
    11: OppsummeringF10,
  },
  Overview: OversiktF10,
  goals: LAERINGSMAL_F10.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
