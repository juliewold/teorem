import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 5 i TDT4140: arkitektur og teknologistakk. Den dekker mandag 25. januar kl. 16.15 og torsdag 28. januar
// kl. 14.15 i 2027. Torsdagen er også oppstart av prosjektet, med inndeling i team.
export const LECTURE_F5 = defineLecture({
  key: "f5",
  heading: "Forelesning 5",
  title: "Arkitektur og teknologistakk",
  status: "ready",
  topics: [
    { id: 1, label: "5.1", title: "Arkitektur og design" },
    { id: 2, label: "5.2", title: "Teknologistakk og teknologivalg" },
    { id: 3, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
