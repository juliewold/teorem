import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 8 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F8 = defineLecture({
  key: "f8",
  heading: "Forelesning 8",
  title: "NumPy, 2D-data og plotting",
  status: "ready",
  topics: [
    { id: 1, label: "8.1", title: "Array eller liste?" },
    { id: 2, label: "8.2", title: "Lag arrays" },
    { id: 3, label: "8.3", title: "Regn på mange tall samtidig" },
    { id: 4, label: "8.4", title: "Fast lengde og fast type" },
    { id: 5, label: "8.5", title: "Rader og kolonner" },
    { id: 6, label: "8.6", title: "Hent rader, kolonner og blokker" },
    { id: 7, label: "8.7", title: "To løkker over et rutenett" },
    { id: 8, label: "8.8", title: "Søk i et rutenett" },
    { id: 9, label: "8.9", title: "Utdrag og kopier" },
    { id: 10, label: "8.10", title: "Endre formen" },
    { id: 11, label: "8.11", title: "Tall fra en fil" },
    { id: 12, label: "8.12", title: "Tegn grafer" },
    { id: 13, label: "8.13", title: "Søyler, kaker og histogram" },
    { id: 14, label: "8.14", title: "Oppgaver med NumPy" },
    { id: 15, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f8"])),
});
