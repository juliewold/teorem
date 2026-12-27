import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 12 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F12 = defineLecture({
  key: "f12",
  heading: "Forelesning 12",
  title: "Fra problem til program",
  status: "ready",
  topics: [
    { id: 1, label: "12.1", title: "Les oppgaveteksten" },
    { id: 2, label: "12.2", title: "Løs et eksempel for hånd" },
    { id: 3, label: "12.3", title: "Skriv funksjonen i små steg" },
    { id: 4, label: "12.4", title: "Kjenn igjen mønsteret" },
    { id: 5, label: "12.5", title: "Del opp et større problem" },
    { id: 7, label: "12.6", title: "Grensetilfeller" },
    { id: 8, label: "12.7", title: "Kontroller uten å kjøre koden" },
    { id: 9, label: "12.8", title: "Ett datasett, mange funksjoner" },
    { id: 10, label: "12.9", title: "Slå opp, regn og tell" },
    { id: 11, label: "12.10", title: "Endre dataene riktig" },
    { id: 12, label: "12.11", title: "Samle og finn den beste" },
    { id: 13, label: "12.12", title: "Fra fil til helt program" },
    { id: 14, label: "12.13", title: "Når du står fast" },
    { id: 15, label: "12.14", title: "Et oppgavesett om felles data" },
    { id: 17, label: "12.15", title: "Ta vare på koden med Git" },
    { id: 18, label: "12.16", title: "Objekter og klasser" },
    { id: 19, label: "12.17", title: "KI som hjelpemiddel" },
    { id: 16, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f12"])),
});
