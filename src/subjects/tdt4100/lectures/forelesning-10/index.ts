import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 10 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F10 = defineLecture({
  key: "f10",
  heading: "Forelesning 10",
  title: "Enhetstesting og feilsøking",
  status: "ready",
  topics: [
    { id: 1, label: "10.1", title: "Hvorfor teste" },
    { id: 2, label: "10.2", title: "Testtilfeller og grensetilfeller" },
    { id: 3, label: "10.3", title: "Enhetstester med JUnit" },
    { id: 4, label: "10.4", title: "Feilsøking med debugger og spor" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
