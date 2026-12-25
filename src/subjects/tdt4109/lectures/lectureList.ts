// The lectures of TDT4109 in reading order. This is the only list of them: the subject module, the lecture pages, the
// subject page and the table of contents all read it. Lectures 1 to 5 define themselves in their folders. Lectures 6 to
// 12 are listed here until they are migrated, and their pages are in legacy/.
import type { LectureMeta } from "../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LECTURE_F1 } from "./forelesning-01/index.ts";
import { LECTURE_F2 } from "./forelesning-02/index.ts";
import { LECTURE_F3 } from "./forelesning-03/index.ts";
import { LECTURE_F4 } from "./forelesning-04/index.ts";
import { LECTURE_F5 } from "./forelesning-05/index.ts";
import type { CoursePage } from "../../../services/subjects/lectureCourse.ts";

const LEGACY_TITLES = [
  "Lister, tupler, slicing og mutering",
  "Strenger",
  "NumPy, 2D-data og plotting",
  "Ordbøker, mengder og JSON",
  "Filer, unntak og requests",
  "Algoritmer, rekursjon og funksjon som parameter",
  "Fra problem til program",
];

const LEGACY_LECTURES: LectureMeta[] = LEGACY_TITLES.map((title, i) => ({
  key: `f${i + 6}`, heading: `Forelesning ${i + 6}`, title, status: "ready",
}));

export const LECTURES = [LECTURE_F1, LECTURE_F2, LECTURE_F3, LECTURE_F4, LECTURE_F5, ...LEGACY_LECTURES];

/** The lectures a student can open, in reading order. The pensum summary lists these. */
export const READY_LECTURES = LECTURES.filter(lecture => lecture.status === "ready");

// The pages under the lecture address that are not defined lectures: the pensum summary, and the legacy lectures 6 to 12.
const legacyPage = () => import("./legacy/LegacyLecture.tsx");
export const PAGES: Record<string, () => Promise<{ default: CoursePage }>> = {
  pensum: () => import("./pensum/pensumoppsummering.tsx").then(module => ({ default: module.PensumOppsummering })),
  ...Object.fromEntries(LEGACY_LECTURES.map(lecture => [lecture.key, legacyPage])),
};
