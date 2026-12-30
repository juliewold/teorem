import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 3 i TDT4140: Scrum og Kanban. Den dekker mandag 18. januar kl. 16.15 og torsdag 21. januar kl. 14.15 i 2027.
export const LECTURE_F3 = defineLecture({
  key: "f3",
  heading: "Forelesning 3",
  title: "Scrum og Kanban",
  status: "ready",
  topics: [
    { id: 1, label: "3.1", title: "Scrum: roller og produktkø" },
    { id: 2, label: "3.2", title: "Sprint, daglige møter og retrospektiv" },
    { id: 3, label: "3.3", title: "Kanban og forholdet til Scrum" },
    { id: 4, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
