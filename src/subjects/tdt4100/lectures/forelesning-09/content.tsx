// Innholdet i forelesning 9: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F9 } from "./laeringsmal";
import { TemaScanner } from "./scanner";
import { TemaSplit } from "./split";
import { TemaSkrive } from "./skrive";
import { TemaFeilFiler } from "./feil-filer";
import { OppsummeringF9 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaScanner,
    2: TemaSplit,
    3: TemaSkrive,
    4: TemaFeilFiler,
    5: OppsummeringF9,
  },
  goals: LAERINGSMAL_F9.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
