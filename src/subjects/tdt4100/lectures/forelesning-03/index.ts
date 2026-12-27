import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 3 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F3 = defineLecture({
  key: "f3",
  heading: "Forelesning 3",
  title: "Klasser og objekter",
  status: "ready",
  topics: [
    { id: 1, label: "3.1", title: "Klasse og objekt" },
    { id: 2, label: "3.2", title: "Felt, konstruktør og this" },
    { id: 3, label: "3.3", title: "Metoder og tilstand" },
    { id: 4, label: "3.4", title: "Referanser" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
