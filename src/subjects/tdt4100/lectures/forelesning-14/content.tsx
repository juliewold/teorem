// Innholdet i forelesning 14: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F14 } from "./laeringsmal";
import { TemaProgram } from "./program";
import { TemaScene } from "./scene";
import { TemaHendelser } from "./hendelser";
import { TemaModellVisning } from "./modell-visning";
import { OppsummeringF14 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaProgram,
    2: TemaScene,
    3: TemaHendelser,
    4: TemaModellVisning,
    5: OppsummeringF14,
  },
  goals: LAERINGSMAL_F14.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
