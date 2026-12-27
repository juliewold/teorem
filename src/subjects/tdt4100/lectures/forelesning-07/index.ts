import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 7 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F7 = defineLecture({
  key: "f7",
  heading: "Forelesning 7",
  title: "Grensesnitt, Comparator og Iterable",
  status: "ready",
  topics: [
    { id: 1, label: "7.1", title: "Grensesnitt og typer" },
    { id: 2, label: "7.2", title: "Comparable: én rekkefølge" },
    { id: 3, label: "7.3", title: "Comparator: egen rekkefølge" },
    { id: 4, label: "7.4", title: "Iterable og Iterator" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
