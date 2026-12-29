import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 6 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F6 = defineLecture({
  key: "f6",
  progressLectureKey: "v2-f6",
  heading: "Forelesning 6",
  title: "Funksjoner",
  status: "ready",
  topics: [
    { id: 1, label: "6.1", title: "Bruk ferdige funksjoner" },
    { id: 2, label: "6.2", title: "Lag dine egne funksjoner" },
    { id: 3, label: "6.3", title: "return og print" },
    { id: 4, label: "6.4", title: "Følg kallene" },
    { id: 5, label: "6.5", title: "Lokale variabler" },
    { id: 6, label: "6.6", title: "Globale variabler" },
    { id: 7, label: "6.7", title: "Returner flere verdier" },
    { id: 8, label: "6.8", title: "Standardverdier og navngitte argumenter" },
    { id: 9, label: "6.9", title: "Når slutter funksjonen?" },
    { id: 10, label: "6.10", title: "Funksjoner som bruker hverandre" },
    { id: 11, label: "6.11", title: "Valg i funksjoner" },
    { id: 12, label: "6.12", title: "Fra krav til funksjon" },
    { id: 13, label: "6.13", title: "Eksamensnivå: hvilket forslag er riktig?" },
    { id: 14, label: "6.14", title: "Oppgaver med funksjoner" },
    { id: 15, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
