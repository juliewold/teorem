// Innholdet i forelesning 4: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F4 } from "./laeringsmal";
import { TemaInnkapsling } from "./innkapsling";
import { TemaGettere } from "./gettere";
import { TemaValidering } from "./validering";
import { TemaAccount } from "./account";
import { OppsummeringF4 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaInnkapsling,
    2: TemaGettere,
    3: TemaValidering,
    4: TemaAccount,
    5: OppsummeringF4,
  },
  goals: LAERINGSMAL_F4.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
