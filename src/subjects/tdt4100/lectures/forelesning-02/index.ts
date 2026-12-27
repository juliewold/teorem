import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 2 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F2 = defineLecture({
  key: "f2",
  heading: "Forelesning 2",
  title: "Kontrollflyt og metoder",
  status: "ready",
  topics: [
    { id: 1, label: "2.1", title: "Betingelser" },
    { id: 2, label: "2.2", title: "Løkker" },
    { id: 3, label: "2.3", title: "Metoder og returverdi" },
    { id: 4, label: "2.4", title: "Static-metoder" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
