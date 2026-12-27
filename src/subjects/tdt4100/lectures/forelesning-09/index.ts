import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 9 i TDT4100. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Denne filen laster ingen komponenter.
export const LECTURE_F9 = defineLecture({
  key: "f9",
  heading: "Forelesning 9",
  title: "Filer og tekst",
  status: "ready",
  topics: [
    { id: 1, label: "9.1", title: "Lese linje for linje med Scanner" },
    { id: 2, label: "9.2", title: "Dele opp linjer og gjøre om til tall" },
    { id: 3, label: "9.3", title: "Skrive tekst" },
    { id: 4, label: "9.4", title: "Feil ved filer og try med ressurser" },
    { id: 5, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
