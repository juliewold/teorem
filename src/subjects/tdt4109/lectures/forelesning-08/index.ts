import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 8 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F8 = defineLecture({
  key: "f8",
  progressLectureKey: "v2-f8",
  heading: "Forelesning 8",
  title: "Lister",
  status: "ready",
  topics: [
    { id: 1, label: "8.1", title: "Lag lister og hent verdier" },
    { id: 2, label: "8.2", title: "Endre en liste" },
    { id: 3, label: "8.3", title: "Metodene, og hva de gir tilbake" },
    { id: 4, label: "8.4", title: "Gå gjennom en liste" },
    { id: 5, label: "8.5", title: "Hent et utdrag med slicing" },
    { id: 6, label: "8.6", title: "To navn på samme liste" },
    { id: 7, label: "8.7", title: "Lister som argumenter" },
    { id: 8, label: "8.8", title: "Fjern verdier uten å hoppe over noen" },
    { id: 9, label: "8.9", title: "Tupler" },
    { id: 10, label: "8.10", title: "Oppgaver med lister" },
    { id: 11, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
