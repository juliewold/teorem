import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 10 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F10 = defineLecture({
  key: "f10",
  heading: "Forelesning 10",
  title: "Filer, unntak og requests",
  status: "ready",
  topics: [
    { id: 1, label: "10.1", title: "Les en fil" },
    { id: 2, label: "10.2", title: "Linje for linje" },
    { id: 3, label: "10.3", title: "Fra linjer til data" },
    { id: 4, label: "10.4", title: "Skriv til en fil" },
    { id: 5, label: "10.5", title: "Når noe går galt: try og except" },
    { id: 6, label: "10.6", title: "Fang riktig feil" },
    { id: 7, label: "10.7", title: "Unntak i løkker" },
    { id: 8, label: "10.8", title: "Si fra selv med raise" },
    { id: 9, label: "10.9", title: "Filer med feil i" },
    { id: 10, label: "10.10", title: "Hent data fra nettet med requests" },
    { id: 11, label: "10.11", title: "Spør et API" },
    { id: 12, label: "10.12", title: "Når svaret ikke er som ventet" },
    { id: 13, label: "10.13", title: "Fra nettet til en fil" },
    { id: 14, label: "10.14", title: "Oppgaver med filer og unntak" },
    { id: 15, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f10"])),
});
