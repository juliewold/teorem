// Læringsmålene for forelesning 4. Kilden er læringsmål 4 på Canvas for TDT4140 vår 2027 (kvalitet i programvare) og pensumlisten.
// Kunnskapsmerkene er Teorems vurdering, se merknaden i forelesning 1.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

export const LAERINGSMAL_F4: Laeringsmal[] = [
  {
    kode: "4.1",
    tekst: "Forklare hva testing skal vise, og hvilke metoder som finner defekter tidlig og sent.",
    temaer: [1],
    kilder: ["Læringsmål 4 på Canvas", "Crispin og Gregory, Agile Testing, kap. 6 og 10", "Artikkel 7"],
    kunnskap: "maa",
  },
  {
    kode: "4.2",
    tekst: "Forklare hvordan parprogrammering og testdrevet utvikling påvirker kvaliteten i teamet.",
    temaer: [2],
    kilder: ["Læringsmål 4 på Canvas", "Kniberg, Scrum and XP from the Trenches, part thirteen og fourteen", "Parprogrammering og testdrevet utvikling (lenker på Canvas)"],
    kunnskap: "grunn",
  },
];
