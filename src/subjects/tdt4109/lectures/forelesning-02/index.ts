import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 2 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F2 = defineLecture({
  key: "f2",
  progressLectureKey: "v2-f2",
  heading: "Forelesning 2",
  title: "Typer, operatorer og konvertering",
  status: "ready",
  topics: [
    { id: 1, label: "2.1", title: "Verdier og typer" },
    { id: 2, label: "2.2", title: "Regneoperatorene" },
    { id: 3, label: "2.3", title: "Rekkefølgen i et uttrykk" },
    { id: 4, label: "2.4", title: "Når typer møtes" },
    { id: 5, label: "2.5", title: "Gjør tall og tekst om" },
    { id: 6, label: "2.6", title: "Les inn med input" },
    { id: 7, label: "2.7", title: "Skriv ut flere verdier" },
    { id: 8, label: "2.8", title: "Sett verdier inn i tekst" },
    { id: 9, label: "2.9", title: "Bestem hvordan tall vises" },
    { id: 10, label: "2.10", title: "Eksamensnivå: typer og konvertering" },
    { id: 11, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
