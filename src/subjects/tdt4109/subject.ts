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
      { title: "Forelesning 4: Valg", topics: ["4.1 Velg med if og else", "4.2 Flere muligheter med elif", "4.3 Valg inni valg", "4.4 Oppgaver med valg"] },
      { title: "Forelesning 5: Løkker", topics: ["5.1 Gjenta med while", "5.2 Gå gjennom verdier med for", "5.3 Rekker av tall med range", "5.4 Samle opp et svar", "5.5 Fortsett til noe skjer", "5.6 Avbryt en løkke", "5.7 Løkker i løkker", "5.8 Løkker du bør kjenne igjen"] },
      { title: "Forelesning 6: Funksjoner", topics: ["6.1 Bruk ferdige funksjoner", "6.2 Lag dine egne funksjoner", "6.3 return og print", "6.5 Lokale variabler", "6.6 Globale variabler", "6.7 Returner flere verdier", "6.8 Standardverdier og navngitte argumenter", "6.9 Når slutter funksjonen?", "6.10 Funksjoner som bruker hverandre", "6.12 Fra krav til funksjon"] },
      { title: "Forelesning 7: Tekst", topics: ["7.1 Hent ett tegn", "7.2 Tekst er en rekke tegn", "7.3 Sammenlign tekst", "7.4 Linjeskift, spesialtegn og mønstre", "7.5 Metodene gir en ny tekst", "7.6 Let i en tekst, og klipp", "7.7 Sjekk hva teksten inneholder", "7.8 Bygg en ny tekst tegn for tegn", "7.10 Del en tekst med split", "7.11 Sett sammen med join", "7.13 Eksamensnivå: indeksering"] },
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
