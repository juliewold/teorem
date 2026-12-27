// Innholdet i forelesning 1: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
// Oversikten er ikke egen, så standardoversikten vises med ingress, temaer og læringsmål.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F1 } from "./laeringsmal";
import { TemaKjoring } from "./kjoring";
import { TemaTyper } from "./typer";
import { TemaVariabler } from "./variabler";
import { TemaOperatorer } from "./operatorer";
import { TemaKonvertering } from "./konvertering";
import { TemaSporing } from "./sporing";
import { OppsummeringF1 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: TemaKjoring,
    2: TemaTyper,
    3: TemaVariabler,
    4: TemaOperatorer,
    5: TemaKonvertering,
    6: TemaSporing,
    7: OppsummeringF1,
  },
  goals: LAERINGSMAL_F1.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
