// @ts-nocheck: migrert og ikke typet ennå, som resten av eksamenskortene.
// Øvingsoppgaver 3 (Splitt og hersk), med oppgavetekst, kodeblokker og alternativer lest visuelt fra
// INGInious-PDF-en for sandkassen (arkivert, 28.10.2026), og fasit fra løsningsforslaget lf-03.
// Vises i egen øvingsside i forelesning 3.
// Oppgave 2–3, 5–8, 10 og 13–20 ligger her. Oppgave 4, 12, 21 og 22 ligger i lec3-eksamenskort.tsx.
// Oppgave 9 og 11 er Python-kodeoppgaver som testes i INGInious, og er ikke med her.
// Oppgave 23 har ingen offisiell fasit, og oppgave 24 er ekstraoppgaver.
import { SRC_O3, xc } from "./lec3-eksamenskort";

export const OVING_KORT_FOR_F3 = [
  {
    id: "o3-10", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 10, year: 2026, term: "øving 3", support: false,
    title: "Substitusjonsmetoden: hvilke algoritmer er Ω(n³)?", source: SRC_O3,
    text: ["Du har fire algoritmer, A₁, A₂, A₃ og A₄, som hver har kjøretid bestemt av funksjonene T₁(n), T₂(n), T₃(n) og T₄(n). Du ønsker å teste om kjøretiden til hver av de fire algoritmene er $\\Omega(n^3)$ ved hjelp av substitusjonsmetoden. Du forutsetter for hver av dem at den induktive hypotesen $T_i(n) \\ge c \\cdot n^3$ stemmer.", "Etter å ha gjennomført substitusjonsmetoden for hver av funksjonene får du resultatene:", "$T_1(n) \\ge c \\cdot n^3 - 5n^2$", "$T_2(n) \\ge c \\cdot n^4 + 5n^2$", "$T_3(n) \\ge c \\cdot n^3 + n$", "$T_4(n) \\ge c \\cdot n^3 - 1$", "Hvilke av algoritmene har du greid å bevise at har kjøretid $\\Omega(n^3)$? Anta at grunntilfellene i den matematiske induksjonen også stemmer."],
    note: "Flere svar kan være riktige.",
    multi: true,
    options: [
      { t: "A₃", ok: true },
      { t: "A₁", ok: false },
      { t: "A₄", ok: false },
      { t: "A₂", ok: true }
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
    title: "Sorteringsalgoritmer: hvilken funksjon er byttet ut?", source: SRC_O3,
    text: ["Hvilken funksjon er byttet ut med UNKNOWN her?"],
    code: ["QUICKSORT(A, p, r)", "1  if p < r", "2    q = UNKNOWN(A, p, r)", "3    QUICKSORT(A, p, q − 1)", "4    QUICKSORT(A, q + 1, r)"],
    note: "Velg ett svar.",
    options: [
      { t: "PARTITION", ok: true },
      { t: "MERGE", ok: false },
      { t: "QUICKSORT", ok: false },
      { t: "INSERTION-SORT", ok: false }
    ],
    steps: [
      "Quicksort deler tabellen i to deler rundt et element q, og kaller seg selv på hver del.",
      "Funksjonen som gjør denne delingen er PARTITION. Den flytter tall mindre enn eller lik pivot til venstre, og større tall til høyre, og returnerer posisjonen til pivot.",
      "QUICKSORT kan ikke være svaret, fordi den er funksjonen som kaller UNKNOWN. MERGE og INSERTION-SORT deler ikke tabellen rundt et element."
    ],
    thinking: ["Hvilken prosedyre plasserer splittelementet på sin endelige plass?"],
    answer: "[[green:PARTITION.]] Se pseudokoden til Quicksort i CLRS."
  },
  {
    id: "o3-3", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 3, year: 2026, term: "øving 3", support: false,
    title: "Quicksort og Merge-Sort: når gjøres sorteringsarbeidet?", source: SRC_O3,
    text: ["Denne oppgaven handler om QUICKSORT og MERGE-SORT. Med «sorteringsarbeid» menes her den faktiske flyttingen av tall som en sorteringsalgoritme gjør. Hvilket av følgende alternativ er sant?"],
    note: "Velg ett svar.",
    options: [
      { t: "MERGE-SORT gjør sorteringsarbeidet før det rekursive kallet, mens QUICKSORT gjør det etterpå.", ok: false },
      { t: "Begge algoritmene gjør sorteringsarbeidet etter det rekursive kallet.", ok: false },
      { t: "QUICKSORT gjør sorteringsarbeidet før det rekursive kallet, mens MERGE-SORT gjør det etterpå.", ok: true },
      { t: "Begge algoritmene gjør sorteringsarbeidet før det rekursive kallet.", ok: false }
    ],
    steps: [
      "Quicksort kaller PARTITION først. Etter den er hvert tall på riktig side av pivot, og så kaller den seg selv på delene.",
      "Merge-Sort kaller seg selv på halvdelene først, og flettingen kommer etterpå.",
      "Det er derfor Quicksort gjør jobben i forveien, og Merge-Sort gjør den i etterkant."
    ],
    answer: "[[green:Quicksort gjør sorteringsarbeidet før det rekursive kallet, mens Merge-Sort gjør det etterpå.]]"
  },
  {
    id: "o3-5", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 5, year: 2026, term: "øving 3", support: false,
    title: "MERGE på et konkret eksempel", source: SRC_O3,
    text: ["La A = ⟨1, 8, 3, 4, 1, 2, 7, 6, 8⟩. Hva er A etter å ha kjørt MERGE(A, 3, 4, 7)?"],
    note: "Velg ett svar.",
    options: [
      { t: "⟨1, 8, 3, 1, 2, 4, 7, 6, 8⟩", ok: false },
      { t: "⟨1, 8, 1, 2, 3, 4, 7, 6, 8⟩", ok: true },
      { t: "⟨1, 8, 1, 2, 3, 4, 6, 7, 8⟩", ok: false },
      { t: "⟨1, 1, 2, 3, 4, 6, 7, 8, 8⟩", ok: false }
    ],
    steps: [
      "Flett ⟨3, 4⟩ og ⟨1, 2, 7⟩ til ⟨1, 2, 3, 4, 7⟩.",
      "Skriv resultatet tilbake til A fra plass p = 3, det vil si A[3..7].",
      "Plassene A[1..2] og A[8..9] er uendret, altså ⟨1, 8⟩ først og ⟨6, 8⟩ sist."
    ],
    traps: [{ t: "⟨1, 8, 3, 1, 2, 4, 7, 6, 8⟩", why: "Her er tallene 3 og 4 flyttet, men ikke flettet med 1, 2 og 7 i riktig rekkefølge." }],
    answer: "[[green:⟨1, 8, 1, 2, 3, 4, 7, 6, 8⟩.]] MERGE endrer bare A[p..r]."
  },
  {
    id: "o3-6", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 6, year: 2026, term: "øving 3", support: false,
    title: "Quicksort på sortert og synkende tabell", source: SRC_O3,
    text: ["La A være en tabell sortert i stigende rekkefølge, og B en tabell sortert i synkende rekkefølge. Hvilken påstand stemmer da om kjøretiden til QUICKSORT?"],
    note: "Velg ett svar.",
    options: [
      { t: "Begge har kjøretid $\\Theta(n^2)$.", ok: true },
      { t: "Begge har kjøretid $\\Theta(n\\lg n)$.", ok: false },
      { t: "Kjøretiden for A er $\\Theta(n^2)$, og for B er kjøretiden $\\Theta(n\\lg n)$.", ok: false },
      { t: "Kjøretiden for B er $\\Theta(n^2)$, og for A er kjøretiden $\\Theta(n\\lg n)$.", ok: false }
    ],
    steps: [
      "Quicksort i pensum (CLRS) velger det siste elementet som pivot.",
      "A stigende: pivot er det største elementet, så den ene delen er tom. Partition flytter ingenting, og vi kaller på n − 1 elementer.",
      "B synkende: pivot er det minste elementet, og den andre delen er tom. Partition flytter det bakerste elementet først, og vi kaller på n − 1 elementer igjen.",
      "I begge tilfeller er T(n) = T(n − 1) + $\\Theta(n)$, og dette løses til $\\Theta(n^2)$ med Gauss-summen $1 + 2 + \\ldots + n = \\frac{n(n+1)}{2}$."
    ],
    answer: "[[green:Begge har $\\Theta(n^2)$.]] Pivot havner ytterst, så den ene delen blir tom hver gang."
  },
  {
    id: "o3-7", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 7, year: 2026, term: "øving 3", support: false,
    title: "Quicksort og Merge-Sort: hvilke alternativ er korrekt?", source: SRC_O3,
    text: ["Hvilke alternativ under er korrekt?", "Det finnes mange varianter av MERGE-SORT og QUICKSORT. Bruk beskrivelsen av algoritmene fra pensum/CLRS."],
    note: "Krysser av ett eller flere alternativ.",
    multi: true,
    options: [
      { t: "QUICKSORT sorterer på stedet (in place).", ok: true },
      { t: "QUICKSORT har en kjøretid på $\\Theta(n\\lg n)$ i verste tilfelle.", ok: false },
      { t: "MERGE-SORT sorterer på stedet (in place).", ok: false },
      { t: "MERGE-SORT kan få $\\Theta(n^2)$ kjøretid hvis tabellen allerede er sortert.", ok: false }
    ],
    steps: [
      "Quicksort bytter bare plass på elementene i tabellen, og holder bare konstant mange ekstra variabler utenfor tabellen.",
      "Quicksort har $\\Theta(n^2)$ i verste tilfelle, for eksempel på en sortert tabell der pivot havner ytterst. Derfor er $\\Theta(n\\lg n)$ feil som verste tilfelle.",
      "Merge-Sort lager nye tabeller for hvert kall, og trenger derfor lineært med ekstra plass. Den sorterer ikke på stedet.",
      "Merge-Sort kan aldri få $\\Theta(n^2)$, uansett input. Kjøretiden er alltid $\\Theta(n\\lg n)$."
    ],
    answer: "[[green:QUICKSORT sorterer på stedet (in place).]]"
  },
  {
    id: "o3-8", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 8, year: 2026, term: "øving 3", support: false,
    title: "Randomized-Quicksort: hvilke utsagn stemmer?", source: SRC_O3,
    text: ["Hvilke av følgende utsagn om RANDOMIZED-QUICKSORT stemmer?"],
    note: "Krysser av ett eller flere alternativ.",
    multi: true,
    options: [
      { t: "Splittelementet (pivot) velges alltid som midterste element for å få en jevn partisjon.", ok: false },
      { t: "RANDOMIZED-QUICKSORT har en kjøretid på $O(n\\lg n)$ i verste tilfelle.", ok: false },
      { t: "En sortert tabell vil ikke alltid ha kjøretid $\\Theta(n^2)$.", ok: true },
      { t: "Når vi har valgt splittelement (pivot), bytter det plass med det første elementet i tabellen.", ok: false }
    ],
    steps: [
      "Pivot er et tilfeldig valgt element, og ikke alltid det midterste. Derfor blir delingene ofte omtrent like.",
      "Verste tilfelle er fortsatt $\\Theta(n^2)$, så $O(n\\lg n)$ i verste tilfelle er feil. Det skjer hvis den tilfeldige pivoten er det bakerste elementet hver gang på en sortert tabell.",
      "Pivot bytter med det bakerste elementet, ikke det første.",
      "Sannsynligheten for verste tilfelle er liten, og forventet kjøretid er $\\Theta(n\\lg n)$."
    ],
    answer: "[[green:En sortert tabell vil ikke alltid ha kjøretid $\\Theta(n^2)$.]] Verste tilfelle er fortsatt $\\Theta(n^2)$, men det er ikke typisk."
  },
  {
    id: "o3-13", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 13, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet: T(n) = 64T(n/4) + 3n³ + 7n", source: SRC_O3,
    text: ["La $T(n) = 64 \\cdot T(n/4) + 3n^3 + 7n$ være en algoritmisk rekurrens. Hva blir $T(n)$?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n^3\\lg n)$", ok: true },
      { t: "$\\Theta(n^3)$", ok: false },
      { t: "$\\Theta(n^4)$", ok: false },
      { t: "$\\Theta(n^4\\lg n)$", ok: false }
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
    text: ["Denne oppgaven er basert på en eksamensoppgave.", "La $T(n) = 3 \\cdot T(n/9) + \\Theta(\\sqrt{n}\\lg n)$ være en algoritmisk rekurrens. Hva blir $T(n)$?"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n\\lg^2 n)$", ok: false },
      { t: "$\\Theta(\\lg^2 n)$", ok: false },
      { t: "$\\Theta(\\sqrt{n}\\lg n)$", ok: false },
      { t: "$\\Theta(\\sqrt{n}\\lg^2 n)$", ok: true },
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false }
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
    title: "Function-A og Function-B: kjøretid", source: SRC_O3,
    text: ["Funksjonen FUNCTION-C under har kjøretid $\\Theta(\\sqrt{n})$. Hva blir kjøretiden til funksjonen FUNCTION-A, som funksjon av $n$?"],
    code: ["FUNCTION-A(n)", "1  FUNCTION-C(n)", "2  if n > 1", "3    FUNCTION-A(n/3)", "4    FUNCTION-B(n)", " ", "FUNCTION-B(n)", "1  FUNCTION-C(n)", "2  if n > 1", "3    FUNCTION-A(n/3)"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(n^{\\log_3 2})$", ok: true },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false }
    ],
    steps: [
      "FUNCTION-B gjør arbeid $\\Theta(\\sqrt{n})$ og ett kall på $n/3$, så $T_B(n) = T_A(n/3) + \\Theta(\\sqrt{n})$.",
      "FUNCTION-A kaller FUNCTION-C(n), FUNCTION-A(n/3) og FUNCTION-B(n). Når vi setter inn for B, får vi to kall på $n/3$: $T_A(n) = 2\\,T_A(n/3) + \\Theta(\\sqrt{n})$.",
      "Her er $a = 2$, $b = 3$ og $f(n) = \\sqrt{n}$. Da er $c = \\log_3 2 \\approx 0{,}63$ og $d = \\frac{1}{2}$.",
      "Siden $d < c$, er det tilfelle 1, så $T_A(n) = \\Theta(n^{\\log_3 2})$."
    ],
    answer: "[[green:$\\Theta(n^{\\log_3 2})$]] er riktig. De to kallene på $n/3$ gir mest arbeid, og $\\sqrt{n}$ vokser saktere."
  },
  {
    id: "o3-16", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 16, year: 2026, term: "øving 3", support: false,
    title: "Kjøretid for FUNCTION-D", source: SRC_O3,
    text: ["Hva blir kjøretiden til funksjonen FUNCTION-D, som funksjon av $n$?"],
    code: ["FUNCTION-D(n)", "1  if n > 42", "2    FUNCTION-D(n − 42)", "3    FUNCTION-D(42)"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(1)$", ok: false },
      { t: "Den vil aldri stoppe", ok: false },
      { t: "$\\Theta(n)$", ok: true },
      { t: "$\\Theta(n\\lg n)$", ok: false }
    ],
    steps: [
      "Hvert kall med $n > 42$ gjør ett nytt kall med $n - 42$. Kallet med 42 stopper med en gang, fordi 42 ikke er større enn 42.",
      "Masterteoremet gjelder ikke her, fordi argumentet synker med en konstant (42), og ikke med en faktor.",
      "Hvert steg koster konstant tid, og det tar omtrent $n/42$ steg før $n \\le 42$. Derfor er kjøretiden $\\Theta(n)$.",
      "Funksjonen stopper, fordi argumentet synker med 42 for hvert kall."
    ],
    answer: "[[green:$\\Theta(n)$.]] Å trekke fra en konstant gir lineær kjøretid, ikke logaritmisk."
  },
  {
    id: "o3-17", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 17, year: 2026, term: "øving 3", support: false,
    title: "Dobbel løkke og 36 kall", source: SRC_O3,
    text: ["Hva blir kjøretiden til funksjonen FUNCTION-E, som funksjon av $n$? Anta at PRINT tar konstant tid."],
    code: ["FUNCTION-E(n)", "1  for i = 1 to n", "2    for j = i + 1 to n", "3      PRINT(“Algdat ruler!”)", "4  if n > 1", "5    for i = 1 to 36", "6      FUNCTION-E(n/6)"],
    note: "Velg ett svar.",
    options: [
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(1)$", ok: false },
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(\\sqrt[5]{n^6}\\lg n)$", ok: false },
      { t: "$\\Theta(n^2\\lg n)$", ok: true },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$\\Theta(n^3)$", ok: false }
    ],
    steps: [
      "Den doble løkken gjør én PRINT for hvert par $i < j$, altså $\\frac{n(n-1)}{2} = \\Theta(n^2)$ arbeid.",
      "Hvis $n > 1$, kaller funksjonen seg selv 36 ganger på $n/6$. Rekurrensen er $T(n) = 36\\,T(n/6) + \\Theta(n^2)$.",
      "Her er $c = \\log_6 36 = 2$ og $d = 2$. Da er $c = d$, så tilfelle 2 med $k = 0$.",
      "Derfor er $T(n) = \\Theta(n^2\\lg n)$."
    ],
    answer: "[[green:$\\Theta(n^2 \\lg n)$]] er riktig. Arbeidet per nivå er likt, og det er lg n nivåer."
  },
  {
    id: "o3-18", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 18, year: 2026, term: "øving 3", support: false,
    title: "Fire kall på nesten halve størrelsen", source: SRC_O3,
    text: ["Denne oppgaven er vanskelig. Fortvil ikke om du ikke får den til.", "Funksjonen FUNCTION-G under utfører $k^2$ operasjoner når den kalles med argument $k$. Hva blir kjøretiden til funksjonen FUNCTION-F, som funksjon av $n$?"],
    code: ["FUNCTION-F(n)", "1  FUNCTION-G(n/6)", "2  if n > 1", "3    FUNCTION-F(n/2)", "4    FUNCTION-F(n/2 − 1)", "5    FUNCTION-F(n/2 − 2)", "6    FUNCTION-F(n/2 − 3)"],
    note: "Velg ett svar. Oppgaven er vanskelig.",
    options: [
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$\\Theta(n\\lg n)$", ok: false },
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(n^2\\lg n)$", ok: true }
    ],
    steps: [
      "Hvert kall til FUNCTION-F gjør et kall til FUNCTION-G($n/6$), som koster $(n/6)^2 = \\frac{n^2}{36} = \\Theta(n^2)$.",
      "FUNCTION-F kaller seg selv fire ganger på omtrent $n/2$. For enkelhets skyld regner vi alle fire kallene som $n/2$. Rekurrensen blir da $T(n) = 4\\,T(n/2) + \\Theta(n^2)$.",
      "Her er $a = 4$, $b = 2$, $c = \\log_2 4 = 2$ og $d = 2$. Da er $c = d$, så tilfelle 2 med $k = 0$.",
      "Arbeidet er $\\Theta(n^2)$ på hvert nivå, og det er $\\Theta(\\lg n)$ nivåer. Derfor er $T(n) = \\Theta(n^2\\lg n)$."
    ],
    answer: "[[green:$\\Theta(n^2 \\lg n)$]] er riktig. Arbeidet er likt på hvert nivå, og det er lg n nivåer."
  },
  {
    id: "o3-19", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 19, year: 2026, term: "øving 3", support: false,
    title: "Høyden på rekursjonstreet", source: SRC_O3,
    text: ["La $T(n) = T(n/10) + T(n/5) + T(n/\\pi) + n^3$ være en algoritmisk rekurrens, der $T(1) = 1$. Hva er høyden på rekursjonstreet?"],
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
    note: "Velg ett svar. Løsningsforslaget bruker variabelskifte, som ikke er pensum. Kortet bruker en løsning uten variabelskifte.",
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
