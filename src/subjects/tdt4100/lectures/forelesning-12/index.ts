import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 12 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F12 = defineLecture({
  key: "f12",
  heading: "Forelesning 12",
  title: "Observatør-observert",
  status: "ready",
  topics: [
    { id: 1, label: "12.1", title: "Hvorfor varsle andre" },
    { id: 2, label: "12.2", title: "Et lytter-grensesnitt" },
    { id: 3, label: "12.3", title: "Flere lyttere og avmelding" },
    { id: 4, label: "12.4", title: "Fallgruver og delegering" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
