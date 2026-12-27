// Innholdet i forelesning 13: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F13 } from "./laeringsmal";
import { TemaFunksjonelt } from "./funksjonelt";
import { TemaLambda } from "./lambda";
import { TemaStrategy } from "./strategi";
import { TemaStrategiValg } from "./strategi-valg";
import { OppsummeringF13 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaFunksjonelt,
    2: TemaLambda,
    3: TemaStrategy,
    4: TemaStrategiValg,
    5: OppsummeringF13,
  },
  goals: LAERINGSMAL_F13.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
