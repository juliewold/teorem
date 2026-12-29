// Innholdet i forelesning 3: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F3 } from "./laeringsmal";
import { OversiktF3 } from "./oversikt";
import { TemaSammenlign, TemaOgEller, TemaNot, TemaVerdier, TemaEksamensformat, TemaOppsummering } from "./temaer";

export const content: LectureContent = {
  topics: {
    1: TemaSammenlign,
    2: TemaOgEller,
    3: TemaNot,
    4: TemaVerdier,
    5: TemaEksamensformat,
    6: TemaOppsummering,
  },
  Overview: OversiktF3,
  goals: LAERINGSMAL_F3.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
