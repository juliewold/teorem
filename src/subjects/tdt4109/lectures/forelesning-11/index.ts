import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { PROTECTED_MODULES } from "../../../../services/content/protectedManifest.ts";

// Forelesning 11 i TDT4109. Tittel, status og temaene står her. Komponentene lastes først når siden åpnes, i content.tsx.
// Oversikten står i oversikt.tsx og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F11 = defineLecture({
  key: "f11",
  heading: "Forelesning 11",
  title: "Algoritmer, rekursjon og funksjon som parameter",
  status: "ready",
  topics: [
    { id: 1, label: "11.1", title: "Hva er en algoritme?" },
    { id: 2, label: "11.2", title: "Søk: se på alle eller halver" },
    { id: 3, label: "11.3", title: "Sorter ved å bytte plass" },
    { id: 4, label: "11.4", title: "En funksjon som kaller seg selv" },
    { id: 5, label: "11.5", title: "Rekursjon som gir et svar" },
    { id: 6, label: "11.6", title: "Skriv en rekursiv funksjon" },
    { id: 7, label: "11.7", title: "Når rekursjonen går galt" },
    { id: 8, label: "11.8", title: "Kall som deler seg" },
    { id: 9, label: "11.9", title: "Rekursjon eller løkke?" },
    { id: 10, label: "11.10", title: "En funksjon er en verdi" },
    { id: 11, label: "11.11", title: "Funksjon som parameter" },
    { id: 12, label: "11.12", title: "Undersøk en funksjon punkt for punkt" },
    { id: 13, label: "11.13", title: "lambda og key" },
    { id: 14, label: "11.14", title: "Oppgaver med algoritmer og rekursjon" },
    { id: 15, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("../../../../services/content/protectedModules.ts").then(({ loadProtectedLecture }) => loadProtectedLecture(PROTECTED_MODULES["tdt4109/f11"])),
});
