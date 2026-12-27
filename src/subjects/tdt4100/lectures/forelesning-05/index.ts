import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 5 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F5 = defineLecture({
  key: "f5",
  heading: "Forelesning 5",
  title: "Objektstrukturer og samlinger",
  status: "ready",
  topics: [
    { id: 1, label: "5.1", title: "Objekter inni objekter" },
    { id: 2, label: "5.2", title: "Lister med ArrayList" },
    { id: 3, label: "5.3", title: "Referanser i samlinger" },
    { id: 4, label: "5.4", title: "Likhet: == og equals" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
