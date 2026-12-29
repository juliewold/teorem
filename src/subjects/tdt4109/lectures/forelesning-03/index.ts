import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 3 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F3 = defineLecture({
  key: "f3",
  progressLectureKey: "v2-f3",
  heading: "Forelesning 3",
  title: "Boolske uttrykk",
  status: "ready",
  topics: [
    { id: 1, label: "3.1", title: "Sammenlign med ==, < og >=" },
    { id: 2, label: "3.2", title: "and og or: begge eller én" },
    { id: 3, label: "3.3", title: "not og rekkefølgen" },
    { id: 4, label: "3.4", title: "Verdier som ikke er True eller False" },
    { id: 5, label: "3.5", title: "Eksamensformat: True, False eller Error" },
    { id: 6, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
