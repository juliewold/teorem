import type { SubjectModule } from "../types";
import { lectureCourse } from "../../services/subjects/lectureCourse.ts";
import { LECTURES, PAGES } from "./lectures/lectureList.ts";

// TDT4100 Objektorientert programmering. Read by src/subjects/modules.ts. Only dynamic imports of the course code here,
// so the course code and its stylesheet are downloaded only when a lecture page needs them. The lectures are listed in
// lectureList.ts.
export const tdt4100: SubjectModule = {
  settings: {
    lectureModule: true,
  },
  lectures: lectureCourse({
    subjectId: "tdt4100",
    rootClass: "tdt4100",
    lectures: LECTURES,
    pages: PAGES,
    styles: () => import("./lectures/tdt4100.css"),
  }),
};
