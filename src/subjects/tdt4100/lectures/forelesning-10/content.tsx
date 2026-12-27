// Innholdet i forelesning 10: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F10 } from "./laeringsmal";
import { TemaHvorforTeste } from "./hvorfor-teste";
import { TemaTesttilfeller } from "./testtilfeller";
import { TemaJUnit } from "./junit";
import { TemaFeilsoking } from "./feilsoking";
import { OppsummeringF10 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaHvorforTeste,
    2: TemaTesttilfeller,
    3: TemaJUnit,
    4: TemaFeilsoking,
    5: OppsummeringF10,
  },
  goals: LAERINGSMAL_F10.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
