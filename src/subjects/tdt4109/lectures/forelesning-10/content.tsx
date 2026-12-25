// Innholdet i forelesning 10: komponentene til temaene, oversikten og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { TemaLesFil } from "./lesfil";
import { TemaLinjer } from "./linjer";
import { TemaData } from "./data";
import { TemaSkriv } from "./skriv";
import { TemaUnntak } from "./unntak";
import { TemaFeiltyper } from "./feiltyper";
import { TemaLokker } from "./lokker";
import { TemaRaise } from "./raise";
import { TemaRobust } from "./robust";
import { TemaRequests } from "./requests";
import { TemaApi } from "./api";
import { TemaNettfeil } from "./nettfeil";
import { TemaApiTilFil } from "./apitilfil";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF10 } from "./oppsummering";
import { OversiktF10 } from "./oversikt";
import { LAERINGSMAL_F10 } from "./laeringsmal";

export const content: LectureContent = {
  topics: {
    1: TemaLesFil,
    2: TemaLinjer,
    3: TemaData,
    4: TemaSkriv,
    5: TemaUnntak,
    6: TemaFeiltyper,
    7: TemaLokker,
    8: TemaRaise,
    9: TemaRobust,
    10: TemaRequests,
    11: TemaApi,
    12: TemaNettfeil,
    13: TemaApiTilFil,
    14: TemaEksamen,
    15: OppsummeringF10,
  },
  Overview: OversiktF10,
  goals: LAERINGSMAL_F10.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
