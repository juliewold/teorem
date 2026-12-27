import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 6 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F6 = defineLecture({
  key: "f6",
  heading: "Forelesning 6",
  title: "Lister, tupler, slicing og mutering",
  status: "ready",
  topics: [
    { id: 1, label: "6.1", title: "Lag lister og hent verdier" },
    { id: 2, label: "6.2", title: "Endre en liste" },
    { id: 3, label: "6.3", title: "Metodene, og hva de gir tilbake" },
    { id: 4, label: "6.4", title: "Gå gjennom en liste" },
    { id: 5, label: "6.5", title: "Hent et utdrag med slicing" },
    { id: 6, label: "6.6", title: "To navn på samme liste" },
    { id: 7, label: "6.7", title: "Lister som argumenter" },
    { id: 8, label: "6.8", title: "Fjern verdier uten å hoppe over noen" },
    { id: 9, label: "6.9", title: "Tupler" },
    { id: 10, label: "6.10", title: "Lister i lister" },
    { id: 13, label: "6.11", title: "Trekk tilfeldig fra en liste" },
    { id: 11, label: "6.12", title: "Oppgaver med lister" },
    { id: 12, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f6"])),
});
