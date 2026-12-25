import type { LectureMeta } from "../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LECTURE_F1 } from "./forelesning-01/index.ts";

// Forelesningene som har sin egen mappe. De andre står fortsatt i lectureIndex.ts og flyttes én og én.
// Denne filen laster ingen komponenter, fordi forelesningslisten på fagsiden bruker den.
export const DEFINED_LECTURES: LectureMeta[] = [LECTURE_F1];
