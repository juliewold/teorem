// @ts-nocheck: migrert fra artifacten og ikke typet ennå.
// Rekurrensoppgaver fra eksamen. Flyttes til forelesning 3 når den gjennomgås (se docs/tdt4120-kvalitetssikring.md).
// Ligger ikke i EXAM_CARDS, så de vises ikke før de er flyttet. Feltet lecture er 3, og theme må settes når F3 gjennomgås.
import { SRC_23D, SRC_24A, SRC_25D } from "./lec1-eksamenskort";

export const REKURRENS_KORT_FOR_F3 = [
  {
    id: "e25d-14", lecture: 3, theme: 4, year: 2025, term: "15. desember 2025", oppg: 14,
    title: "Eksakt løsning av rekurrens", source: SRC_25D,
    text: ["Løs følgende rekurrens eksakt:", "T(n) = T(n − 1) + 2n − 1,  T(0) = 0", "Oppgi svaret uten asymptotisk notasjon. Forklar kort."],
    ownOptions: true,
    options: [{ t: "$n^2$", ok: true }, { t: "$n^2$ + n", ok: false }, { t: "$n^2$ − n", ok: false }, { t: "$2^n$ − 1", ok: false }],
    vis: { type: "table", head: ["n", "T(n)", "sjekk"], rows: [["0", "0", "0 = 0²"], ["1", "1", "1 = 1²"], ["2", "4", "4 = 2²"], ["3", "9", "9 = 3²"]], hl: 3 },
    steps: [
      "Første verdier: $T(1) = 1$, $T(2) = 3 + 1 = 4$, $T(3) = 5 + 4 = 9$.",
      "Rekursjonen legger til et oddetall hver gang: $T(n) = 1 + 3 + 5 + \\ldots + (2n - 1)$.",
      "Summen av de $n$ første oddetallene: $\\sum_{i=1}^{n} (2i - 1) = 2 \\cdot \\frac{n(n+1)}{2} - n = n^2$.",
      "Sjekk: $T(2) = 4 = 2^2$, og $T(3) = 9 = 3^2$."
    ],
    thinking: ["Rekurrensen legger til et oddetall hver gang. Skriv det ut for små n før du løser det.", "Test svaret på n = 1 og n = 2."],
    traps: [
      { t: "$n^2$ + n", why: "Du har glemt at −n-leddet trekker fra. Sjekk: T(1) = 1, ikke 2." },
      { t: "$n^2$ − n", why: "Med n = 1 gir n² − n = 0, men T(1) = 1." },
      { t: "$2^n$ − 1", why: "Dette er summen av toerpotenser. Her legger vi til oddetall. Med n = 2 er T(2) = 4, ikke 3." }
    ],
    answer: "Rekurrensen gir summen av de [[teal:n]] første oddetallene, og den er [[green:$n^2$]]."
  },
  {
    id: "e24a-14", lecture: 3, theme: 4, year: 2024, term: "5. august 2024", oppg: 14,
    title: "Rekurrens med eksponent", source: SRC_24A,
    text: ["Løs følgende rekurrens:", "T(n) = T(n − 1) · 2^(2^n)  (n ≥ 1),   T(0) = 2", "Oppgi svaret eksakt, dvs. uten asymptotisk notasjon.", "Merk: i tekstfilen står faktoren som 2²ⁿ. Her leses den som 2^(2^n), som er det løsningsforslaget bruker."],
    ownOptions: true,
    options: [{ t: "2^(2^(n+1) − 1)", ok: true }, { t: "2^($n^2$ + n + 1)", ok: false }, { t: "2^(2^n + 1)", ok: false }, { t: "2^(2n + 1) − 1", ok: false }],
    vis: { type: "table", head: ["n", "T(n) = 2^(eksponent)", "eksponent"], rows: [["0", "2", "1"], ["1", "2 · 2² = 2³", "3"], ["2", "2³ · 2⁴ = 2⁷", "7"], ["3", "2⁷ · 2⁸ = 2¹⁵", "15"]], hl: 2 },
    steps: [
      "Setter inn én gang: $T(n) = T(n-1) \\cdot 2^{2^n}$.",
      "Setter inn én gang til: $T(n) = T(n-2) \\cdot 2^{2^{n-1}} \\cdot 2^{2^n}$.",
      "Fortsetter til grunntilfellet. Eksponenten blir $1 + (2^1 + 2^2 + \\ldots + 2^n)$.",
      "Summen av toerpotenser: $2^1 + \\ldots + 2^n = 2^{n+1} - 2$. Eksponenten blir $2^{n+1} - 1$.",
      "Svar: $T(n) = 2^{2^{n+1} - 1}$."
    ],
    thinking: ["Skriv ut de første verdiene og se hva eksponenten blir.", "Summen av toerpotenser er 2^(n+1) − 1. Det er samme mønster som i oppgave 13."],
    traps: [
      { t: "2^($n^2$ + n + 1)", why: "Du har lest faktoren som 2^(2n) i stedet for 2^(2^n). Sjekk med n = 2: da gir feil formel T(2) = 2⁷, men T(3) blir feil." },
      { t: "2^(2^n + 1)", why: "Dette gir T(0) = 2², ikke 2. Sjekk alltid grunntilfellet." },
      { t: "2^(2n + 1) − 1", why: "Dette er en annen summe. Her er eksponentene 2ⁱ, ikke i." }
    ],
    answer: "T(n) = [[green:2^($2^(n+1)$ − 1)]]. Eksponenten er summen 1 + 2 + 4 + … + $2^n$, som er $2^(n+1)$ − 1."
  },
  {
    id: "e23d-3a", lecture: 3, theme: 4, year: 2023, term: "12. desember 2023", oppg: 3,
    title: "Teleskoperende rekurrens", source: SRC_23D,
    text: ["Løs følgende rekurrens. Oppgi svaret i Θ-notasjon.", "T(n) = T(n − 1) + n² − (n − 1)²"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2)$", ok: true }, { t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n^3)$", ok: false }, { t: "$\\Theta(n^2 \\lg n)$", ok: false }],
    vis: { type: "table", head: ["ledd", "n² − (n−1)²", "sum så langt"], rows: [["n", "2n − 1", "2n − 1"], ["n−1", "2n − 3", "4n − 4"], ["n−2", "2n − 5", "…"], ["…", "…", "n²"]], hl: 3 },
    steps: [
      "Hvert ledd $n^2 - (n-1)^2$ er et teleskopledd: mellomleddene forsvinner.",
      "$T(n) = n^2 - (n-1)^2 + (n-1)^2 - (n-2)^2 + \\ldots + T(0)$",
      "Etter at mellomleddene er borte: $T(n) = n^2 + T(0)$.",
      "Siden $T(0)$ er en konstant, er $T(n) = \\Theta(n^2)$."
    ],
    thinking: ["Rekn ut ett ledd først. Det blir lineært, og summen av lineære ledd gir en kvadrat.", "Skriv de første leddene ut og se hva som forsvinner."],
    traps: [
      { t: "$\\Theta(n)$", why: "Du har bare sett på ett ledd. Summen av leddene gir n², ikke n." },
      { t: "$\\Theta(n^3)$", why: "Du har forvekslet med summen av alle n² ledd. Men teleskopleddene gir bare n²." },
      { t: "$\\Theta(n^2 \\lg n)$", why: "Det er ikke noen logaritme her. Teleskopsummen er algebraisk." }
    ],
    answer: "Teleskopsummen gir [[green:T(n) = $n^2$ + T(0)]], så T(n) = [[green:$\\Theta(n^2)$]]."
  }
];
