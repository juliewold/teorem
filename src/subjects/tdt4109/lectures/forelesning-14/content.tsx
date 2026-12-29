// Innholdet i forelesning 14: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaTestOgFinn } from "./testogfinn";
import { TemaGrenser } from "./grenser";
import { TemaKontroll } from "./kontroll";
import { TemaObjekter } from "./objekter";
import { TemaGit } from "./git";
import { TemaKi } from "./ki";
import { OppsummeringF14 } from "./oppsummering";
import { OversiktF14 } from "./oversikt";
import { LAERINGSMAL_F14 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaTestOgFinn,
    2: TemaGrenser,
    3: TemaKontroll,
    4: TemaObjekter,
    5: TemaGit,
    6: TemaKi,
    7: OppsummeringF14,
  },
  Overview: OversiktF14,
  goals: LAERINGSMAL_F14.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
