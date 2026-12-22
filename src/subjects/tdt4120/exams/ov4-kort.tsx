import { SRC_O4 } from "./eksamenKilder";
// @ts-nocheck: migrert og ikke typet ennå, som resten av eksamenskortene.
// Øvingsoppgaver 4 (Rangering i lineær tid), med løsning fra løsningsforslaget lf-04. Vises i egen øvingsside i forelesning 4.
// Oppgavene er omformulert fra INGInious-sandkassen. Oppgave 11, 17, 19 (kode), 21–23 (datastrukturer og CLRS uten løsning) er utelatt.

export const OVING_KORT_FOR_F4 = [
  {
    id: "o4-2", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 2, year: 2026, term: "øving 4", support: false,
    title: "Hva betyr stabil sortering?", source: SRC_O4,
    text: ["Hvilken definisjon av en stabil sorteringsalgoritme er riktig?"],
    note: "Velg ett svar.",
    options: [
      { t: "Like verdier i den sorterte tabellen står i samme rekkefølge som i den usorterte tabellen." },
      { t: "Algoritmen bruker bare konstant ekstra minne." },
      { t: "Algoritmen bruker ingen sammenligninger." },
      { t: "Algoritmen har alltid kjøretid $\\Theta(n\\lg n)$." }
    ]
  },
  {
    id: "o4-5", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 5, year: 2026, term: "øving 4", support: false,
    title: "Sorteringsgrensen for en vilkårlig algoritme", source: SRC_O4,
    text: ["La S være en vilkårlig sammenligningsbasert sorteringsalgoritme. Hvilket uttrykk er den mest nøyaktige beskrivelsen av kjøretiden til S i verste tilfelle, uten å vite noe mer om S?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Omega(n\\lg n)$" },
      { t: "$\\mathcal{O}(n\\lg n)$" },
      { t: "$\\Theta(n\\lg n)$" },
      { t: "$\\Theta(n)$" }
    ]
  },
  {
    id: "o4-7", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 7, year: 2026, term: "øving 4", support: false,
    title: "Detektiv Smartnes og 14 personer", source: SRC_O4,
    text: ["14 personer sitter rundt et bord. Detektiven vil finne ut hvem som sitter hvor, og stiller bare flervalgsspørsmål med 4 svaralternativer. Hvert spørsmål gir ett svar. Hvor mange spørsmål må hun minst stille i verste tilfelle?"],
    note: "Velg det mest presise svaret.",
    options: [
      { t: "Maks 14" },
      { t: "Minst 4" },
      { t: "Minst 19" },
      { t: "Maks 91" }
    ]
  },
  {
    id: "o4-9", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 9, year: 2026, term: "øving 4", support: false,
    title: "Bucket-Sort med 512 bøtter", source: SRC_O4,
    text: ["Bucket-Sort endres til å bruke 512 bøtter i stedet for n bøtter, og subrutinen er fortsatt Insertion-Sort. Hva blir den gjennomsnittlige kjøretiden?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\mathcal{O}(n^2)$" },
      { t: "$\\mathcal{O}(n)$" },
      { t: "$\\mathcal{O}(n/512)$" },
      { t: "$\\mathcal{O}(n\\lg n)$" }
    ]
  },
  {
    id: "o4-12", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 12, year: 2026, term: "øving 4", support: false,
    title: "Median i verste tilfelle", source: SRC_O4,
    text: ["Hvilket utsagn om kjøretiden i verste tilfelle for algoritmer som finner medianen i en tabell stemmer?"],
    note: "Velg ett svar.",
    options: [
      { t: "Det er mulig å oppnå $\\mathcal{O}(n)$ i verste tilfelle, for både tabeller med odde og partall lengde." },
      { t: "Det er generelt ikke mulig å bli bedre enn $\\mathcal{O}(n\\lg n)$ i verste tilfelle." },
      { t: "Det er mulig med $\\mathcal{O}(n)$ bare for tabeller med oddetall lengde." },
      { t: "Det er mulig med $\\mathcal{O}(n)$ bare for tabeller med partall lengde." }
    ]
  },
  {
    id: "o4-14", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 14, year: 2026, term: "øving 4", support: false,
    title: "Nesten sortert tabell", source: SRC_O4,
    text: ["Du skal sortere en tabell som er sortert, bortsett fra at to elementer har byttet plass med hverandre. Hvilken sorteringsalgoritme er mest effektiv her?"],
    note: "Velg ett svar.",
    options: [
      { t: "MERGE-SORT" },
      { t: "BUCKET-SORT" },
      { t: "COUNTING-SORT" },
      { t: "INSERTION-SORT" }
    ]
  },
  {
    id: "o4-15", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 15, year: 2026, term: "øving 4", support: false,
    title: "Sortere brukernavn", source: SRC_O4,
    text: ["Du skal sortere en tabell av brukernavn. Hvert brukernavn består av mellom 5 og 8 bokstaver. Hvilken sorteringsalgoritme er mest effektiv?"],
    note: "Velg ett svar.",
    options: [
      { t: "RADIX-SORT med COUNTING-SORT som subrutine" },
      { t: "COUNTING-SORT" },
      { t: "INSERTION-SORT" },
      { t: "BUCKET-SORT" }
    ]
  },
  {
    id: "o4-16", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 16, year: 2026, term: "øving 4", support: false,
    title: "Radix-Sort eller Counting-Sort?", source: SRC_O4,
    text: ["Gitt en tabell med heltall i intervallet [0, k]. Når ønsker man å bruke Radix-Sort med Counting-Sort som subrutine i stedet for Counting-Sort alene?"],
    note: "Velg ett svar.",
    options: [
      { t: "Når $n \\ll k$ (n mye mindre enn k)" },
      { t: "Når $n \\gg k$ (n mye større enn k)" },
      { t: "Du vil aldri velge Radix-Sort." },
      { t: "Du vil alltid velge Radix-Sort." }
    ]
  },
  {
    id: "o4-20", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 20, year: 2026, term: "øving 4", support: false,
    title: "Sortere heltall fra 0 til n³ − 1 i lineær tid", source: SRC_O4,
    text: ["La A = ⟨a₁, …, aₙ⟩ være en tabell der hvert aᵢ er et heltall med 0 ≤ aᵢ ≤ n³ − 1. Finn en sorteringsalgoritme S med verste tilfelle $\\mathcal{O}(n)$, og vis kjøretiden."],
    note: "Velg ett svar. Hint: skriv tallene med base n.",
    options: [
      { t: "Skriv tallene i base n, og bruk Radix-Sort med Counting-Sort som subrutine. Gjør om tilbake til vanlig base etterpå." },
      { t: "Bruk Counting-Sort direkte på tallene." },
      { t: "Bruk Merge-Sort." },
      { t: "Bruk Bucket-Sort med n bøtter." }
    ]
  }
];
