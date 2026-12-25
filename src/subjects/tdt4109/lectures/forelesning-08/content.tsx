// Innholdet i forelesning 8: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaArray } from "./array";
import { TemaLag } from "./lag";
import { TemaRegn } from "./regn";
import { TemaFast } from "./fast";
import { TemaRutenett } from "./rutenett";
import { TemaRader } from "./rader";
import { TemaLokker } from "./lokker";
import { TemaSok } from "./sok";
import { TemaKopi } from "./kopi";
import { TemaForm } from "./form";
import { TemaFil } from "./fil";
import { TemaGrafer } from "./grafer";
import { TemaDiagram } from "./diagram";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF8 } from "./oppsummering";
import { OversiktF8 } from "./oversikt";
import { LAERINGSMAL_F8 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaArray,
    2: TemaLag,
    3: TemaRegn,
    4: TemaFast,
    5: TemaRutenett,
    6: TemaRader,
    7: TemaLokker,
    8: TemaSok,
    9: TemaKopi,
    10: TemaForm,
    11: TemaFil,
    12: TemaGrafer,
    13: TemaDiagram,
    14: TemaEksamen,
    15: OppsummeringF8,
  },
  Overview: OversiktF8,
  goals: LAERINGSMAL_F8.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
