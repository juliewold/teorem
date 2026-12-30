// Innholdet i forelesning 2: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F2 } from "./laeringsmal";
import { TemaKravOgBehov } from "./krav-og-behov";
import { TemaBrukerhistorier } from "./brukerhistorier";
import { OppsummeringF2 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaKravOgBehov,
    2: TemaBrukerhistorier,
    3: OppsummeringF2,
  },
  goals: LAERINGSMAL_F2.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
