// Innholdet i forelesning 8: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F8 } from "./laeringsmal";
import { TemaUnntak } from "./unntak";
import { TemaTryCatch } from "./try-catch";
import { TemaEgneUnntak } from "./egne-unntak";
import { TemaFinally } from "./finally";
import { OppsummeringF8 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaUnntak,
    2: TemaTryCatch,
    3: TemaEgneUnntak,
    4: TemaFinally,
    5: OppsummeringF8,
  },
  goals: LAERINGSMAL_F8.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
