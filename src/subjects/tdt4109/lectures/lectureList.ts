// The lectures of TDT4109 in reading order. This is the only list of them: the subject module, the lecture pages, the
// subject page and the table of contents all read it. Lectures 1 to 9 define themselves in their folders. Lectures 10 to
// 12 are listed here until they are migrated, and their pages are in legacy/.
import type { LectureMeta } from "../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LECTURE_F1 } from "./forelesning-01/index.ts";
import { LECTURE_F2 } from "./forelesning-02/index.ts";
import { LECTURE_F3 } from "./forelesning-03/index.ts";
import { LECTURE_F4 } from "./forelesning-04/index.ts";
import { LECTURE_F5 } from "./forelesning-05/index.ts";
import { LECTURE_F6 } from "./forelesning-06/index.ts";
import { LECTURE_F7 } from "./forelesning-07/index.ts";
import { LECTURE_F8 } from "./forelesning-08/index.ts";
import { LECTURE_F9 } from "./forelesning-09/index.ts";
import type { CoursePage } from "../../../services/subjects/lectureCourse.ts";

// The lectures still on the legacy page, until they are migrated. Each one is listed here and loads its page from legacy/.
const LEGACY_LECTURES: LectureMeta[] = [
  { key: "f10", heading: "Forelesning 10", title: "Filer, unntak og requests", status: "ready" },
  { key: "f11", heading: "Forelesning 11", title: "Algoritmer, rekursjon og funksjon som parameter", status: "ready" },
  { key: "f12", heading: "Forelesning 12", title: "Fra problem til program", status: "ready" },
];

export const LECTURES = [LECTURE_F1, LECTURE_F2, LECTURE_F3, LECTURE_F4, LECTURE_F5, LECTURE_F6, LECTURE_F7, LECTURE_F8, LECTURE_F9, ...LEGACY_LECTURES];

/** The lectures a student can open, in reading order. The pensum summary lists these. */
export const READY_LECTURES = LECTURES.filter(lecture => lecture.status === "ready");

// The pages under the lecture address that are not defined lectures: the pensum summary, and the legacy lectures.
const legacyPage = () => import("./legacy/LegacyLecture.tsx");
export const PAGES: Record<string, () => Promise<{ default: CoursePage }>> = {
  pensum: () => import("./pensum/pensumoppsummering.tsx").then(module => ({ default: module.PensumOppsummering })),
  ...Object.fromEntries(LEGACY_LECTURES.map(lecture => [lecture.key, legacyPage])),
};
