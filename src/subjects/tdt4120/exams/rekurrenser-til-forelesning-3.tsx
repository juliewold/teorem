// Rekurrensoppgaver fra eksamen, flyttet fra forelesning 1 til forelesning 3 (tema 2, Rekurrenser).
// Registrert i registry.ts (getExamCards). Vises i tema 2 (Rekurrenser) i forelesning 3.
import { SRC_24A } from "./lec1-eksamenskort";
import { SRC_23D, SRC_25D } from "./eksamenKilder";

export const REKURRENS_KORT_FOR_F3 = [
  {
    id: "e25d-14", origin: { kind: "original" }, lecture: 3, theme: 2, year: 2025, term: "15. desember 2025", oppg: 14,
    title: "Eksakt løsning av rekurrens", source: SRC_25D,
    text: [
      "Løs følgende rekurrens eksakt:",
      "T(n) = T(n − 1) + 2n − 1",
      "T(0) = 0",
      "Oppgi svaret uten asymptotisk notasjon. Forklar kort."
    ],
    ownOptions: true,
    options: [{ t: "$n^2$" }, { t: "$n^2$ + n" }, { t: "$n^2$ − n" }, { t: "$2^n$ − 1" }]
  },
  {
    id: "e24a-14", origin: { kind: "original" }, lecture: 3, theme: 2, year: 2024, term: "5. august 2024", oppg: 14,
    title: "Rekurrens med eksponent", source: SRC_24A,
    text: [
      "Løs følgende rekurrens:",
      "$T(n) = T(n-1) \\cdot 2^{2^n}$  (n ≥ 1)",
      "$T(0) = 2$",
      "Oppgi svaret eksakt, dvs. uten asymptotisk notasjon."
    ],
    ownOptions: true,
    options: [{ t: "$2^{2^{n+1} - 1}$" }, { t: "$2^{n^2 + n + 1}$" }, { t: "$2^{2^n + 1}$" }, { t: "$2^{2n + 1} - 1$" }]
  },
  {
    id: "e23d-3a", origin: { kind: "adapted", detail: "Dette er deloppgave a." }, lecture: 3, theme: 2, year: 2023, term: "12. desember 2023", oppg: 3,
    title: "Rekurrensen T(n) = T(n − 1) + n² − (n − 1)²", source: SRC_23D,
    text: ["Løs følgende rekurrens. Oppgi svaret i Θ-notasjon.", "T(n) = T(n − 1) + n² − (n − 1)²"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2)$" }, { t: "$\\Theta(n)$" }, { t: "$\\Theta(n^3)$" }, { t: "$\\Theta(n^2 \\lg n)$" }]
  }
];
