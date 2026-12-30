// Innholdet i forelesning 9: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaListerILister } from "./listerilister";
import { TemaRutenett } from "./rutenett";
import { TemaLokker } from "./lokker";
import { TemaSok } from "./sok";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF9 } from "./oppsummering";
import { OversiktF9 } from "./oversikt";
import { LAERINGSMAL_F9 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaListerILister,
    2: TemaRutenett,
    3: TemaLokker,
    4: TemaSok,
    5: TemaEksamen,
    6: OppsummeringF9,
  },
  Overview: OversiktF9,
  goals: LAERINGSMAL_F9.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
