import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 9 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F9 = defineLecture({
  key: "f9",
  heading: "Forelesning 9",
  title: "Ordbøker, mengder og JSON",
  status: "ready",
  topics: [
    { id: 1, label: "9.1", title: "Fra nøkkel til verdi" },
    { id: 2, label: "9.2", title: "Sett inn, endre og fjern" },
    { id: 3, label: "9.3", title: "Når nøkkelen kan mangle" },
    { id: 4, label: "9.4", title: "Gå gjennom en ordbok" },
    { id: 5, label: "9.5", title: "Nøstede data" },
    { id: 6, label: "9.6", title: "Grupper og bygg ordbøker" },
    { id: 7, label: "9.7", title: "Mengder" },
    { id: 8, label: "9.8", title: "Felles, ulikt og alt til sammen" },
    { id: 9, label: "9.9", title: "JSON er tekst" },
    { id: 10, label: "9.10", title: "JSON i filer" },
    { id: 11, label: "9.11", title: "Velg riktig samling" },
    { id: 12, label: "9.12", title: "Oppgaver med ordbøker og JSON" },
    { id: 13, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f9"])),
});
