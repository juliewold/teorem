import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 7 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F7 = defineLecture({
  key: "f7",
  progressLectureKey: "v2-f7",
  heading: "Forelesning 7",
  title: "Tekst",
  status: "ready",
  topics: [
    { id: 1, label: "7.1", title: "Hent ett tegn" },
    { id: 2, label: "7.2", title: "Tekst er en rekke tegn" },
    { id: 3, label: "7.3", title: "Sammenlign tekst" },
    { id: 4, label: "7.4", title: "Linjeskift, spesialtegn og mønstre" },
    { id: 5, label: "7.5", title: "Metodene gir en ny tekst" },
    { id: 6, label: "7.6", title: "Let i en tekst, og klipp" },
    { id: 7, label: "7.7", title: "Sjekk hva teksten inneholder" },
    { id: 8, label: "7.8", title: "Bygg en ny tekst tegn for tegn" },
    { id: 9, label: "7.9", title: "Søk og sammenlign med egne løkker" },
    { id: 10, label: "7.10", title: "Del en tekst med split" },
    { id: 11, label: "7.11", title: "Sett sammen med join" },
    { id: 12, label: "7.12", title: "Fra tekst til tall" },
    { id: 13, label: "7.13", title: "Eksamensnivå: indeksering" },
    { id: 14, label: "7.14", title: "Oppgaver med tekst" },
    { id: 15, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
