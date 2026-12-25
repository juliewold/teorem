// Innholdet i forelesning 11: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaAlgoritme } from "./algoritme";
import { TemaSok } from "./sok";
import { TemaSorter } from "./sorter";
import { TemaVenter } from "./venter";
import { TemaSvar } from "./svar";
import { TemaSkrivSelv } from "./skrivselv";
import { TemaGalt } from "./galt";
import { TemaTrer } from "./trer";
import { TemaLokke } from "./lokke";
import { TemaVerdi } from "./verdi";
import { TemaParameter } from "./parameter";
import { TemaUndersok } from "./undersok";
import { TemaLambda } from "./lambda";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF11 } from "./oppsummering";
import { OversiktF11 } from "./oversikt";
import { LAERINGSMAL_F11 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaAlgoritme,
    2: TemaSok,
    3: TemaSorter,
    4: TemaVenter,
    5: TemaSvar,
    6: TemaSkrivSelv,
    7: TemaGalt,
    8: TemaTrer,
    9: TemaLokke,
    10: TemaVerdi,
    11: TemaParameter,
    12: TemaUndersok,
    13: TemaLambda,
    14: TemaEksamen,
    15: OppsummeringF11,
  },
  Overview: OversiktF11,
  goals: LAERINGSMAL_F11.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
