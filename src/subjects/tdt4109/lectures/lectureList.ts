// The lectures of TDT4109 in reading order. This is the only list of them: the subject module, the lecture pages, the
// subject page and the table of contents all read it. Each lecture defines itself in its own folder.
import { LECTURE_F1 } from "./forelesning-01/index.ts";
import { LECTURE_F2 } from "./forelesning-02/index.ts";
import { LECTURE_F3 } from "./forelesning-03/index.ts";
import { LECTURE_F4 } from "./forelesning-04/index.ts";
import { LECTURE_F5 } from "./forelesning-05/index.ts";
import { LECTURE_F6 } from "./forelesning-06/index.ts";
import { LECTURE_F7 } from "./forelesning-07/index.ts";
import { LECTURE_F8 } from "./forelesning-08/index.ts";
import { LECTURE_F9 } from "./forelesning-09/index.ts";
import { LECTURE_F10 } from "./forelesning-10/index.ts";
import { LECTURE_F11 } from "./forelesning-11/index.ts";
import { LECTURE_F12 } from "./forelesning-12/index.ts";
import { LECTURE_F13 } from "./forelesning-13/index.ts";
import { LECTURE_F14 } from "./forelesning-14/index.ts";
import { LECTURE_F15 } from "./forelesning-15/index.ts";
import type { CoursePage } from "../../../services/subjects/lectureCourse.ts";

export const LECTURES = [LECTURE_F1, LECTURE_F2, LECTURE_F3, LECTURE_F4, LECTURE_F5, LECTURE_F6, LECTURE_F7, LECTURE_F8, LECTURE_F9, LECTURE_F10, LECTURE_F11, LECTURE_F12, LECTURE_F13, LECTURE_F14, LECTURE_F15];

/** The lectures a student can open, in reading order. The pensum summary lists these. */
export const READY_LECTURES = LECTURES.filter(lecture => lecture.status === "ready");

// The pages under the lecture address that are not lectures: the pensum summary.
export const PAGES: Record<string, () => Promise<{ default: CoursePage }>> = {
  pensum: () => import("./pensum/pensumoppsummering.tsx").then(module => ({ default: module.PensumOppsummering })),
};
