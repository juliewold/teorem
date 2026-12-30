// Innholdet i forelesning 1: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaKjoring } from "./kjoring";
import { TemaVariabler } from "./variabler";
import { TemaSporing } from "./sporing";
import { TemaDatamaskin } from "./datamaskin";
import { OppsummeringF1 } from "./oppsummering";
import { OversiktF1 } from "./oversikt";
import { LAERINGSMAL_F1 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaKjoring,
    2: TemaVariabler,
    3: TemaSporing,
    4: TemaDatamaskin,
    5: OppsummeringF1,
  },
  Overview: OversiktF1,
  goals: LAERINGSMAL_F1.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
