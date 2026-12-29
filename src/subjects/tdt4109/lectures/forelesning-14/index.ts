import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 14 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F14 = defineLecture({
  key: "f14",
  progressLectureKey: "v2-f14",
  heading: "Forelesning 14",
  title: "Testing, feilsøking, Git og KI",
  status: "ready",
  topics: [
    { id: 1, label: "14.1", title: "Test og finn feilen" },
    { id: 2, label: "14.2", title: "Grensetilfeller" },
    { id: 3, label: "14.3", title: "Kontroller uten å kjøre koden" },
    { id: 4, label: "14.4", title: "Objekter og metoder" },
    { id: 5, label: "14.5", title: "Ta vare på koden med Git" },
    { id: 6, label: "14.6", title: "KI som hjelpemiddel" },
    { id: 7, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
