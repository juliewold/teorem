// @ts-nocheck: migrert og ikke typet ennå, som resten av eksamenskortene.
// Øvingsoppgaver 3 (Splitt og hersk), med oppgavetekst, kodeblokker og alternativer lest visuelt fra
// INGInious-PDF-en for sandkassen (arkivert, 28.10.2026), og fasit fra løsningsforslaget lf-03.
// Vises i egen øvingsside i forelesning 3.
// Oppgave 2–3, 5–8, 10 og 13–20 ligger her. Oppgave 4, 12, 21 og 22 ligger i lec3-eksamenskort.tsx.
// Oppgave 9 og 11 er Python-kodeoppgaver som testes i INGInious, og er ikke med her.
// Oppgave 23 har ingen offisiell fasit, og oppgave 24 er ekstraoppgaver.
import { xc } from "./lec3-eksamenskort";
import { SRC_O3 } from "./eksamenKilder";

export const OVING_KORT_FOR_F3 = [
  {
    id: "o3-10", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 10, year: 2026, term: "øving 3", support: false,
    title: "Substitusjonsmetoden: hvilke algoritmer er Ω(n³)?", source: SRC_O3,
    text: ["Du har fire algoritmer, A₁, A₂, A₃ og A₄, som hver har kjøretid bestemt av funksjonene T₁(n), T₂(n), T₃(n) og T₄(n). Du ønsker å teste om kjøretiden til hver av de fire algoritmene er $\\Omega(n^3)$ ved hjelp av substitusjonsmetoden. Du forutsetter for hver av dem at den induktive hypotesen $T_i(n) \\ge c \\cdot n^3$ stemmer.", "Etter å ha gjennomført substitusjonsmetoden for hver av funksjonene får du resultatene:", "$T_1(n) \\ge c \\cdot n^3 - 5n^2$", "$T_2(n) \\ge c \\cdot n^4 + 5n^2$", "$T_3(n) \\ge c \\cdot n^3 + n$", "$T_4(n) \\ge c \\cdot n^3 - 1$", "Hvilke av algoritmene har du greid å bevise at har kjøretid $\\Omega(n^3)$? Anta at grunntilfellene i den matematiske induksjonen også stemmer."],
    note: "Flere svar kan være riktige.",
    multi: true,
    options: [
      { t: "A₃" },
      { t: "A₁" },
      { t: "A₄" },
      { t: "A₂" }
    ]
  },
  {
    id: "o3-2", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 2, year: 2026, term: "øving 3", support: false,
    title: "Sorteringsalgoritmer: hvilken funksjon er byttet ut?", source: SRC_O3,
    text: ["Hvilken funksjon er byttet ut med UNKNOWN her?"],
    code: ["QUICKSORT(A, p, r)", "1  if p < r", "2    q = UNKNOWN(A, p, r)", "3    QUICKSORT(A, p, q − 1)", "4    QUICKSORT(A, q + 1, r)"],
    note: "Velg ett svar.",
    options: [
      { t: "PARTITION" },
      { t: "MERGE" },
      { t: "QUICKSORT" },
      { t: "INSERTION-SORT" }
    ]
  },
  {
    id: "o3-3", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 3, year: 2026, term: "øving 3", support: false,
    title: "Quicksort og Merge-Sort: når gjøres sorteringsarbeidet?", source: SRC_O3,
    text: ["Denne oppgaven handler om QUICKSORT og MERGE-SORT. Med «sorteringsarbeid» menes her den faktiske flyttingen av tall som en sorteringsalgoritme gjør. Hvilket av følgende alternativ er sant?"],
    note: "Velg ett svar.",
    options: [
      { t: "MERGE-SORT gjør sorteringsarbeidet før det rekursive kallet, mens QUICKSORT gjør det etterpå." },
      { t: "Begge algoritmene gjør sorteringsarbeidet etter det rekursive kallet." },
      { t: "QUICKSORT gjør sorteringsarbeidet før det rekursive kallet, mens MERGE-SORT gjør det etterpå." },
      { t: "Begge algoritmene gjør sorteringsarbeidet før det rekursive kallet." }
    ]
  },
  {
    id: "o3-5", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 5, year: 2026, term: "øving 3", support: false,
    title: "MERGE på et konkret eksempel", source: SRC_O3,
    text: ["La A = ⟨1, 8, 3, 4, 1, 2, 7, 6, 8⟩. Hva er A etter å ha kjørt MERGE(A, 3, 4, 7)?"],
    note: "Velg ett svar.",
    options: [
      { t: "⟨1, 8, 3, 1, 2, 4, 7, 6, 8⟩" },
      { t: "⟨1, 8, 1, 2, 3, 4, 7, 6, 8⟩" },
      { t: "⟨1, 8, 1, 2, 3, 4, 6, 7, 8⟩" },
      { t: "⟨1, 1, 2, 3, 4, 6, 7, 8, 8⟩" }
    ]
  },
  {
    id: "o3-6", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 6, year: 2026, term: "øving 3", support: false,
    title: "Quicksort på sortert og synkende tabell", source: SRC_O3,
    text: ["La A være en tabell sortert i stigende rekkefølge, og B en tabell sortert i synkende rekkefølge. Hvilken påstand stemmer da om kjøretiden til QUICKSORT?"],
    note: "Velg ett svar.",
    options: [
      { t: "Begge har kjøretid $\\Theta(n^2)$." },
      { t: "Begge har kjøretid $\\Theta(n\\lg n)$." },
      { t: "Kjøretiden for A er $\\Theta(n^2)$, og for B er kjøretiden $\\Theta(n\\lg n)$." },
      { t: "Kjøretiden for B er $\\Theta(n^2)$, og for A er kjøretiden $\\Theta(n\\lg n)$." }
    ]
  },
  {
    id: "o3-7", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 7, year: 2026, term: "øving 3", support: false,
    title: "Quicksort og Merge-Sort: hvilke alternativ er korrekt?", source: SRC_O3,
    text: ["Hvilke alternativ under er korrekt?", "Det finnes mange varianter av MERGE-SORT og QUICKSORT. Bruk beskrivelsen av algoritmene fra pensum/CLRS."],
    note: "Krysser av ett eller flere alternativ.",
    multi: true,
    options: [
      { t: "QUICKSORT sorterer på stedet (in place)." },
      { t: "QUICKSORT har en kjøretid på $\\Theta(n\\lg n)$ i verste tilfelle." },
      { t: "MERGE-SORT sorterer på stedet (in place)." },
      { t: "MERGE-SORT kan få $\\Theta(n^2)$ kjøretid hvis tabellen allerede er sortert." }
    ]
  },
  {
    id: "o3-8", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 8, year: 2026, term: "øving 3", support: false,
    title: "Randomized-Quicksort: hvilke utsagn stemmer?", source: SRC_O3,
    text: ["Hvilke av følgende utsagn om RANDOMIZED-QUICKSORT stemmer?"],
    note: "Krysser av ett eller flere alternativ.",
    multi: true,
    options: [
      { t: "Splittelementet (pivot) velges alltid som midterste element for å få en jevn partisjon." },
      { t: "RANDOMIZED-QUICKSORT har en kjøretid på $O(n\\lg n)$ i verste tilfelle." },
      { t: "En sortert tabell vil ikke alltid ha kjøretid $\\Theta(n^2)$." },
      { t: "Når vi har valgt splittelement (pivot), bytter det plass med det første elementet i tabellen." }
    ]
  },
  {
    id: "o3-13", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 13, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet: T(n) = 64T(n/4) + 3n³ + 7n", source: SRC_O3,
    text: ["La $T(n) = 64 \\cdot T(n/4) + 3n^3 + 7n$ være en algoritmisk rekurrens. Hva blir $T(n)$?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n^3\\lg n)$" },
      { t: "$\\Theta(n^3)$" },
      { t: "$\\Theta(n^4)$" },
      { t: "$\\Theta(n^4\\lg n)$" }
    ]
  },
  {
    id: "o3-14", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 14, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet med √n lg n", source: SRC_O3,
    text: ["Denne oppgaven er basert på en eksamensoppgave.", "La $T(n) = 3 \\cdot T(n/9) + \\Theta(\\sqrt{n}\\lg n)$ være en algoritmisk rekurrens. Hva blir $T(n)$?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n\\lg^2 n)$" },
      { t: "$\\Theta(\\lg^2 n)$" },
      { t: "$\\Theta(\\sqrt{n}\\lg n)$" },
      { t: "$\\Theta(\\sqrt{n}\\lg^2 n)$" },
      { t: "$\\Theta(\\lg n)$" },
      { t: "$\\Theta(n\\lg n)$" }
    ]
  },
  {
    id: "o3-15", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 15, year: 2026, term: "øving 3", support: false,
    title: "Function-A og Function-B: kjøretid", source: SRC_O3,
    text: ["Funksjonen FUNCTION-C under har kjøretid $\\Theta(\\sqrt{n})$. Hva blir kjøretiden til funksjonen FUNCTION-A, som funksjon av $n$?"],
    code: ["FUNCTION-A(n)", "1  FUNCTION-C(n)", "2  if n > 1", "3    FUNCTION-A(n/3)", "4    FUNCTION-B(n)", " ", "FUNCTION-B(n)", "1  FUNCTION-C(n)", "2  if n > 1", "3    FUNCTION-A(n/3)"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(\\lg n)$" },
      { t: "$\\Theta(n^{\\log_3 2})$" },
      { t: "$\\Theta(n\\lg n)$" },
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(n^2)$" }
    ]
  },
  {
    id: "o3-16", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 16, year: 2026, term: "øving 3", support: false,
    title: "Kjøretid for FUNCTION-D", source: SRC_O3,
    text: ["Hva blir kjøretiden til funksjonen FUNCTION-D, som funksjon av $n$?"],
    code: ["FUNCTION-D(n)", "1  if n > 42", "2    FUNCTION-D(n − 42)", "3    FUNCTION-D(42)"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(\\lg n)$" },
      { t: "$\\Theta(1)$" },
      { t: "Den vil aldri stoppe" },
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(n\\lg n)$" }
    ]
  },
  {
    id: "o3-17", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 17, year: 2026, term: "øving 3", support: false,
    title: "Dobbel løkke og 36 kall", source: SRC_O3,
    text: ["Hva blir kjøretiden til funksjonen FUNCTION-E, som funksjon av $n$? Anta at PRINT tar konstant tid."],
    code: ["FUNCTION-E(n)", "1  for i = 1 to n", "2    for j = i + 1 to n", "3      PRINT(“Algdat ruler!”)", "4  if n > 1", "5    for i = 1 to 36", "6      FUNCTION-E(n/6)"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(n\\lg n)$" },
      { t: "$\\Theta(1)$" },
      { t: "$\\Theta(\\lg n)$" },
      { t: "$\\Theta(\\sqrt[5]{n^6}\\lg n)$" },
      { t: "$\\Theta(n^2\\lg n)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$\\Theta(n^3)$" }
    ]
  },
  {
    id: "o3-18", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 18, year: 2026, term: "øving 3", support: false,
    title: "Fire kall på nesten halve størrelsen", source: SRC_O3,
    text: ["Denne oppgaven er vanskelig. Fortvil ikke om du ikke får den til.", "Funksjonen FUNCTION-G under utfører $k^2$ operasjoner når den kalles med argument $k$. Hva blir kjøretiden til funksjonen FUNCTION-F, som funksjon av $n$?"],
    code: ["FUNCTION-F(n)", "1  FUNCTION-G(n/6)", "2  if n > 1", "3    FUNCTION-F(n/2)", "4    FUNCTION-F(n/2 − 1)", "5    FUNCTION-F(n/2 − 2)", "6    FUNCTION-F(n/2 − 3)"],
    note: "Velg ett svar. Oppgaven er vanskelig.",
    options: [
      { t: "$\\Theta(\\lg n)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$\\Theta(n\\lg n)$" },
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(n^2\\lg n)$" }
    ]
  },
  {
    id: "o3-19", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 19, year: 2026, term: "øving 3", support: false,
    title: "Høyden på rekursjonstreet", source: SRC_O3,
    text: ["La $T(n) = T(n/10) + T(n/5) + T(n/\\pi) + n^3$ være en algoritmisk rekurrens, der $T(1) = 1$. Hva er høyden på rekursjonstreet?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(n\\lg n)$" },
      { t: "$\\Omega(n^3)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$\\Theta(n^3)$" },
      { t: "$\\Theta(\\lg n)$" }
    ]
  },
  {
    id: "o3-20", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 20, year: 2026, term: "øving 3", support: false,
    title: "Høyden på rekursjonstreet: T(n) = 4T(√n) + n³", source: SRC_O3,
    text: ["La $T(n) = 4\\,T(\\lfloor\\sqrt{n}\\rfloor) + n^3$ være en algoritmisk rekurrens, der $T(2) = 1$. Hva er høyden på rekursjonstreet?"],
    note: "Velg ett svar. Løsningsforslaget bruker variabelskifte, som ikke er pensum. Kortet bruker en løsning uten variabelskifte.",
    options: [
      { t: "$\\Theta(\\sqrt{n})$" },
      { t: "$\\Theta(\\lg\\lg n)$" },
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(\\lg n)$" }
    ]
  }
];
