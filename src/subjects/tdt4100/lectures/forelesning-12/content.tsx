// Innholdet i forelesning 12: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F12 } from "./laeringsmal";
import { TemaHvorforVarsle } from "./hvorfor-varsle";
import { TemaLytter } from "./lytter";
import { TemaFlereLyttere } from "./flere-lyttere";
import { TemaFallgruver } from "./fallgruver";
import { OppsummeringF12 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaHvorforVarsle,
    2: TemaLytter,
    3: TemaFlereLyttere,
    4: TemaFallgruver,
    5: OppsummeringF12,
  },
  goals: LAERINGSMAL_F12.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
