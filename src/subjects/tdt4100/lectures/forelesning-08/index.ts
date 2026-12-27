import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 8 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F8 = defineLecture({
  key: "f8",
  heading: "Forelesning 8",
  title: "Unntak og feilhåndtering",
  status: "ready",
  topics: [
    { id: 1, label: "8.1", title: "Hva er et unntak" },
    { id: 2, label: "8.2", title: "try og catch" },
    { id: 3, label: "8.3", title: "Egne unntak og throws" },
    { id: 4, label: "8.4", title: "finally og hvor feilen fanges" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
