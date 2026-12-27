// The lectures of TDT4100 in reading order. This is the only list of them: the subject module, the lecture pages, the
// subject page and the table of contents all read it. Each lecture defines itself in its own folder.
// Forelesning 1 er en pilot. Resten av forelesningene legges til én og én når piloten er godkjent.
import { LECTURE_F1 } from "./forelesning-01/index.ts";
import type { CoursePage } from "../../../services/subjects/lectureCourse.ts";

export const LECTURES = [LECTURE_F1];

// The pages under the lecture address that are not lectures. Pensumoppsummeringen kommer når flere forelesninger finnes.
export const PAGES: Record<string, () => Promise<{ default: CoursePage }>> = {};
