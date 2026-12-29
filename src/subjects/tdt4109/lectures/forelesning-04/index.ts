import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 4 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F4 = defineLecture({
  key: "f4",
  progressLectureKey: "v2-f4",
  heading: "Forelesning 4",
  title: "Valg",
  status: "ready",
  topics: [
    { id: 1, label: "4.1", title: "Velg med if og else" },
    { id: 2, label: "4.2", title: "Flere muligheter med elif" },
    { id: 3, label: "4.3", title: "Valg inni valg" },
    { id: 4, label: "4.4", title: "Oppgaver med valg" },
    { id: 5, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
