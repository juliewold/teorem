// Innholdet i forelesning 1: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
// Oversikten er ikke egen, så standardoversikten vises med ingress, temaer og læringsmål.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F1 } from "./laeringsmal";
import { TemaProduktOgProsess } from "./produkt-og-prosess";
import { TemaSmidigePrinsipper } from "./smidige-prinsipper";
import { TemaTeamarbeid } from "./teamarbeid";
import { OppsummeringF1 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaProduktOgProsess,
    2: TemaSmidigePrinsipper,
    3: TemaTeamarbeid,
    4: OppsummeringF1,
  },
  goals: LAERINGSMAL_F1.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
