import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 4 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F4 = defineLecture({
  key: "f4",
  heading: "Forelesning 4",
  title: "Innkapsling og validering",
  status: "ready",
  topics: [
    { id: 1, label: "4.1", title: "Synlighet med private og public" },
    { id: 2, label: "4.2", title: "Gettere og settere" },
    { id: 3, label: "4.3", title: "Validering og ugyldig tilstand" },
    { id: 4, label: "4.4", title: "Et helt eksempel: Account" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
