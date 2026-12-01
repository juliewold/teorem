// @ts-nocheck: migrert og ikke typet ennå, som resten av eksamenskortene.
// Øvingsoppgaver 3 (Splitt og hersk), med løsning fra løsningsforslaget lf-03. Vises i egen øvingsside i forelesning 3.
// Oppgavene er omformulert fra INGInious-sandkassen. Alle kortene er kontrollert mot lf-03 (2026-11-29):
// oppgave 2–8, 10, 12–19, 21 og 22. Oppgave 4, 12, 21 og 22 ligger i lec3-eksamenskort.tsx.
// Utelatt: oppgave 9 og 11 (Python-kode), 20 (variabelskifte, ikke pensum), 23 og 24 (ingen offisiell fasit).
import { SRC_O3, xc } from "./lec3-eksamenskort";

export const OVING_KORT_FOR_F3 = [
  {
    id: "o3-10", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 10, year: 2026, term: "øving 3", support: false,
    title: "Substitusjon: hvilke nedre grenser holder?", source: SRC_O3,
    text: ["Fire algoritmer, A₁ til A₄, har kjøretid T₁(n) til T₄(n). Du vil bevise at kjøretiden er $\\Omega(n^3)$ med substitusjonsmetoden, og antar den induktive hypotesen $T_i(n) \\ge c\\,n^3$ for alle $i$.", "Etter å ha gjennomført substitusjonen for hver algoritme får du disse uttrykkene for $T_i(n')$:", "$T_1(n') \\ge c\\,n'^3 - 5n'^2$,  $T_2(n') \\ge c\\,n'^4 + 5n'^2$,  $T_3(n') \\ge c\\,n'^3 + n'$,  $T_4(n') \\ge c\\,n'^3 - 1$.", "Hvilke av algoritmene har du bevist at har kjøretid $\\Omega(n^3)$? Anta at grunntilfellene stemmer."],
    note: "Flere svar kan være riktige. Velg alle du mener er bevist.",
    multi: true,
    options: [
      { t: "A₁", ok: false },
      { t: "A₂", ok: true },
      { t: "A₃", ok: true },
      { t: "A₄", ok: false }
    ],
    steps: [
      "Substitusjon for en nedre grense: vi må vise at $T(n') \\ge c\\,n'^3$ følger av hypotesen. Uttrykket må være minst $c\\,n'^3$.",
      "[[red:A₁]]: $c\\,n^3 - 5n^2$ er mindre enn $c\\,n^3$ for store $n$. Vi har ikke bevist det.",
      "[[green:A₂]]: $c\\,n^4 + 5n^2 > c\\,n^3$, fordi $c\\,n^4$ vokser raskere.",
      "[[green:A₃]]: $c\\,n^3 + n > c\\,n^3$. Det er bevist.",
      "[[red:A₄]]: $c\\,n^3 - 1 < c\\,n^3$. Vi har ikke bevist det. Konstantleddet kan ikke bare ignoreres, fordi det trekker fra."
    ],
    thinking: ["For en nedre grense må det du får etter induksjonssteget være minst $c\\,n^3$. Hvilke ledd trekkes fra?"],
    traps: [
      { t: "A₁ og A₄", why: "Et negativt ledd som $-5n^2$ eller $-1$ kan gjøre uttrykket mindre enn $c\\,n^3$. Det er ikke bevist, selv om leddet er lite." }
    ],
    answer: "[[green:A₂ og A₃ er bevist.]] Uttrykket må være minst $c\\,n^3$, og A₂ og A₃ oppfyller det, mens A₁ og A₄ har negative ledd."
  },
  {
    id: "o3-2", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 2, year: 2026, term: "øving 3", support: false,
    title: "Hva heter prosedyren som deler tabellen?", source: SRC_O3,
    text: ["Hva kalles prosedyren som deler tabellen rundt et splittelement i Quicksort?"],
    note: "Velg ett svar.",
    options: [
      { t: "Partition", ok: true },
      { t: "Merge", ok: false },
      { t: "Bisect", ok: false },
      { t: "Heapify", ok: false }
    ],
    steps: [
      "Partition flytter tall mindre enn splittelementet til venstre, og tall større til høyre.",
      "Quicksort bruker Partition, og kaller seg selv på de to delene.",
      "Merge brukes i Merge-Sort. Bisect er binærsøk, og Heapify hører til Heapsort, som er et annet tema."
    ],
    thinking: ["Hvilken prosedyre bryr seg om verdiene, og plasserer et tall på sin endelige plass?"],
    answer: "[[green:Partition.]] Quicksort er bygget rundt denne prosedyren."
  },
  {
    id: "o3-3", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 3, year: 2026, term: "øving 3", support: false,
    title: "Når gjøres sorteringsarbeidet?", source: SRC_O3,
    text: ["Hvilken setning om rekkefølgen i Quicksort og Merge-Sort er riktig?"],
    note: "Velg ett svar.",
    options: [
      { t: "Quicksort gjør sorteringsarbeidet før de rekursive kallene, mens Merge-Sort gjør det etter.", ok: true },
      { t: "Quicksort gjør sorteringsarbeidet etter de rekursive kallene, mens Merge-Sort gjør det før.", ok: false },
      { t: "Begge gjør sorteringsarbeidet før de rekursive kallene.", ok: false },
      { t: "Begge gjør sorteringsarbeidet etter de rekursive kallene.", ok: false }
    ],
    steps: [
      "Quicksort kaller PARTITION først. Etter den er hvert tall på riktig side av pivot, og så kaller den seg selv på delene.",
      "Merge-Sort kaller seg selv på halvdelene først, og flettingen kommer etterpå.",
      "Det er derfor Quicksort gjør jobben i forveien, og Merge-Sort gjør den i etterkant."
    ],
    answer: "[[green:Det første alternativet.]] Partition sorterer i forveien, og flettingen sorterer i etterkant."
  },
  {
    id: "o3-5", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 5, year: 2026, term: "øving 3", support: false,
    title: "MERGE på et konkret eksempel", source: SRC_O3,
    text: ["Tabellen er A = ⟨1, 8, 3, 4, 1, 2, 7, 6, 8⟩. Hva blir A etter MERGE(A, 3, 4, 7)?", "Venstre del er A[3..4] = ⟨3, 4⟩, og høyre del er A[5..7] = ⟨1, 2, 7⟩."],
    note: "Velg ett svar.",
    options: [
      { t: "⟨1, 8, 1, 2, 3, 4, 7, 6, 8⟩", ok: true },
      { t: "⟨1, 8, 3, 4, 1, 2, 7, 6, 8⟩", ok: false },
      { t: "⟨1, 8, 1, 2, 7, 3, 4, 6, 8⟩", ok: false },
      { t: "⟨1, 2, 3, 4, 7, 8, 1, 6, 8⟩", ok: false }
    ],
    steps: [
      "Flett ⟨3, 4⟩ og ⟨1, 2, 7⟩ til ⟨1, 2, 3, 4, 7⟩.",
      "Skriv resultatet tilbake til A fra plass p = 3, det vil si A[3..7].",
      "Plassene A[1..2] og A[8..9] er uendret, altså ⟨1, 8⟩ først og ⟨6, 8⟩ sist."
    ],
    traps: [{ t: "⟨1, 8, 3, 4, 1, 2, 7, 6, 8⟩", why: "Det er A før flettingen. MERGE skriver resultatet tilbake til A." }],
    answer: "[[green:Det første alternativet.]] MERGE endrer bare A[p..r]."
  },
  {
    id: "o3-6", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 6, year: 2026, term: "øving 3", support: false,
    title: "Quicksort på sortert tabell", source: SRC_O3,
    text: ["Vi kjører QUICKSORT(A, 1, n), der pivot alltid er siste element i segmentet. A er sortert stigende i tabell A, og sortert synkende i tabell B. Hva er kjøretiden?"],
    note: "Velg ett svar.",
    options: [
      { t: "Begge har kjøretid $\\Theta(n^2)$", ok: true },
      { t: "Begge har kjøretid $\\Theta(n\\lg n)$", ok: false },
      { t: "Bare A har kjøretid $\\Theta(n^2)$", ok: false },
      { t: "Bare B har kjøretid $\\Theta(n^2)$", ok: false }
    ],
    steps: [
      "A stigende: pivot er det største elementet, så den ene delen er tom. Partition flytter ingenting, og vi kaller på n − 1 elementer.",
      "B synkende: pivot er det minste elementet, og den andre delen er tom. Partition flytter det bakerste elementet først, og vi kaller på n − 1 elementer igjen.",
      "I begge tilfeller er T(n) = T(n − 1) + $\\Theta(n)$, og dette løses til $\\Theta(n^2)$ med Gauss-summen $1 + 2 + \\ldots + n = \\frac{n(n+1)}{2}$."
    ],
    answer: "[[green:Begge har $\\Theta(n^2)$.]] Pivot havner ytterst, så den ene delen blir tom hver gang."
  },
  {
    id: "o3-7", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 7, year: 2026, term: "øving 3", support: false,
    title: "På stedet, og verste tilfelle", source: SRC_O3,
    text: ["Hvilke utsagn er sanne?"],
    note: "Flere svar kan være riktige. Velg alle du mener er sanne.",
    multi: true,
    options: [
      { t: "Quicksort sorterer på stedet (in place)", ok: true },
      { t: "Merge-Sort sorterer på stedet", ok: false },
      { t: "Quicksort har kjøretid $\\Theta(n^2)$ i verste tilfelle", ok: true },
      { t: "Merge-Sort kan få kjøretid $\\Theta(n^2)$ i verste tilfelle", ok: false }
    ],
    steps: [
      "Quicksort bytter bare plass på elementene i tabellen, og holder bare konstant mange ekstra variabler utenfor tabellen.",
      "Merge-Sort lager nye tabeller L og R for hvert kall, og trenger derfor lineært med ekstra plass. Den sorterer ikke på stedet.",
      "Quicksort blir $\\Theta(n^2)$ i verste tilfelle, for eksempel på en sortert tabell, der pivot havner ytterst.",
      "Merge-Sort deler alltid på midten, så den er $\\Theta(n \\lg n)$ uansett input."
    ],
    answer: "[[green:Riktige: første og tredje utsagn.]]"
  },
  {
    id: "o3-8", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 8, year: 2026, term: "øving 3", support: false,
    title: "Randomized-Quicksort på sortert tabell", source: SRC_O3,
    text: ["Er det riktig at en sortert tabell ikke alltid gir kjøretid $\\Theta(n^2)$ med Randomized-Quicksort?"],
    note: "Velg ett svar.",
    options: [
      { t: "Ja. Pivot velges tilfeldig, så sortert input gir ikke alltid $\\Theta(n^2)$.", ok: true },
      { t: "Nei. Sortert input gir alltid $\\Theta(n^2)$.", ok: false },
      { t: "Ja, men bare hvis n er en potens av 2.", ok: false },
      { t: "Nei. Randomized-Quicksort er alltid $\\Theta(n\\lg n)$.", ok: false }
    ],
    steps: [
      "Pivot er et tilfeldig valgt element, og ikke alltid det minste eller største. Derfor blir delingene ofte omtrent like.",
      "Verste tilfelle er fortsatt $\\Theta(n^2)$. Det skjer hvis den tilfeldige pivoten er det bakerste elementet hver gang på en sortert tabell.",
      "Sannsynligheten for det er liten, og forventet kjøretid er $\\Theta(n\\lg n)$."
    ],
    answer: "[[green:Det første alternativet.]] Verste tilfelle er fortsatt $\\Theta(n^2)$, men det er ikke typisk."
  },
  {
    id: "o3-13", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 13, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet: T(n) = 64T(n/4) + 3n³ + 7n", source: SRC_O3,
    text: ["Løs rekurrensen $T(n) = 64\\,T(n/4) + 3n^3 + 7n$. Oppgi svaret i $\\Theta$-notasjon."],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n^3)$", ok: false },
      { t: "$\\Theta(n^3 \\lg n)$", ok: true },
      { t: "$\\Theta(n^4)$", ok: false },
      { t: "$\\Theta(n^{2{,}5})$", ok: false }
    ],
    steps: [
      { m: "$" + xc("a", "a") + " = " + xc("a", "64") + "$, $" + xc("b", "b") + " = " + xc("b", "4") + "$, $" + xc("f", "f(n)") + " = 3n^3 + 7n = \\Theta(n^{" + xc("d", "3") + "})$, så $" + xc("k", "k") + " = 0$" },
      { m: "$" + xc("c", "c") + " = \\log_{" + xc("b", "4") + "} " + xc("a", "64") + " = " + xc("c", "3") + "$, fordi $4^3 = 64$" },
      "Steg 3: $d = 3 = c$, så tilfelle 2 med $k = 0$.",
      { m: "$T(n) = \\Theta(n^{" + xc("c", "3") + "}\\lg^{" + xc("k", "0") + " + 1} n) = \\Theta(n^3 \\lg n)$" }
    ],
    answer: "[[green:$\\Theta(n^3 \\lg n)$]] er riktig. Med $64 = 4^3$ er $c = d$, og det gir tilfelle 2."
  },
  {
    id: "o3-14", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 14, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet med √n lg n", source: SRC_O3,
    text: ["Løs rekurrensen $T(n) = 3\\,T(n/9) + \\sqrt{n}\\lg n$. Oppgi svaret i $\\Theta$-notasjon."],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(\\sqrt{n}\\lg n)$", ok: false },
      { t: "$\\Theta(\\sqrt{n}\\lg^2 n)$", ok: true },
      { t: "$\\Theta(\\sqrt{n})$", ok: false },
      { t: "$\\Theta(n\\lg^2 n)$", ok: false }
    ],
    steps: [
      { m: "$" + xc("a", "a") + " = " + xc("a", "3") + "$, $" + xc("b", "b") + " = " + xc("b", "9") + "$, $" + xc("f", "f(n)") + " = n^{" + xc("d", "1/2") + "}\\lg^{" + xc("k", "1") + "} n$" },
      { m: "$" + xc("c", "c") + " = \\log_{" + xc("b", "9") + "} " + xc("a", "3") + " = \\frac{1}{2}$, fordi $9^{1/2} = 3$" },
      "Steg 3: $d = \\frac{1}{2} = c$, så tilfelle 2 med $k = 1$.",
      { m: "$T(n) = \\Theta(n^{" + xc("c", "1/2") + "}\\lg^{" + xc("k", "1") + " + 1} n) = \\Theta(\\sqrt{n}\\lg^2 n)$" }
    ],
    answer: "[[green:$\\Theta(\\sqrt{n} \\lg^2 n)$]] er riktig. Tilfelle 2 gir ett ekstra lg-ledd."
  },
  {
    id: "o3-15", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 15, year: 2026, term: "øving 3", support: false,
    title: "Function-A og Function-B", source: SRC_O3,
    text: ["To funksjoner kaller hverandre. Rekurrensene er $T_1(n) = T_1(n/3) + T_2(n) + \\Theta(\\sqrt{n})$ og $T_2(n) = T_1(n/3) + \\Theta(\\sqrt{n})$.", "Hva er $T_1(n)$ i $\\Theta$-notasjon?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n^{\\log_3 2})$", ok: true },
      { t: "$\\Theta(\\sqrt{n}\\lg n)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(n)$", ok: false }
    ],
    steps: [
      "Sett $T_2(n)$ inn i $T_1(n)$: $T_1(n) = T_1(n/3) + T_1(n/3) + \\Theta(\\sqrt{n}) + \\Theta(\\sqrt{n})$.",
      "Det gir $T_1(n) = 2\\,T_1(n/3) + \\Theta(\\sqrt{n})$.",
      "Her er $a = 2$, $b = 3$, $f(n) = \\sqrt{n}$, $c = \\log_3 2 \\approx 0{,}63$ og $d = \\frac{1}{2}$.",
      "Siden $d < c$, er det tilfelle 1, og $T_1(n) = \\Theta(n^{\\log_3 2})$."
    ],
    answer: "[[green:$\\Theta(n^{\\log_3 2})$]] er riktig. Summen av de to rekursive kallene dominerer."
  },
  {
    id: "o3-16", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 16, year: 2026, term: "øving 3", support: false,
    title: "Trekk fra 42 hver gang", source: SRC_O3,
    text: ["La $T(n) = T(n - 42) + \\Theta(1)$ for $n > 42$, og $T(n) = \\Theta(1)$ ellers. Hva er $T(n)$ i $\\Theta$-notasjon?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(1)$", ok: false },
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(n)$", ok: true },
      { t: "$\\Theta(n^2)$", ok: false }
    ],
    steps: [
      "Masterteoremet gjelder ikke, fordi argumentet synker med en konstant (42), og ikke med en faktor.",
      "Vi må utvide rekurrensen $k$ ganger før $n \\le 42$. Det krever $k = \\lceil \\frac{n-1}{42} \\rceil$ utvidelser.",
      "Hver utvidelse koster $\\Theta(1)$, så $T(n) = \\Theta(k) = \\Theta(n)$."
    ],
    answer: "[[green:$\\Theta(n)$.]] Å trekke fra en konstant gir lineær, ikke logaritmisk, kjøretid."
  },
  {
    id: "o3-17", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 17, year: 2026, term: "øving 3", support: false,
    title: "Dobbel løkke og 36 kall", source: SRC_O3,
    text: ["FUNCTION-E(n) gjør først en dobbel løkke: for i = 1 til n, og for j = i + 1 til n, der den skriver ut en linje. Hvis n > 1, kaller den så seg selv 36 ganger på n/6. Hva er kjøretiden?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$\\Theta(n^2\\lg n)$", ok: true },
      { t: "$\\Theta(n^3)$", ok: false }
    ],
    steps: [
      "Den dobbelte løkken gjør $\\sum_{i=1}^{n}(n - i) = \\frac{n(n-1)}{2} = \\Theta(n^2)$ arbeid.",
      "Rekurrensen er $T(n) = 36\\,T(n/6) + \\Theta(n^2)$.",
      "Her er $c = \\log_6 36 = 2 = d$, så tilfelle 2 med $k = 0$.",
      "Derfor er $T(n) = \\Theta(n^2\\lg n)$."
    ],
    answer: "[[green:$\\Theta(n^2 \\lg n)$]] er riktig. Arbeidet per nivå er likt, og det er lg n nivåer."
  },
  {
    id: "o3-18", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 18, year: 2026, term: "øving 3", support: false,
    title: "Fire kall på nesten halve størrelsen", source: SRC_O3,
    text: ["FUNCTION-F(n) kaller først FUNCTION-G(n/6), som bruker $k^2$ operasjoner med argumentet $k$. Hvis $n > 1$, kaller den seg selv fire ganger, på $n/2$, $n/2 - 1$, $n/2 - 2$ og $n/2 - 3$. Hva er kjøretiden?"],
    note: "Velg ett svar. Oppgaven er vanskelig.",
    options: [
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(n^2\\lg n)$", ok: true }
    ],
    steps: [
      "Arbeidet utenfor kallene er $(n/6)^2 = \\frac{n^2}{36} = \\Theta(n^2)$.",
      "Den nøyaktige rekurrensen er vanskelig å løse. Vi forenkler den til $T'(n) = 4\\,T'(n/2) + n^2$, som har $c = 2 = d$. Masterteoremet gir $T'(n) = \\Theta(n^2\\lg n)$, så vi gjetter $T(n) = \\Theta(n^2\\lg n)$.",
      "Øvre grense med substitusjon: anta $T(m) \\le c\\,m^2\\lg m$ for $m < n$. Da er $T(n) \\le 4c\\,(n/2)^2\\lg(n/2) + \\frac{n^2}{36} = c\\,n^2\\lg n - c\\,n^2 + \\frac{n^2}{36}$.",
      "Dette er $\\le c\\,n^2\\lg n$ når $c \\ge \\frac{1}{36}$.",
      "Grunntilfellet: $T(1) = \\frac{1}{36}$, men $c\\cdot 1^2\\lg 1 = 0$. Så $n = 1$ duger ikke. Velg en stor $n_0$ som grunntilfelle, og sjekk de små verdiene direkte."
    ],
    answer: "[[green:$\\Theta(n^2 \\lg n)$]] er riktig. Gjetningen må sjekkes med substitusjon, og grunntilfellet må velges riktig."
  },
  {
    id: "o3-19", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 19, year: 2026, term: "øving 3", support: false,
    title: "Høyden på rekursjonstreet", source: SRC_O3,
    text: ["$T(n) = T(n/10) + T(n/5) + T(n/\\pi) + n^3$, med $T(1) = 1$. Hva er høyden på rekursjonstreet?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Omega(n^3)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$\\Theta(n^3)$", ok: false },
      { t: "$\\Theta(\\lg n)$", ok: true }
    ],
    steps: [
      "Høyden er antall nivåer fra roten til grunntilfellet, langs den lengste grenen.",
      "Den lengste grenen er den der argumentet krymper saktest. Det er $n/\\pi$, siden $\\pi \\approx 3{,}14$ er minst av 10, 5 og $\\pi$.",
      "Etter $k$ nivåer er argumentet $n/\\pi^k$. Grunntilfellet er nådd når $n/\\pi^k = 1$, så $k = \\log_\\pi n$.",
      "$\\log_\\pi n = \\frac{\\lg n}{\\lg \\pi}$, og $\\lg \\pi$ er en konstant, så høyden er $\\Theta(\\lg n)$."
    ],
    answer: "[[green:$\\Theta(\\lg n)$]] er riktig. Høyden bestemmes av den grenen som krymper saktest."
  },
  {
    id: "o3-20", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 20, year: 2026, term: "øving 3", support: false,
    title: "Høyden på rekursjonstreet: T(n) = 4T(√n) + n³", source: SRC_O3,
    text: ["La $T(n) = 4\\,T(\\lfloor\\sqrt{n}\\rfloor) + n^3$ være en algoritmisk rekurrens, der $T(2) = 1$. Hva er høyden på rekursjonstreet?"],
    note: "Velg ett svar. Oppgaven kan løses uten variabelskifte, som ikke er pensum.",
    options: [
      { t: "$\\Theta(\\sqrt{n})$", ok: false },
      { t: "$\\Theta(\\lg\\lg n)$", ok: true },
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(\\lg n)$", ok: false }
    ],
    steps: [
      "Steg 1: Høyden er antall nivåer fra roten til grunntilfellet $T(2)$. Alle kall på samme nivå har samme størrelse, så det er nok å følge én gren.",
      "Steg 2: Argumentet i hvert nivå er kvadratroten av argumentet over. Etter $k$ nivåer er argumentet $n^{1/2^k}$.",
      "Steg 3: Grunntilfellet er nådd når argumentet er 2 eller mindre: $n^{1/2^k} \\le 2$. Ta lg på begge sider: $\\frac{\\lg n}{2^k} \\le 1$, altså $2^k \\ge \\lg n$, altså $k \\ge \\lg\\lg n$.",
      "Steg 4: Høyden er $\\lg\\lg n$, altså $\\Theta(\\lg\\lg n)$."
    ],
    thinking: ["Hvor mange ganger må du ta kvadratroten før du kommer ned til 2?"],
    traps: [
      { t: "$\\Theta(\\sqrt{n})$", why: "Det er størrelsen på det første kallet, ikke høyden. Høyden er antall nivåer, og den synker mye saktere enn n." }
    ],
    answer: "[[green:$\\Theta(\\lg\\lg n)$]]. Kvadratroten halverer eksponenten i hvert nivå, så det tar $\\lg\\lg n$ nivåer før argumentet er 2."
  }
];
