// Innholdet i forelesning 11: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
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
import { TemaJson } from "./json";
import { TemaJsonfil } from "./jsonfil";
import { TemaRequests } from "./requests";
import { TemaApi } from "./api";
import { TemaNettfeil } from "./nettfeil";
import { TemaApiTilFil } from "./apitilfil";
import { TemaEksamen } from "./eksamen";
import { OppsummeringF11 } from "./oppsummering";
import { OversiktF11 } from "./oversikt";
import { LAERINGSMAL_F11 } from "./laeringsmal";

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
    10: TemaJson,
    11: TemaJsonfil,
    12: TemaRequests,
    13: TemaApi,
    14: TemaNettfeil,
    15: TemaApiTilFil,
    16: TemaEksamen,
    17: OppsummeringF11,
  },
  Overview: OversiktF11,
  goals: LAERINGSMAL_F11.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
