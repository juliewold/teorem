import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 13 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F13 = defineLecture({
  key: "f13",
  progressLectureKey: "v2-f13",
  heading: "Forelesning 13",
  title: "Tilfeldighet, NumPy og Matplotlib",
  status: "ready",
  topics: [
    { id: 1, label: "13.1", title: "Array eller liste?" },
    { id: 2, label: "13.2", title: "Lag arrays" },
    { id: 3, label: "13.3", title: "Regn på mange tall samtidig" },
    { id: 4, label: "13.4", title: "Fast lengde og fast type" },
    { id: 5, label: "13.5", title: "Endre formen" },
    { id: 6, label: "13.6", title: "Tall fra en fil" },
    { id: 7, label: "13.7", title: "Tilfeldige trekninger med krav" },
    { id: 8, label: "13.8", title: "Tegn grafer" },
    { id: 9, label: "13.9", title: "Søyler, kaker og histogram" },
    { id: 10, label: "13.10", title: "Oppgaver med NumPy" },
    { id: 11, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
