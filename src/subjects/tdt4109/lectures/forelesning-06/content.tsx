// Innholdet i forelesning 6: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaFerdige } from "./ferdige";
import { TemaEgne } from "./egne";
import { TemaReturnPrint } from "./returprint";
import { TemaKallrekkefolge } from "./kallrekkefolge";
import { TemaLokale } from "./lokale";
import { TemaGlobale } from "./globale";
import { TemaFlereVerdier } from "./flereverdier";
import { TemaStandardverdier } from "./standardverdier";
import { TemaNarSlutter } from "./narslutter";
import { TemaSamarbeid } from "./samarbeid";
import { TemaValgIFunksjon } from "./valgifunksjon";
import { TemaKrav } from "./krav";
import { TemaHeaviside } from "./heaviside";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF6 } from "./oppsummering";
import { OversiktF6 } from "./oversikt";
import { LAERINGSMAL_F6 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaFerdige,
    2: TemaEgne,
    3: TemaReturnPrint,
    4: TemaKallrekkefolge,
    5: TemaLokale,
    6: TemaGlobale,
    7: TemaFlereVerdier,
    8: TemaStandardverdier,
    9: TemaNarSlutter,
    10: TemaSamarbeid,
    11: TemaValgIFunksjon,
    12: TemaKrav,
    13: TemaHeaviside,
    14: TemaEksamen,
    15: OppsummeringF6,
  },
  Overview: OversiktF6,
  goals: LAERINGSMAL_F6.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
