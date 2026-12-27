import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 4 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F4 = defineLecture({
  key: "f4",
  heading: "Forelesning 4",
  title: "Løkker",
  status: "ready",
  topics: [
    { id: 1, label: "4.1", title: "Oppdater en variabel" },
    { id: 2, label: "4.2", title: "Gjenta med while" },
    { id: 3, label: "4.3", title: "Gå gjennom verdier med for" },
    { id: 4, label: "4.4", title: "Rekker av tall med range" },
    { id: 5, label: "4.5", title: "Samle opp et svar" },
    { id: 6, label: "4.6", title: "Fortsett til noe skjer" },
    { id: 7, label: "4.7", title: "Avbryt en løkke" },
    { id: 8, label: "4.8", title: "Løkker i løkker" },
    { id: 9, label: "4.9", title: "Løkker du bør kjenne igjen" },
    { id: 10, label: "4.10", title: "Oppgaver med løkker" },
    { id: 11, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f4"])),
});
