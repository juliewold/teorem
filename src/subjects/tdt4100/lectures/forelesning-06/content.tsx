// Innholdet i forelesning 6: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F6 } from "./laeringsmal";
import { TemaArv } from "./arv";
import { TemaPolymorfi } from "./polymorfi";
import { TemaDynamisk } from "./dynamisk";
import { TemaAbstrakt } from "./abstrakt";
import { OppsummeringF6 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaArv,
    2: TemaPolymorfi,
    3: TemaDynamisk,
    4: TemaAbstrakt,
    5: OppsummeringF6,
  },
  goals: LAERINGSMAL_F6.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
