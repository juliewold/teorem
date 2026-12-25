// Innholdet i forelesning 5: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaLokale } from "./lokale";
import { TemaGlobale } from "./globale";
import { TemaFlereVerdier } from "./flereverdier";
import { TemaStandardverdier } from "./standardverdier";
import { TemaNarSlutter } from "./narslutter";
import { TemaSamarbeid } from "./samarbeid";
import { TemaDelOpp } from "./delopp";
import { TemaTestOgFinn } from "./testogfinn";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF5 } from "./oppsummering";
import { OversiktF5 } from "./oversikt";
import { LAERINGSMAL_F5 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaLokale,
    2: TemaGlobale,
    3: TemaFlereVerdier,
    4: TemaStandardverdier,
    5: TemaNarSlutter,
    6: TemaSamarbeid,
    7: TemaDelOpp,
    8: TemaTestOgFinn,
    9: TemaEksamen,
    10: OppsummeringF5,
  },
  Overview: OversiktF5,
  goals: LAERINGSMAL_F5.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
