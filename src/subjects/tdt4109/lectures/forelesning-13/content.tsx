// Innholdet i forelesning 13: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaArray } from "./array";
import { TemaLag } from "./lag";
import { TemaRegn } from "./regn";
import { TemaFast } from "./fast";
import { TemaForm } from "./form";
import { TemaFil } from "./fil";
import { TemaTilfeldig } from "./tilfeldig";
import { TemaGrafer } from "./grafer";
import { TemaDiagram } from "./diagram";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF13 } from "./oppsummering";
import { OversiktF13 } from "./oversikt";
import { LAERINGSMAL_F13 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaArray,
    2: TemaLag,
    3: TemaRegn,
    4: TemaFast,
    5: TemaForm,
    6: TemaFil,
    7: TemaTilfeldig,
    8: TemaGrafer,
    9: TemaDiagram,
    10: TemaEksamen,
    11: OppsummeringF13,
  },
  Overview: OversiktF13,
  goals: LAERINGSMAL_F13.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
