import { SRC_OV1 } from "./eksamenKilder";
// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
// ---------- Øving 1 som kort i samme format som eksamenskortene ----------
// Oppgavene er fra øving 1 (INGInious). Fasit er fra løsningsforslaget lf-01 på Drive.
// practice: true betyr at kortet er øving, ikke eksamen.

export const EXAM_CARDS_PART_11 = [
  {
    id: "ov1-2", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 2, practice: true, ovNo: "1",
    title: "Hvilke logaritmer stemmer?", source: SRC_OV1,
    text: ["Hvilke av disse utsagnene om logaritmer stemmer?"],
    multi: true,
    options: [
      { t: "$\\log_2 1024 = 10$" },
      { t: "$\\log_a b < \\log_{a+1} b$, der $a, b > 1$" },
      { t: "$\\log_a a^n = n$" },
      { t: "$\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$" },
      { t: "$\\log_a b = \\dfrac{\\log_c a}{\\log_c b}$" },
      { t: "$\\log_3 126 \\approx 5.2$" }
    ]
  },
  {
    id: "ov1-3", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 3, practice: true, ovNo: "1",
    title: "Hva må gjelde når a mod n = 1?", source: SRC_OV1,
    text: ["Hvilket av disse utsagnene må stemme, gitt at $a \\bmod n = 1$?"],
    options: [
      { t: "$a$ er delelig på $n$" },
      { t: "$a - 1$ er delelig på $n$" },
      { t: "$a + 1$ er delelig på $n$" }
    ]
  },
  {
    id: "ov1-4", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 4, practice: true, ovNo: "1",
    title: "Rekkefølgen av kjøretidsklasser", source: SRC_OV1,
    text: ["Velg alternativet som ordner kjøretidsklassene i stigende rekkefølge. Med linearitmisk menes $\\Theta(n \\lg n)$."],
    options: [
      { t: "konstant, eksponentiell, kvadratisk, linearitmisk, faktoriell, kubisk, logaritmisk, lineær" },
      { t: "konstant, logaritmisk, lineær, linearitmisk, kvadratisk, kubisk, eksponentiell, faktoriell" },
      { t: "kubisk, logaritmisk, faktoriell, lineær, kvadratisk, konstant, linearitmisk, eksponentiell" },
      { t: "konstant, logaritmisk, linearitmisk, lineær, kvadratisk, kubisk, eksponentiell, faktoriell" }
    ]
  },
  {
    id: "ov1-5", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 5, practice: true, ovNo: "1",
    title: "Er $f(n) = \\lg(n^{\\lg 5})$ og $g(n) = \\lg(5^{\\lg n})$ like?", source: SRC_OV1,
    text: ["La $f(n) = \\lg(n^{\\lg 5})$ og $g(n) = \\lg(5^{\\lg n})$. Hvilke av disse utsagnene stemmer?"],
    multi: true,
    options: [
      { t: "$f(n) = \\Omega(g(n))$" },
      { t: "$f(n) = o(g(n))$" },
      { t: "$f(n) = \\omega(g(n))$" },
      { t: "$f(n) = O(g(n))$" },
      { t: "$f(n) = \\Theta(g(n))$" }
    ]
  },
  {
    id: "ov1-6", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 6, practice: true, ovNo: "1",
    title: "Er $f(n) = n^2 \\lg n + n + n \\lg n$ og $g(n) = n^2$ like?", source: SRC_OV1,
    text: ["La $f(n) = n^2 \\lg n + n + n \\lg n$ og $g(n) = n^2$. Hvilke av disse utsagnene stemmer?"],
    multi: true,
    options: [
      { t: "$f(n) = \\Theta(g(n))$" },
      { t: "$f(n) = \\omega(g(n))$" },
      { t: "$g(n) = O(f(n))$" },
      { t: "$g(n) = \\omega(f(n))$" },
      { t: "$g(n) = \\Theta(f(n))$" },
      { t: "$f(n) = O(g(n))$" }
    ]
  },
  {
    id: "ov1-7", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 7, practice: true, ovNo: "1",
    title: "Kjøretiden til Insertion-Sort", source: SRC_OV1,
    text: ["Hvilket av disse uttrykkene beskriver kjøretiden til Insertion-Sort?"],
    code: ["Insertion-Sort(A, n)", "1  for i = 2 to n", "2    key = A[i]", "3    j = i − 1", "4    while j > 0 and A[j] > key", "5      A[j + 1] = A[j]", "6      j = j − 1", "7    A[j + 1] = key"],
    options: [
      { t: "$\\Theta(n)$" },
      { t: "$\\Omega(n^2)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$O(n^2)$" }
    ]
  },
  {
    id: "ov1-9", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 9, practice: true, ovNo: "1",
    title: "Kjøretiden til Dual-Sort", source: SRC_OV1,
    text: ["En tenkt sorteringsalgoritme, DUAL-SORT, sorterer en tabell, A = ⟨a₁, a₂, …, aₙ⟩, ved å iterere over tabellen ⌊n/2⌋ ganger. I hver iterasjon, i, finner algoritmen det minste og største elementet i ⟨aᵢ, aᵢ₊₁, …, aₙ₋ᵢ₊₁⟩ og bytter om aᵢ og aₙ₋ᵢ₊₁ med henholdsvis det minste og største elementet.", "Hvilket uttrykk beskriver kjøretiden til DUAL-SORT mest nøyaktig?"],
    options: [
      { t: "$O(n^3)$" },
      { t: "$\\Omega(1)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$\\Omega(n^3)$" },
      { t: "$O(n^2)$" },
      { t: "$\\Theta(n \\lg n)$" }
    ]
  },
  {
    id: "ov1-12", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 12, practice: true, ovNo: "1",
    title: "Forenkle $O(n^2) + \\Theta(n^3)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $O(n^2) + \\Theta(n^3)$ til det enkleste ekvivalente uttrykket som ikke mister presisjon."],
    options: [
      { t: "$\\Theta(n^3)$" },
      { t: "$O(n^2) + \\Theta(n^3)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$O(n^3)$" },
      { t: "$O(n^2)$" }
    ]
  },
  {
    id: "ov1-13", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 13, practice: true, ovNo: "1",
    title: "Forenkle $\\Omega(n^2) + \\Theta(n^3)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $\\Omega(n^2) + \\Theta(n^3)$."],
    options: [
      { t: "$\\Omega(n^2) + \\Theta(n^3)$" },
      { t: "$\\Theta(n^3)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$\\Omega(n^3)$" },
      { t: "$\\Omega(n^2)$" }
    ]
  },
  {
    id: "ov1-14", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 14, practice: true, ovNo: "1",
    title: "Forenkle $O(n^3) \\cdot \\Omega(n) + \\Theta(\\lg \\lg n)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $O(n^3) \\cdot \\Omega(n) + \\Theta(\\lg \\lg n)$."],
    options: [
      { t: "$\\Omega(\\lg \\lg n)$" },
      { t: "$\\Omega(n)$" },
      { t: "$\\Theta(n^4)$" },
      { t: "$\\Theta(\\lg \\lg n)$" },
      { t: "$O(n^3) + \\Theta(\\lg \\lg n)$" }
    ]
  },
  {
    id: "ov1-17", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 17, practice: true, ovNo: "1",
    title: "Forenkle $O(n^a) + \\Omega(n^b / n^3) + \\Theta(n^{10} / n^c)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $O(n^a) + \\Omega(n^b / O(n^3)) + \\Theta(n^{10} / \\Theta(n^c))$, der $a, b, c \\in [4, 7]$."],
    options: [
      { t: "$\\Omega(n^b) + \\Theta(n^{10-c})$" },
      { t: "$\\Omega(n^{10})$" },
      { t: "$\\Omega(n^{b-3})$" },
      { t: "$\\Omega(n^b)$" },
      { t: "$\\Theta(n^{10-c})$" },
      { t: "$\\Omega(n^b) + \\Theta(n^{10})$" },
      { t: "$\\Omega(n^{10} + n^{b-c})$" },
      { t: "$\\Omega(n^{b-3} + n^{10-c})$" }
    ]
  },
  {
    id: "ov1-19", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 19, practice: true, ovNo: "1",
    title: "Beste og verste tilfelle", source: SRC_OV1,
    text: ["Kjøretiden til en algoritme kan skrives som $\\Omega(n) + \\Theta(n^2 \\lg n) + O(n^3)$. La $B(n)$ være kjøretiden i beste tilfelle og $W(n)$ kjøretiden i verste tilfelle. Hvilke utsagn stemmer?"],
    multi: true,
    options: [
      { t: "$W(n) = \\Theta(n)$" },
      { t: "$W(n) = \\Theta(n^2 \\lg n)$" },
      { t: "$W(n) = \\Omega(n)$" },
      { t: "$B(n) = \\Theta(n^3)$" },
      { t: "$W(n) = \\omega(n^2 \\lg n)$" },
      { t: "$B(n) = O(n^3)$" },
      { t: "$B(n) = \\omega(n^2)$" }
    ]
  },
  {
    id: "ov1-20", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 20, practice: true, ovNo: "1",
    title: "Kjøretiden til K-LARGEST", source: SRC_OV1,
    text: ["Gitt en usortert tabell, A = ⟨a₁, a₂, …, aₙ⟩, hvor aᵢ > 0, ønsker vi å finne summen av de k største tallene i tabellen (1 ⩽ k ⩽ n). For å løse dette problemet har algoritmen K-LARGEST blitt laget:", "Hvilke uttrykk beskriver kjøretiden til K-LARGEST?"],
    code: ["K-Largest(A, k, n)", "1  let B[1:k] be a new array", "2  for i = 1 to k", "3    B[i] = 0", "4  for i = 1 to n", "5    if A[i] > B[1]", "6      B[1] = A[i]", "7      j = 2", "8      while j ≤ k and B[j−1] > B[j]", "9        exchange B[j−1] with B[j]", "10       j = j + 1", "11 sum = 0", "12 for i = 1 to k", "13   sum = sum + B[i]", "14 return sum"],
    multi: true,
    options: [
      { t: "$O(n^2)$" },
      { t: "$\\Omega(n + k^2)$" },
      { t: "$O(nk)$" },
      { t: "$O(n + k^2)$" },
      { t: "$O(n)$" },
      { t: "$\\Omega(n^2)$" },
      { t: "$\\Theta(nk)$" }
    ]
  },
  {
    id: "ov1-21", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 21, practice: true, ovNo: "1",
    title: "Labyrintutforskning med CAN-ESCAPE", source: SRC_OV1,
    text: ["Gitt en labyrint uten sykler, slik som denne, ønsker vi å finne ut om det fra inngangen er mulig å komme seg til utgangen. Til dette er algoritmen CAN-ESCAPE laget. Den tar inn en labyrint, M, og en lokasjon, ℓ = (x, y, direction), der direction er retningen man skal gå fra lokasjonen (øst, vest, nord eller sør).", "Gitt at labyrinten har størrelse n × n, hva er den mest nøyaktige beskrivelsen du kan gi av kjøretiden til CAN-ESCAPE i verste tilfelle?", "Hjelpeprosedyrer: IS-GOAL(ℓ) returnerer TRUE hvis ℓ er utgangen, ellers FALSE. Kjøretid O(1). EXPLORE(M, ℓ) beveger seg fra ℓ i retningen ℓ.direction til et kryss, utgangen eller enden av en blindvei, og returnerer stedet. Kjøretid O(k), der k er antall ruter den går over. POSSIBLE-DIRECTIONS(M, ℓ) returnerer alle lovlige retninger fra ℓ, unntatt ℓ.direction. Kjøretid O(1).", "Merk: Labyrinten har ingen sykler. Derfor kan man ikke nå samme plass to ganger, så lenge man aldri går tilbake i retningen man kom fra."],
    code: ["Can-Escape(M, ℓ)", "1  let S be a new stack", "2  Push(S, ℓ)", "3  while not Stack-Empty(S)", "4    ℓ = Pop(S)", "5    ℓ_new = Explore(M, ℓ)", "6    if Is-Goal(ℓ_new)", "7      return True", "8    for direction in Possible-Directions(M, ℓ_new)", "9      let ℓ_copy be a new location", "10     ℓ_copy.x = ℓ_new.x", "11     ℓ_copy.y = ℓ_new.y", "12     ℓ_copy.direction = direction", "13     Push(S, ℓ_copy)", "14 return False"],
    options: [
      { t: "$O(n^n)$" },
      { t: "$O(n^3)$" },
      { t: "$O(n \\lg n)$" },
      { t: "$O(n^2)$" },
      { t: "Algoritmen kan i noen tilfeller aldri stoppe" },
      { t: "$O(n)$" }
    ]
  },
  {
    id: "ov1-15", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 15, practice: true, ovNo: "1",
    title: "Hvilke uttrykk passer på høyre side?", source: SRC_OV1,
    text: ["Betrakt ligningen Ω(n²) + Θ(n² lg n) = ?", "Hvilke av uttrykkene passer på høyre side?"],
    multi: true,
    options: [
      { t: "$O(n \\lg n) + \\Omega(n)$" },
      { t: "$\\Theta(n^2 \\lg n)$" },
      { t: "$\\Omega(n^2 \\lg n) + \\Theta(n^3)$" },
      { t: "$\\Omega(n^2 \\lg n)$" },
      { t: "$\\Omega(n^2)$" },
      { t: "$O(n^4)$" },
      { t: "$\\Omega(1) + \\Theta(n^2 \\lg n)$" }
    ]
  },
  {
    id: "ov1-16", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 16, practice: true, ovNo: "1",
    title: "Hvilke uttrykk passer på høyre side?", source: SRC_OV1,
    text: ["Betrakt ligningen Θ(n²) + O(lg n) = ?", "Hvilke av uttrykkene passer på høyre side?"],
    multi: true,
    options: [
      { t: "$\\Theta(n^2) + O(n^3)$" },
      { t: "$O(\\lg n)$" },
      { t: "$O(n!)$" },
      { t: "$\\Theta(n^2)$" },
      { t: "$\\Theta(n^3) + O(n \\lg n)$" },
      { t: "$\\Omega(n)$" },
      { t: "$\\Theta(n^3)$" }
    ]
  },
  {
    id: "ov1-18", origin: { kind: "exercise" }, lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 18, practice: true, ovNo: "1",
    title: "Gjennomsnittlig kjøretid og asymptotisk notasjon", source: SRC_OV1,
    text: ["En algoritme har gjennomsnittlig kjøretid A(n).", "Hvilket utsagn stemmer om kjøretiden mer generelt?"],
    options: [
      { t: "$\\Omega(A(n))$" },
      { t: "Det er ikke mulig å beskrive sammenhengen med asymptotisk notasjon" },
      { t: "$\\Theta(A(n))$" },
      { t: "$o(A(n))$" },
      { t: "$O(A(n))$" },
      { t: "$\\omega(A(n))$" },
      { t: "Sammenhengen kan beskrives med asymptotisk notasjon, men ingen av uttrykkene i denne oppgaven stemmer" }
    ]
  }
];

