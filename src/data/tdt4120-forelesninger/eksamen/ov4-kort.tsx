// @ts-nocheck: migrert og ikke typet ennå, som resten av eksamenskortene.
// Øvingsoppgaver 4 (Rangering i lineær tid), med løsning fra løsningsforslaget lf-04. Vises i egen øvingsside i forelesning 4.
// Oppgavene er omformulert fra INGInious-sandkassen. Oppgave 11, 17, 19 (kode), 21–23 (datastrukturer og CLRS uten løsning) er utelatt.
import { SRC_O4 } from "./lec4-kort";

export const OVING_KORT_FOR_F4 = [
  {
    id: "o4-2", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 2, year: 2026, term: "øving 4", support: false,
    title: "Hva betyr stabil sortering?", source: SRC_O4,
    text: ["Hvilken definisjon av en stabil sorteringsalgoritme er riktig?"],
    note: "Velg ett svar.",
    options: [
      { t: "Like verdier i den sorterte tabellen står i samme rekkefølge som i den usorterte tabellen.", ok: true },
      { t: "Algoritmen bruker bare konstant ekstra minne.", ok: false },
      { t: "Algoritmen bruker ingen sammenligninger.", ok: false },
      { t: "Algoritmen har alltid kjøretid $\\Theta(n\\lg n)$.", ok: false }
    ],
    steps: [
      "Stabilitet handler om like nøkler, ikke om minne eller sammenligninger.",
      "Hvis (3, 4) står før (3, 2) i input, må (3, 4) fortsatt stå før (3, 2) i output."
    ],
    answer: "[[green:Det første alternativet.]] Det er definisjonen av stabil sortering."
  },
  {
    id: "o4-5", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 5, year: 2026, term: "øving 4", support: false,
    title: "Sorteringsgrensen for en vilkårlig algoritme", source: SRC_O4,
    text: ["La S være en vilkårlig sammenligningsbasert sorteringsalgoritme. Hvilket uttrykk er den mest nøyaktige beskrivelsen av kjøretiden til S i verste tilfelle, uten å vite noe mer om S?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Omega(n\\lg n)$", ok: true },
      { t: "$\\mathcal{O}(n\\lg n)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(n)$", ok: false }
    ],
    steps: [
      "Alle sammenligningsbaserte sorteringer har verste tilfelle $\\Omega(n\\lg n)$. Det er sorteringsgrensen.",
      "Om vi ikke vet noe mer om S, kan vi ikke si mer enn at den er minst $\\Omega(n\\lg n)$. Den kan være verre, men ikke bedre.",
      "$\\Theta(n\\lg n)$ ville krevd at vi også kjente en øvre grense, og det vet vi ikke."
    ],
    answer: "[[green:$\\Omega(n\\lg n)$.]] Den nedre grensen gjelder alle sammenligningsbaserte sorteringer."
  },
  {
    id: "o4-7", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 7, year: 2026, term: "øving 4", support: false,
    title: "Detektiv Smartnes og 14 personer", source: SRC_O4,
    text: ["14 personer sitter rundt et bord. Detektiven vil finne ut hvem som sitter hvor, og stiller bare flervalgsspørsmål med 4 svaralternativer. Hvert spørsmål gir ett svar. Hvor mange spørsmål må hun minst stille i verste tilfelle?"],
    note: "Velg det mest presise svaret.",
    options: [
      { t: "Maks 14", ok: false },
      { t: "Minst 4", ok: false },
      { t: "Minst 19", ok: true },
      { t: "Maks 91", ok: false }
    ],
    steps: [
      "Det finnes 14! mulige plasseringer. Vi må skille alle sammen, til bare én er igjen.",
      "Hvert spørsmål har 4 svar, så det deler mengden i 4. Etter k spørsmål er det igjen høyst $(\\frac{1}{4})^k \\cdot 14!$ mulige plasseringer.",
      "Vi trenger $4^k \\ge 14!$, altså $k \\ge \\log_4 14! \\approx 18{,}17$. Siden k er et heltall, er $k = 19$."
    ],
    thinking: ["Samme argument som beslutningstreet, men med fire svar per spørsmål i stedet for to."],
    traps: [{ t: "Maks 14", why: "Det er antall personer, ikke antall spørsmål. Vi må skille 14! plasseringer." }],
    answer: "[[green:Minst 19.]] Det er $\\lceil \\log_4 14! \\rceil = 19$ i verste tilfelle."
  },
  {
    id: "o4-9", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 9, year: 2026, term: "øving 4", support: false,
    title: "Bucket-Sort med 512 bøtter", source: SRC_O4,
    text: ["Bucket-Sort endres til å bruke 512 bøtter i stedet for n bøtter, og subrutinen er fortsatt Insertion-Sort. Hva blir den gjennomsnittlige kjøretiden?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\mathcal{O}(n^2)$", ok: true },
      { t: "$\\mathcal{O}(n)$", ok: false },
      { t: "$\\mathcal{O}(n/512)$", ok: false },
      { t: "$\\mathcal{O}(n\\lg n)$", ok: false }
    ],
    steps: [
      "Med 512 bøtter får hver bøtte i snitt $n / 512$ elementer.",
      "Når n blir stor, er $n / 512$ fortsatt et voksende tall. Konstanten 512 endrer ikke asymptotikken.",
      "Insertion-Sort bruker i gjennomsnitt $\\Theta(m^2)$ på en bøtte med m elementer. Med $m = \\Theta(n)$ blir det $\\mathcal{O}(n^2)$ totalt."
    ],
    answer: "[[green:$\\mathcal{O}(n^2)$.]] Fordi hver bøtte har $\\Theta(n)$ elementer, og Insertion-Sort er $\\Theta(n^2)$ i snitt."
  },
  {
    id: "o4-12", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 12, year: 2026, term: "øving 4", support: false,
    title: "Median i verste tilfelle", source: SRC_O4,
    text: ["Hvilket utsagn om kjøretiden i verste tilfelle for algoritmer som finner medianen i en tabell stemmer?"],
    note: "Velg ett svar.",
    options: [
      { t: "Det er mulig å oppnå $\\mathcal{O}(n)$ i verste tilfelle, for både tabeller med odde og partall lengde.", ok: true },
      { t: "Det er generelt ikke mulig å bli bedre enn $\\mathcal{O}(n\\lg n)$ i verste tilfelle.", ok: false },
      { t: "Det er mulig med $\\mathcal{O}(n)$ bare for tabeller med oddetall lengde.", ok: false },
      { t: "Det er mulig med $\\mathcal{O}(n)$ bare for tabeller med partall lengde.", ok: false }
    ],
    steps: [
      "Medianen er det i-te minste elementet for i = ⌈n/2⌉, eller de to midterste for partall. Begge er konstant mange kall til Select.",
      "Select finner det i-te minste i $\\mathcal{O}(n)$ i verste tilfelle. To kall gir fortsatt $\\mathcal{O}(n)$."
    ],
    answer: "[[green:Det første alternativet.]] Select gir lineær verste tilfelle, uansett lengde."
  },
  {
    id: "o4-14", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 14, year: 2026, term: "øving 4", support: false,
    title: "Nesten sortert tabell", source: SRC_O4,
    text: ["Du skal sortere en tabell som er sortert, bortsett fra at to elementer har byttet plass med hverandre. Hvilken sorteringsalgoritme er mest effektiv her?"],
    note: "Velg ett svar.",
    options: [
      { t: "MERGE-SORT", ok: false },
      { t: "BUCKET-SORT", ok: false },
      { t: "COUNTING-SORT", ok: false },
      { t: "INSERTION-SORT", ok: true }
    ],
    steps: [
      "Vi vet ingenting om verdiene, så ikke-sammenligningsbaserte algoritmer er vanskelige å bruke her.",
      "Insertion-Sort flytter bare de to elementene, og tar $\\mathcal{O}(n)$ på en nesten sortert tabell.",
      "Merge-Sort er $\\Theta(n\\lg n)$ uansett input, så den er ikke raskere."
    ],
    answer: "[[green:INSERTION-SORT.]] Den utnytter at tabellen nesten er sortert."
  },
  {
    id: "o4-15", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 15, year: 2026, term: "øving 4", support: false,
    title: "Sortere brukernavn", source: SRC_O4,
    text: ["Du skal sortere en tabell av brukernavn. Hvert brukernavn består av mellom 5 og 8 bokstaver. Hvilken sorteringsalgoritme er mest effektiv?"],
    note: "Velg ett svar.",
    options: [
      { t: "RADIX-SORT med COUNTING-SORT som subrutine", ok: true },
      { t: "COUNTING-SORT", ok: false },
      { t: "INSERTION-SORT", ok: false },
      { t: "BUCKET-SORT", ok: false }
    ],
    steps: [
      "Det er for mange mulige verdier (26⁸) til at Counting-Sort direkte blir rimelig.",
      "Radix-Sort sorterer ett tegn om gangen. Det er høyst 8 posisjoner, og 26 mulige bokstaver per posisjon.",
      "Bucket-Sort krever at verdiene er uniformt fordelt, og det er ikke sikkert at brukernavn er det."
    ],
    answer: "[[green:RADIX-SORT med COUNTING-SORT som subrutine.]] Den sorterer med få runder, og bruker stabil Counting-Sort per posisjon."
  },
  {
    id: "o4-16", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 16, year: 2026, term: "øving 4", support: false,
    title: "Radix-Sort eller Counting-Sort?", source: SRC_O4,
    text: ["Gitt en tabell med heltall i intervallet [0, k]. Når ønsker man å bruke Radix-Sort med Counting-Sort som subrutine i stedet for Counting-Sort alene?"],
    note: "Velg ett svar.",
    options: [
      { t: "Når $n \\ll k$ (n mye mindre enn k)", ok: true },
      { t: "Når $n \\gg k$ (n mye større enn k)", ok: false },
      { t: "Du vil aldri velge Radix-Sort.", ok: false },
      { t: "Du vil alltid velge Radix-Sort.", ok: false }
    ],
    steps: [
      "Counting-Sort bruker $\\Theta(n + k)$. Når k er stor, dominerer k.",
      "Radix-Sort med base $k_0$ bruker $\\Theta(d(n + k_0))$, der $k_0^d \\ge k$. Med en liten base blir kostnaden lavere når k er stor.",
      "Når $k \\gg n$, er Radix-Sort raskere enn Counting-Sort, fordi $dk_0$ er mindre enn $k$."
    ],
    answer: "[[green:Når n ≪ k.]] Da er Radix-Sort raskere enn Counting-Sort på hele intervallet [0, k]."
  },
  {
    id: "o4-20", lecture: 4, theme: 7, practice: true, ovNo: "4", oppg: 20, year: 2026, term: "øving 4", support: false,
    title: "Sortere heltall fra 0 til n³ − 1 i lineær tid", source: SRC_O4,
    text: ["La A = ⟨a₁, …, aₙ⟩ være en tabell der hvert aᵢ er et heltall med 0 ≤ aᵢ ≤ n³ − 1. Finn en sorteringsalgoritme S med verste tilfelle $\\mathcal{O}(n)$, og vis kjøretiden."],
    note: "Velg ett svar. Hint: skriv tallene med base n.",
    options: [
      { t: "Skriv tallene i base n, og bruk Radix-Sort med Counting-Sort som subrutine. Gjør om tilbake til vanlig base etterpå.", ok: true },
      { t: "Bruk Counting-Sort direkte på tallene.", ok: false },
      { t: "Bruk Merge-Sort.", ok: false },
      { t: "Bruk Bucket-Sort med n bøtter.", ok: false }
    ],
    steps: [
      "Med base n har hvert tall høyst 3 siffer, fordi $n^3 - 1$ har 3 siffer i base n. Så d = 3.",
      "Hvert siffer er i området 0…n − 1, så $k_0 = n$. Radix-Sort bruker $\\Theta(d(n + k_0)) = \\Theta(3(n + n)) = \\Theta(n)$.",
      "Å skrive om tallene til base n og tilbake koster $\\Theta(n)$ hver vei. Totalt blir det $\\Theta(n)$."
    ],
    answer: "[[green:Radix-Sort med Counting-Sort i base n.]] Det gir $\\Theta(n)$ i verste tilfelle."
  }
];
