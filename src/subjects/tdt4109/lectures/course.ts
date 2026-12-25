import type { DefinedLecture } from "../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LECTURE_F1 } from "./forelesning-01/index.ts";

// The lectures that define themselves in their own folder. The others are still listed in lectureIndex.ts and innhold.ts,
// and are moved one at a time. This file loads no components, because the lecture list on the subject page reads it.
export const DEFINED_LECTURES: DefinedLecture[] = [LECTURE_F1];
