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
    practiceQuestions: true,
    practiceTopicGroups: [
      { title: "Forelesning 1: Program, verdier og sporing", topics: ["1.1 Kjør et program linje for linje", "1.2 Variabler og minnet", "1.3 Følg koden for hånd", "1.4 Datamaskinen og tallene"] },
      { title: "Forelesning 2: Typer, operatorer og konvertering", topics: ["2.1 Verdier og typer", "2.2 Regneoperatorene", "2.3 Rekkefølgen i et uttrykk", "2.4 Når typer møtes", "2.5 Gjør tall og tekst om", "2.8 Sett verdier inn i tekst", "2.9 Bestem hvordan tall vises", "2.10 Eksamensnivå: typer og konvertering"] },
      { title: "Forelesning 3: Boolske uttrykk", topics: ["3.1 Sammenlign med ==, < og >=", "3.2 and og or: begge eller én", "3.3 not og rekkefølgen", "3.4 Verdier som ikke er True eller False", "3.5 Eksamensformat: True, False eller Error"] },
    ],
  },
  lectures: lectureCourse({
    subjectId: SUBJECT_ID,
    rootClass: "itgk",
    lectures: LECTURES,
    pages: PAGES,
    styles: () => import("./lectures/tdt4109.css"),
  }),
};
