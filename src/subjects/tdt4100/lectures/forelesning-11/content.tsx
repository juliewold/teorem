// Innholdet i forelesning 11: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F11 } from "./laeringsmal";
import { TemaKlassediagram } from "./klassediagram";
import { TemaObjektSekvens } from "./objekt-sekvens";
import { TemaDelegering } from "./delegering";
import { TemaDelegeringEllerArv } from "./delegering-arv";
import { OppsummeringF11 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaKlassediagram,
    2: TemaObjektSekvens,
    3: TemaDelegering,
    4: TemaDelegeringEllerArv,
    5: OppsummeringF11,
  },
  goals: LAERINGSMAL_F11.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
