import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 11 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F11 = defineLecture({
  key: "f11",
  progressLectureKey: "v2-f11",
  heading: "Forelesning 11",
  title: "Filer, unntak og JSON",
  status: "ready",
  topics: [
    { id: 1, label: "11.1", title: "Les en fil" },
    { id: 2, label: "11.2", title: "Linje for linje" },
    { id: 3, label: "11.3", title: "Fra linjer til data" },
    { id: 4, label: "11.4", title: "Skriv til en fil" },
    { id: 5, label: "11.5", title: "Når noe går galt: try og except" },
    { id: 6, label: "11.6", title: "Fang riktig feil" },
    { id: 7, label: "11.7", title: "Unntak i løkker" },
    { id: 8, label: "11.8", title: "Si fra selv med raise" },
    { id: 9, label: "11.9", title: "Filer med feil i" },
    { id: 10, label: "11.10", title: "JSON er tekst" },
    { id: 11, label: "11.11", title: "JSON i filer" },
    { id: 12, label: "11.12", title: "Hent data fra nettet med requests" },
    { id: 13, label: "11.13", title: "Spør et API" },
    { id: 14, label: "11.14", title: "Når svaret ikke er som ventet" },
    { id: 15, label: "11.15", title: "Fra nettet til en fil" },
    { id: 16, label: "11.16", title: "Oppgaver med filer, JSON og unntak" },
    { id: 17, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
