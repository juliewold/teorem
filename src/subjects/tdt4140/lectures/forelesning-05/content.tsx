// Innholdet i forelesning 5: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F5 } from "./laeringsmal";
import { TemaArkitektur } from "./arkitektur";
import { TemaTeknologistakk } from "./teknologistakk";
import { OppsummeringF5 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaArkitektur,
    2: TemaTeknologistakk,
    3: OppsummeringF5,
  },
  goals: LAERINGSMAL_F5.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
