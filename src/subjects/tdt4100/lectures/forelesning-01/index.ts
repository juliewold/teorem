import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 1 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F1 = defineLecture({
  key: "f1",
  heading: "Forelesning 1",
  title: "Fra Python til Java",
  status: "ready",
  topics: [
    { id: 1, label: "1.1", title: "Fra kildekode til kjøring" },
    { id: 2, label: "1.2", title: "Typer" },
    { id: 3, label: "1.3", title: "Variabler og tilordning" },
    { id: 4, label: "1.4", title: "Regning og heltallsdivisjon" },
    { id: 5, label: "1.5", title: "Konvertering mellom typer" },
    { id: 6, label: "1.6", title: "Følg programmet for hånd" },
    { id: 7, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
