// The lectures of TDT4100 in reading order. This is the only list of them: the subject module, the lecture pages, the
// subject page and the table of contents all read it. Each lecture defines itself in its own folder.
// Gruppe A (forelesning 2 til 4) og gruppe B (forelesning 5 til 8) er lagt til samlet. Gruppe C og D legges til samlet senere.
import { LECTURE_F1 } from "./forelesning-01/index.ts";
import { LECTURE_F2 } from "./forelesning-02/index.ts";
import { LECTURE_F3 } from "./forelesning-03/index.ts";
import { LECTURE_F4 } from "./forelesning-04/index.ts";
import { LECTURE_F5 } from "./forelesning-05/index.ts";
import { LECTURE_F6 } from "./forelesning-06/index.ts";
import { LECTURE_F7 } from "./forelesning-07/index.ts";
import { LECTURE_F8 } from "./forelesning-08/index.ts";
import type { CoursePage } from "../../../services/subjects/lectureCourse.ts";

export const LECTURES = [LECTURE_F1, LECTURE_F2, LECTURE_F3, LECTURE_F4, LECTURE_F5, LECTURE_F6, LECTURE_F7, LECTURE_F8];

// The pages under the lecture address that are not lectures. Pensumoppsummeringen kommer når flere forelesninger finnes.
export const PAGES: Record<string, () => Promise<{ default: CoursePage }>> = {};
