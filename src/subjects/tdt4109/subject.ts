import type { SubjectModule } from "../types";
import { lectureCourse } from "../../services/subjects/lectureCourse.ts";
import { LECTURES, PAGES } from "./lectures/lectureList.ts";
import { SUBJECT_ID } from "./lectures/routes.ts";

// TDT4109 Informasjonsteknologi, grunnkurs. Read by src/subjects/modules.ts. Only dynamic imports of the course code
// here, so the course code and its stylesheet are downloaded only when a lecture page needs them. The lectures are
// listed in lectureList.ts.
export const tdt4109: SubjectModule = {
  settings: {
    lectureModule: true,
    codeEditor: { language: "python" },
  },
  lectures: lectureCourse({
    subjectId: SUBJECT_ID,
    rootClass: "itgk",
    lectures: LECTURES,
    pages: PAGES,
    styles: () => import("./lectures/tdt4109.css"),
  }),
};
