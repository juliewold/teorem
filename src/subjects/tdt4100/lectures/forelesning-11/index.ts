import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 11 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F11 = defineLecture({
  key: "f11",
  heading: "Forelesning 11",
  title: "UML og delegering",
  status: "ready",
  topics: [
    { id: 1, label: "11.1", title: "Klassediagram i UML" },
    { id: 2, label: "11.2", title: "Objektdiagram og sekvensdiagram" },
    { id: 3, label: "11.3", title: "Delegering" },
    { id: 4, label: "11.4", title: "Delegering eller arv" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
