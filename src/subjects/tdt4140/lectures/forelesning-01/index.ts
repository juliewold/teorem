import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 1 i TDT4140: produkt, prosess og smidige prinsipper. Den dekker øktene i uke 2 (mandag 11. januar kl. 14.15
// og 16.15, og torsdag 14. januar kl. 14.15) i 2027. Tema 1.3 om teamarbeid forbereder inndelingen i team 28. januar.
// Tittel, status og temaene står her. Komponentene lastes når siden åpnes.
export const LECTURE_F1 = defineLecture({
  key: "f1",
  heading: "Forelesning 1",
  title: "Produkt, prosess og smidige prinsipper",
  status: "ready",
  topics: [
    { id: 1, label: "1.1", title: "Produkt og prosess" },
    { id: 2, label: "1.2", title: "Smidige prinsipper" },
    { id: 3, label: "1.3", title: "Teamarbeid og tilpasset prosess" },
    { id: 4, label: "", title: "Oppsummering og prøv selv" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
