// Innholdet i forelesning 3: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F3 } from "./laeringsmal";
import { TemaKlasse } from "./klasse";
import { TemaKonstruktor } from "./konstruktor";
import { TemaTilstand } from "./tilstand";
import { TemaReferanser } from "./referanser";
import { OppsummeringF3 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaKlasse,
    2: TemaKonstruktor,
    3: TemaTilstand,
    4: TemaReferanser,
    5: OppsummeringF3,
  },
  goals: LAERINGSMAL_F3.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
