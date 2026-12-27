import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 2 i TDT4109. Tittel, status og temaene står her. Komponentene er beskyttet: de hentes fra databasen når
// siden åpnes, og bare hvis brukeren har tilgang. Se PROTECTED_MODULES.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F2 = defineLecture({
  key: "f2",
  heading: "Forelesning 2",
  title: "Utskrift, inndata og første funksjoner",
  status: "ready",
  topics: [
    { id: 1, label: "2.1", title: "Skriv ut med print" },
    { id: 2, label: "2.2", title: "Les inn med input" },
    { id: 3, label: "2.3", title: "Sett verdier inn i tekst" },
    { id: 4, label: "2.4", title: "Bestem hvordan tall vises" },
    { id: 5, label: "2.5", title: "Bruk ferdige funksjoner" },
    { id: 6, label: "2.6", title: "Lag dine egne funksjoner" },
    { id: 7, label: "2.7", title: "return og print" },
    { id: 8, label: "2.8", title: "Følg kallene" },
    { id: 9, label: "2.9", title: "Oppgaver med funksjoner" },
    { id: 10, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f2"])),
});
