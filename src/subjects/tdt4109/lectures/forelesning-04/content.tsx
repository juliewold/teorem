// Innholdet i forelesning 4: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaOppdater } from "./oppdater";
import { TemaWhile } from "./while";
import { TemaFor } from "./for";
import { TemaRange } from "./range";
import { TemaSamleOpp } from "./samleopp";
import { TemaTilNoeSkjer } from "./tilnoeskjer";
import { TemaAvbryt } from "./avbryt";
import { TemaNostedeLokker } from "./nostet";
import { TemaKjenteLokker } from "./kjente";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF4 } from "./oppsummering";
import { OversiktF4 } from "./oversikt";
import { LAERINGSMAL_F4 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaOppdater,
    2: TemaWhile,
    3: TemaFor,
    4: TemaRange,
    5: TemaSamleOpp,
    6: TemaTilNoeSkjer,
    7: TemaAvbryt,
    8: TemaNostedeLokker,
    9: TemaKjenteLokker,
    10: TemaEksamen,
    11: OppsummeringF4,
  },
  Overview: OversiktF4,
  goals: LAERINGSMAL_F4.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
