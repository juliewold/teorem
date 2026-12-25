// Innholdet i forelesning 7: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaRekke } from "./rekke";
import { TemaSpesialtegn } from "./spesialtegn";
import { TemaMetoder } from "./metoder";
import { TemaLet } from "./let";
import { TemaSjekk } from "./sjekk";
import { TemaBygg } from "./bygg";
import { TemaSok } from "./sok";
import { TemaSplitt } from "./splitt";
import { TemaSett } from "./sett";
import { TemaTall } from "./tall";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF7 } from "./oppsummering";
import { OversiktF7 } from "./oversikt";
import { LAERINGSMAL_F7 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaRekke,
    2: TemaSpesialtegn,
    3: TemaMetoder,
    4: TemaLet,
    5: TemaSjekk,
    6: TemaBygg,
    7: TemaSok,
    8: TemaSplitt,
    9: TemaSett,
    10: TemaTall,
    11: TemaEksamen,
    12: OppsummeringF7,
  },
  Overview: OversiktF7,
  goals: LAERINGSMAL_F7.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
