// Innholdet i forelesning 12: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaLes } from "./les";
import { TemaForHand } from "./forhand";
import { TemaSteg } from "./steg";
import { TemaMonster } from "./monster";
import { TemaDel } from "./del";
import { TemaGrenser } from "./grenser";
import { TemaKontroll } from "./kontroll";
import { TemaDatasett } from "./datasett";
import { TemaRegn } from "./regn";
import { TemaEndre } from "./endre";
import { TemaBeste } from "./beste";
import { TemaProgram } from "./program";
import { TemaFast } from "./fast";
import { TemaEksamen } from "./eksamen";
import { TemaGit } from "./git";
import { TemaObjekter } from "./objekter";
import { TemaKi } from "./ki";
import { OppsummeringF12 } from "./oppsummering";
import { OversiktF12 } from "./oversikt";
import { LAERINGSMAL_F12 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaLes,
    2: TemaForHand,
    3: TemaSteg,
    4: TemaMonster,
    5: TemaDel,
    7: TemaGrenser,
    8: TemaKontroll,
    9: TemaDatasett,
    10: TemaRegn,
    11: TemaEndre,
    12: TemaBeste,
    13: TemaProgram,
    14: TemaFast,
    15: TemaEksamen,
    17: TemaGit,
    18: TemaObjekter,
    19: TemaKi,
    16: OppsummeringF12,
  },
  Overview: OversiktF12,
  goals: LAERINGSMAL_F12.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
