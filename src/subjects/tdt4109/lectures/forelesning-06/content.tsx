// Innholdet i forelesning 6: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaLagLister } from "./laglister";
import { TemaEndre } from "./endre";
import { TemaMetoder } from "./metoder";
import { TemaGjennomga } from "./gjennomga";
import { TemaSlicing } from "./slicing";
import { TemaSammeListe } from "./sammeliste";
import { TemaArgumenter } from "./argumenter";
import { TemaFjern } from "./fjern";
import { TemaTupler } from "./tupler";
import { TemaListerILister } from "./listerilister";
import { TemaTilfeldig } from "./tilfeldig";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF6 } from "./oppsummering";
import { OversiktF6 } from "./oversikt";
import { LAERINGSMAL_F6 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaLagLister,
    2: TemaEndre,
    3: TemaMetoder,
    4: TemaGjennomga,
    5: TemaSlicing,
    6: TemaSammeListe,
    7: TemaArgumenter,
    8: TemaFjern,
    9: TemaTupler,
    10: TemaListerILister,
    13: TemaTilfeldig,
    11: TemaEksamen,
    12: OppsummeringF6,
  },
  Overview: OversiktF6,
  goals: LAERINGSMAL_F6.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
