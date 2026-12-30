import type { SubjectModule } from "../types";
import { lectureCourse } from "../../services/subjects/lectureCourse.ts";
import { LECTURES, PAGES } from "./lectures/lectureList.ts";

// TDT4140 Programvareutvikling. Teorimodulen for uke 2 til 4 er under utvikling. Faget er ikke publisert, så studenter
// ser det ikke før fagets status settes. Forelesningene listes i lectureList.ts.
export const tdt4140: SubjectModule = {
  settings: {
    lectureModule: true,
  },
  lectures: lectureCourse({
    subjectId: "tdt4140",
    rootClass: "tdt4140",
    lectures: LECTURES,
    pages: PAGES,
    styles: () => import("./lectures/tdt4140.css"),
  }),
};
