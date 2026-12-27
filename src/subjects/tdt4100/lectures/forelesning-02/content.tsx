// Innholdet i forelesning 2: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F2 } from "./laeringsmal";
import { TemaBetingelser } from "./betingelser";
import { TemaLokker } from "./lokker";
import { TemaMetoder } from "./metoder";
import { TemaStatic } from "./static";
import { OppsummeringF2 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaBetingelser,
    2: TemaLokker,
    3: TemaMetoder,
    4: TemaStatic,
    5: OppsummeringF2,
  },
  goals: LAERINGSMAL_F2.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
