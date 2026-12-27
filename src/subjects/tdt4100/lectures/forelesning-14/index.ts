import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 14 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F14 = defineLecture({
  key: "f14",
  heading: "Forelesning 14",
  title: "JavaFX",
  status: "ready",
  topics: [
    { id: 1, label: "14.1", title: "Et JavaFX-program" },
    { id: 2, label: "14.2", title: "Scene, layout og komponenter" },
    { id: 3, label: "14.3", title: "Hendelser med lambda" },
    { id: 4, label: "14.4", title: "Modell og visning" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
