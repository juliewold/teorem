// Innholdet i forelesning 4: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaIfElse } from "./ifelse";
import { TemaElif } from "./elif";
import { TemaNostet } from "./nostet";
import { TemaOppgaverValg } from "./valgoppgaver";
import { OppsummeringF4 } from "./oppsummering";
import { OversiktF4 } from "./oversikt";
import { LAERINGSMAL_F4 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaIfElse,
    2: TemaElif,
    3: TemaNostet,
    4: TemaOppgaverValg,
    5: OppsummeringF4,
  },
  Overview: OversiktF4,
  goals: LAERINGSMAL_F4.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
