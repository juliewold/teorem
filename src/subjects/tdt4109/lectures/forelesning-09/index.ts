import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 9 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F9 = defineLecture({
  key: "f9",
  progressLectureKey: "v2-f9",
  heading: "Forelesning 9",
  title: "Todimensjonale data",
  status: "ready",
  topics: [
    { id: 1, label: "9.1", title: "Lister som inneholder lister" },
    { id: 2, label: "9.2", title: "Rutenett: rad og kolonne" },
    { id: 3, label: "9.3", title: "To løkker over et rutenett" },
    { id: 4, label: "9.4", title: "Søk og tell i et rutenett" },
    { id: 5, label: "9.5", title: "Oppgaver med rutenett" },
    { id: 6, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
