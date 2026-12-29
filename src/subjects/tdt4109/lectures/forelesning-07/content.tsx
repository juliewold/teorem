// Innholdet i forelesning 7: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaTegn } from "./tegn";
import { TemaRekke } from "./rekke";
import { TemaTeksttester } from "./teksttester";
import { TemaSpesialtegn } from "./spesialtegn";
import { TemaMetoder } from "./metoder";
import { TemaLet } from "./let";
import { TemaSjekk } from "./sjekk";
import { TemaBygg } from "./bygg";
import { TemaSok } from "./sok";
import { TemaSplitt } from "./splitt";
import { TemaSett } from "./sett";
import { TemaTall } from "./tall";
import { TemaIndeksering } from "./indeksering";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF7 } from "./oppsummering";
import { OversiktF7 } from "./oversikt";
import { LAERINGSMAL_F7 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaTegn,
    2: TemaRekke,
    3: TemaTeksttester,
    4: TemaSpesialtegn,
    5: TemaMetoder,
    6: TemaLet,
    7: TemaSjekk,
    8: TemaBygg,
    9: TemaSok,
    10: TemaSplitt,
    11: TemaSett,
    12: TemaTall,
    13: TemaIndeksering,
    14: TemaEksamen,
    15: OppsummeringF7,
  },
  Overview: OversiktF7,
  goals: LAERINGSMAL_F7.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
