// Innholdet i forelesning 3: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaSammenligninger } from "./sammenligninger";
import { TemaIfElse } from "./ifelse";
import { TemaElif } from "./elif";
import { TemaLogikk } from "./logikk";
import { TemaNostet } from "./nostet";
import { TemaTegn } from "./tegn";
import { TemaTeksttester } from "./teksttester";
import { TemaKrav } from "./krav";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF3 } from "./oppsummering";
import { OversiktF3 } from "./oversikt";
import { LAERINGSMAL_F3 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaSammenligninger,
    2: TemaIfElse,
    3: TemaElif,
    4: TemaLogikk,
    5: TemaNostet,
    6: TemaTegn,
    7: TemaTeksttester,
    8: TemaKrav,
    9: TemaEksamen,
    10: OppsummeringF3,
  },
  Overview: OversiktF3,
  goals: LAERINGSMAL_F3.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
