import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 3 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F3 = defineLecture({
  key: "f3",
  heading: "Forelesning 3",
  title: "Betingelser og logikk",
  status: "ready",
  topics: [
    { id: 1, label: "3.1", title: "Still spørsmål med sammenligninger" },
    { id: 2, label: "3.2", title: "Velg med if og else" },
    { id: 3, label: "3.3", title: "Flere muligheter med elif" },
    { id: 4, label: "3.4", title: "and, or og not" },
    { id: 5, label: "3.5", title: "Valg i valg og i funksjoner" },
    { id: 6, label: "3.6", title: "Hent ett tegn fra en tekst" },
    { id: 7, label: "3.7", title: "Sammenlign tekst" },
    { id: 8, label: "3.8", title: "Fra krav til kode" },
    { id: 9, label: "3.9", title: "Oppgaver med betingelser" },
    { id: 10, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f3"])),
});
