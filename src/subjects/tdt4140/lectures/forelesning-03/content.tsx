// Innholdet i forelesning 3: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F3 } from "./laeringsmal";
import { TemaScrumRoller } from "./scrum-roller";
import { TemaSprint } from "./sprint";
import { TemaKanban } from "./kanban";
import { OppsummeringF3 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaScrumRoller,
    2: TemaSprint,
    3: TemaKanban,
    4: OppsummeringF3,
  },
  goals: LAERINGSMAL_F3.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
