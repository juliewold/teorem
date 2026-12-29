import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 5 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F5 = defineLecture({
  key: "f5",
  progressLectureKey: "v2-f5",
  heading: "Forelesning 5",
  title: "Løkker",
  status: "ready",
  topics: [
    { id: 1, label: "5.1", title: "Gjenta med while" },
    { id: 2, label: "5.2", title: "Gå gjennom verdier med for" },
    { id: 3, label: "5.3", title: "Rekker av tall med range" },
    { id: 4, label: "5.4", title: "Samle opp et svar" },
    { id: 5, label: "5.5", title: "Fortsett til noe skjer" },
    { id: 6, label: "5.6", title: "Avbryt en løkke" },
    { id: 7, label: "5.7", title: "Løkker i løkker" },
    { id: 8, label: "5.8", title: "Løkker du bør kjenne igjen" },
    { id: 9, label: "5.9", title: "Oppgaver med løkker" },
    { id: 10, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
