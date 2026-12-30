// Forelesningene i TDT4140 i leserekkefølge. Teorimodulen for uke 2 til 4 er delt i fem forelesninger, slik at hver samler
// et par av NTNUs økter i Canvas-planen for vår 2027.
import type { CoursePage } from "../../../services/subjects/lectureCourse.ts";
import { LECTURE_F1 } from "./forelesning-01/index.ts";
import { LECTURE_F2 } from "./forelesning-02/index.ts";
import { LECTURE_F3 } from "./forelesning-03/index.ts";
import { LECTURE_F4 } from "./forelesning-04/index.ts";
import { LECTURE_F5 } from "./forelesning-05/index.ts";

export const LECTURES = [LECTURE_F1, LECTURE_F2, LECTURE_F3, LECTURE_F4, LECTURE_F5];

// Sider under forelesningsadressen som ikke er forelesninger. Det finnes ingen ennå.
export const PAGES: Record<string, () => Promise<{ default: CoursePage }>> = {};
