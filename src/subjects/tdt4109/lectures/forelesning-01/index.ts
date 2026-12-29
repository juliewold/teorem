import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 1 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F1 = defineLecture({
  key: "f1",
  progressLectureKey: "v2-f1",
  heading: "Forelesning 1",
  title: "Program, verdier og sporing",
  status: "ready",
  topics: [
    { id: 1, label: "1.1", title: "Kjør et program linje for linje" },
    { id: 2, label: "1.2", title: "Variabler og minnet" },
    { id: 3, label: "1.3", title: "Følg koden for hånd" },
    { id: 4, label: "1.4", title: "Datamaskinen og tallene" },
    { id: 5, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
