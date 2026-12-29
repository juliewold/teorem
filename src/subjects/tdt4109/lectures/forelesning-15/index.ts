import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 15 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F15 = defineLecture({
  key: "f15",
  progressLectureKey: "v2-f15",
  heading: "Forelesning 15",
  title: "Fra oppgavetekst til program",
  status: "ready",
  topics: [
    { id: 1, label: "15.1", title: "Les oppgaveteksten" },
    { id: 2, label: "15.2", title: "Løs et eksempel for hånd" },
    { id: 3, label: "15.3", title: "Skriv funksjonen i små steg" },
    { id: 4, label: "15.4", title: "Kjenn igjen mønsteret" },
    { id: 5, label: "15.5", title: "Del opp et større problem" },
    { id: 6, label: "15.6", title: "Forstå et felles datasett" },
    { id: 7, label: "15.7", title: "Slå opp, regn og tell" },
    { id: 8, label: "15.8", title: "Endre dataene riktig" },
    { id: 9, label: "15.9", title: "Samle og finn den beste" },
    { id: 10, label: "15.10", title: "Fra fil til helt program" },
    { id: 11, label: "15.11", title: "Når du står fast" },
    { id: 12, label: "15.12", title: "Et helt oppgavesett" },
    { id: 13, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
