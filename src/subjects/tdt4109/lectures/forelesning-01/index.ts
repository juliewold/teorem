import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 1 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F1 = defineLecture({
  key: "f1",
  heading: "Forelesning 1",
  title: "Verdier, typer og variabler",
  status: "ready",
  topics: [
    { id: 1, label: "1.1", title: "Slik kjører Python et program" },
    { id: 2, label: "1.2", title: "Verdier og typer" },
    { id: 3, label: "1.3", title: "Regneoperatorene" },
    { id: 4, label: "1.4", title: "Rekkefølgen i et uttrykk" },
    { id: 5, label: "1.5", title: "Variabler" },
    { id: 6, label: "1.6", title: "Når typer møtes" },
    { id: 7, label: "1.7", title: "Fra én type til en annen" },
    { id: 8, label: "1.8", title: "Følg koden for hånd" },
    { id: 9, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f1"])),
});
