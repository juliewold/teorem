import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 13 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F13 = defineLecture({
  key: "f13",
  heading: "Forelesning 13",
  title: "Funksjonelle grensesnitt, lambdaer og strategi",
  status: "ready",
  topics: [
    { id: 1, label: "13.1", title: "Funksjonelle grensesnitt" },
    { id: 2, label: "13.2", title: "Lambdaer" },
    { id: 3, label: "13.3", title: "Strategi" },
    { id: 4, label: "13.4", title: "Strategi, arv og delegering" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
