import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 2 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F2 = defineLecture({
  key: "f2",
  heading: "Forelesning 2",
  title: "Utskrift, inndata og første funksjoner",
  status: "ready",
  topics: [
    { id: 1, label: "2.1", title: "Skriv ut med print" },
    { id: 2, label: "2.2", title: "Les inn med input" },
    { id: 3, label: "2.3", title: "Sett verdier inn i tekst" },
    { id: 4, label: "2.4", title: "Bestem hvordan tall vises" },
    { id: 5, label: "2.5", title: "Bruk ferdige funksjoner" },
    { id: 6, label: "2.6", title: "Lag dine egne funksjoner" },
    { id: 7, label: "2.7", title: "return og print" },
    { id: 8, label: "2.8", title: "Følg kallene" },
    { id: 9, label: "2.9", title: "Oppgaver på eksamensnivå" },
    { id: 10, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
