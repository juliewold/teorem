// Innholdet i forelesning 5: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F5 } from "./laeringsmal";
import { TemaObjektInni } from "./objekter-inni";
import { TemaArrayList } from "./arraylist";
import { TemaReferanserISamlinger } from "./referanser-samlinger";
import { TemaLikhet } from "./likhet";
import { OppsummeringF5 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaObjektInni,
    2: TemaArrayList,
    3: TemaReferanserISamlinger,
    4: TemaLikhet,
    5: OppsummeringF5,
  },
  goals: LAERINGSMAL_F5.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
