import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 2 i TDT4140: kravarbeid. Den dekker torsdag 14. januar kl. 16.15 og mandag 18. januar kl. 14.15 i 2027.
// Tittel, status og temaene står her. Komponentene lastes når siden åpnes.
export const LECTURE_F2 = defineLecture({
  key: "f2",
  heading: "Forelesning 2",
  title: "Kravarbeid",
  status: "ready",
  topics: [
    { id: 1, label: "2.1", title: "Krav og behov" },
    { id: 2, label: "2.2", title: "Brukerhistorier" },
    { id: 3, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
