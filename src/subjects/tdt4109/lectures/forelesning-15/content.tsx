// Innholdet i forelesning 15: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaLes } from "./les";
import { TemaForHand } from "./forhand";
import { TemaSteg } from "./steg";
import { TemaMonster } from "./monster";
import { TemaDel } from "./del";
import { TemaDatasett } from "./datasett";
import { TemaRegn } from "./regn";
import { TemaEndre } from "./endre";
import { TemaBeste } from "./beste";
import { TemaProgram } from "./program";
import { TemaFast } from "./fast";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF15 } from "./oppsummering";
import { OversiktF15 } from "./oversikt";
import { LAERINGSMAL_F15 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaLes,
    2: TemaForHand,
    3: TemaSteg,
    4: TemaMonster,
    5: TemaDel,
    6: TemaDatasett,
    7: TemaRegn,
    8: TemaEndre,
    9: TemaBeste,
    10: TemaProgram,
    11: TemaFast,
    12: TemaEksamen,
    13: OppsummeringF15,
  },
  Overview: OversiktF15,
  goals: LAERINGSMAL_F15.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
