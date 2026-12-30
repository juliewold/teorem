// Innholdet i forelesning 4: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F4 } from "./laeringsmal";
import { TemaTesting } from "./testing";
import { TemaParprogrammeringOgTdd } from "./parprogrammering-og-tdd";
import { OppsummeringF4 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaTesting,
    2: TemaParprogrammeringOgTdd,
    3: OppsummeringF4,
  },
  goals: LAERINGSMAL_F4.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
