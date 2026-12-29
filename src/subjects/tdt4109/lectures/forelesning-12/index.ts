import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 12 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F12 = defineLecture({
  key: "f12",
  progressLectureKey: "v2-f12",
  heading: "Forelesning 12",
  title: "Rekursjon, søk og sortering",
  status: "ready",
  topics: [
    { id: 1, label: "12.1", title: "Hva er en algoritme?" },
    { id: 2, label: "12.2", title: "Søk: se på alle eller halver" },
    { id: 3, label: "12.3", title: "Sorter ved å bytte plass" },
    { id: 4, label: "12.4", title: "En funksjon som kaller seg selv" },
    { id: 5, label: "12.5", title: "Rekursjon som gir et svar" },
    { id: 6, label: "12.6", title: "Skriv en rekursiv funksjon" },
    { id: 7, label: "12.7", title: "Når rekursjonen går galt" },
    { id: 8, label: "12.8", title: "Kall som deler seg" },
    { id: 9, label: "12.9", title: "Rekursjon eller løkke?" },
    { id: 10, label: "12.10", title: "En funksjon er en verdi" },
    { id: 11, label: "12.11", title: "Funksjon som parameter" },
    { id: 12, label: "12.12", title: "Undersøk en funksjon punkt for punkt" },
    { id: 13, label: "12.13", title: "lambda og key" },
    { id: 14, label: "12.14", title: "Oppgaver med algoritmer og rekursjon" },
    { id: 15, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
