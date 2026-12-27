import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 6 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F6 = defineLecture({
  key: "f6",
  heading: "Forelesning 6",
  title: "Arv, polymorfi og abstrakte klasser",
  status: "ready",
  topics: [
    { id: 1, label: "6.1", title: "Arv og super" },
    { id: 2, label: "6.2", title: "Polymorfi og overstyring" },
    { id: 3, label: "6.3", title: "Dynamisk metodebinding" },
    { id: 4, label: "6.4", title: "Abstrakte klasser" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
