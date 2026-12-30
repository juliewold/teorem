import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 4 i TDT4140: programvarekvalitet. Den dekker torsdag 21. januar kl. 16.15 og mandag 25. januar kl. 14.15 i 2027.
export const LECTURE_F4 = defineLecture({
  key: "f4",
  heading: "Forelesning 4",
  title: "Programvarekvalitet",
  status: "ready",
  topics: [
    { id: 1, label: "4.1", title: "Testing og defekter" },
    { id: 2, label: "4.2", title: "Parprogrammering, testdrevet utvikling og software teaming" },
    { id: 3, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
