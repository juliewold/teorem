import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 7 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F7 = defineLecture({
  key: "f7",
  heading: "Forelesning 7",
  title: "Strenger",
  status: "ready",
  topics: [
    { id: 1, label: "7.1", title: "Hent tegn og utdrag" },
    { id: 2, label: "7.2", title: "Linjeskift, spesialtegn og mønstre" },
    { id: 3, label: "7.3", title: "Metodene gir en ny tekst" },
    { id: 4, label: "7.4", title: "Let i en tekst, og klipp" },
    { id: 5, label: "7.5", title: "Sjekk hva teksten inneholder" },
    { id: 6, label: "7.6", title: "Bygg en ny tekst tegn for tegn" },
    { id: 7, label: "7.7", title: "Søk og sammenlign med egne løkker" },
    { id: 8, label: "7.8", title: "Del en tekst med split" },
    { id: 9, label: "7.9", title: "Sett sammen med join" },
    { id: 10, label: "7.10", title: "Fra tekst til tall" },
    { id: 11, label: "7.11", title: "Oppgaver med tekst" },
    { id: 12, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f7"])),
});
