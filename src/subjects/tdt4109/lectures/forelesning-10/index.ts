import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 10 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F10 = defineLecture({
  key: "f10",
  progressLectureKey: "v2-f10",
  heading: "Forelesning 10",
  title: "Mengder og ordbøker",
  status: "ready",
  topics: [
    { id: 1, label: "10.1", title: "Fra nøkkel til verdi" },
    { id: 2, label: "10.2", title: "Sett inn, endre og fjern" },
    { id: 3, label: "10.3", title: "Når nøkkelen kan mangle" },
    { id: 4, label: "10.4", title: "Gå gjennom en ordbok" },
    { id: 5, label: "10.5", title: "Nøstede data" },
    { id: 6, label: "10.6", title: "Grupper og bygg ordbøker" },
    { id: 7, label: "10.7", title: "Mengder" },
    { id: 8, label: "10.8", title: "Felles, ulikt og alt til sammen" },
    { id: 9, label: "10.9", title: "Velg riktig samling" },
    { id: 10, label: "10.10", title: "Oppgaver med ordbøker og mengder" },
    { id: 11, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
