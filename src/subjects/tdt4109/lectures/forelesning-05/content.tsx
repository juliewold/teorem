// Innholdet i forelesning 5: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaWhile } from "./while";
import { TemaFor } from "./for";
import { TemaRange } from "./range";
import { TemaSamleOpp } from "./samleopp";
import { TemaTilNoeSkjer } from "./tilnoeskjer";
import { TemaAvbryt } from "./avbryt";
import { TemaNostedeLokker } from "./nostet";
import { TemaKjenteLokker } from "./kjente";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF5 } from "./oppsummering";
import { OversiktF5 } from "./oversikt";
import { LAERINGSMAL_F5 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaWhile,
    2: TemaFor,
    3: TemaRange,
    4: TemaSamleOpp,
    5: TemaTilNoeSkjer,
    6: TemaAvbryt,
    7: TemaNostedeLokker,
    8: TemaKjenteLokker,
    9: TemaEksamen,
    10: OppsummeringF5,
  },
  Overview: OversiktF5,
  goals: LAERINGSMAL_F5.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
