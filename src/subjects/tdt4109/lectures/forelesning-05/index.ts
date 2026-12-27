import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 5 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F5 = defineLecture({
  key: "f5",
  heading: "Forelesning 5",
  title: "Funksjoner i dybden",
  status: "ready",
  topics: [
    { id: 1, label: "5.1", title: "Lokale variabler" },
    { id: 2, label: "5.2", title: "Globale variabler" },
    { id: 3, label: "5.3", title: "Returner flere verdier" },
    { id: 4, label: "5.4", title: "Standardverdier og navngitte argumenter" },
    { id: 5, label: "5.5", title: "Når slutter funksjonen?" },
    { id: 6, label: "5.6", title: "Funksjoner som bruker hverandre" },
    { id: 7, label: "5.7", title: "Del problemet i funksjoner" },
    { id: 8, label: "5.8", title: "Test funksjonen og finn feilen" },
    { id: 9, label: "5.9", title: "Oppgaver med funksjoner" },
    { id: 10, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f5"])),
});
