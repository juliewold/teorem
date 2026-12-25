import { SRC_22D, SRC_23D, SRC_24D, SRC_25A, SRC_25D } from "./eksamenKilder";
// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
// Eksamenskort for forelesning 1. Oppgavetekst er hentet fra eksamensfilene på Google Disk.
// ownOptions: true betyr at svaralternativene er utarbeidet av Teorem (ikke fra eksamen).
// Markup i tekst: [[farge:tekst]] gir farget tekst. Farger: blue, purple, teal, orange, pink, green, red.
export const SRC_23A = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1EPZ-c88kdW5Ze0jX7fXm-oFdKEI2lL4G/view", losn: "2023.aug.tdt4120.losn.no.pdf" };
export const SRC_24A = { oppg: "2024.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1Kl9VfwApGHXUa7vtxSy5W7hCizbuH9ba/view", losn: "2024.aug.tdt4120.losn.no.pdf" };
// The NTNU paper ends with this question. The bank still checks that each preceding number is represented.
export const SRC_26A = { finalQuestionId: "e26a-20", oppg: "2026.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1C94UA40bj_4G8SGG5aja1o5Ek5rJoxHt/view", losn: "2026.aug.tdt4120.losn.no.pdf" };
export const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", losn: "2016.des.tdt4120.losn.no.pdf" };
export const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", losn: "2018.des.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_1 = [
  {
    id: "e23a-1", origin: { kind: "original" }, lecture: 1, theme: 2, year: 2023, term: "10. august 2023", oppg: 1,
    title: "Kjøretiden til Fung-Sort", source: SRC_23A,
    text: ["Algoritme 1 sorterer tabellen A[1: n]. Hva er kjøretiden, som funksjon av n?", "Oppgi svaret i asymptotisk notasjon."],
    code: ["Fung-Sort(A, n)", "1  for i = 1 to n", "2    for j = 1 to n", "3      if A[i] < A[j]", "4        swap A[i] and A[j]"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n \\lg n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(2^n)$" }]
  },
  {
    id: "e23a-9", origin: { kind: "original" }, lecture: 1, theme: 5, year: 2023, term: "10. august 2023", oppg: 9,
    title: "Brute force-passord", source: SRC_23A,
    text: ["Du skal finne et passord som består av n tegn fra et alfabet av størrelse k. Du prøver ett og ett passord (brute force). Hvor mange passord må du prøve før du finner det rette? Oppgi svaret i asymptotisk notasjon.", "Du kan anta at du kjenner både n og k."],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n \\cdot  k)$" }, { t: "$\\mathcal{O}(n^2)$" }, { t: "$\\mathcal{O}(k^n)$" }, { t: "$\\mathcal{O}(\\lg n)$" }]
  },
  {
    id: "e25d-2", origin: { kind: "original", detail: "Svaralternativene er de tre beskrivelsene i oppgaven." }, lecture: 1, theme: 5, year: 2025, term: "15. desember 2025", oppg: 2,
    title: "Lurvik velger O, Ω eller Θ", source: SRC_25D,
    text: ["Din venn Lurvik har klart å vise at to av følgende beskrivelser av kjøretiden til en algoritme er korrekte, men han husker ikke hvilke to:", "1. T(n) = O(n³)   2. T(n) = Ω(n³)   3. T(n) = Θ(n³)", "Sjefen hans har bedt ham velge ut én av beskrivelsene, og nå har Lurvik bedt deg om hjelp. Hvilken av de tre velger du (nummer 1, 2 eller 3)? Forklar kort hvorfor dette er et godt valg."],
    options: [
      { t: "Nummer 1: T(n) = $\\mathcal{O}(n^3)$" },
      { t: "Nummer 2: T(n) = $\\Omega(n^3)$" },
      { t: "Nummer 3: T(n) = $\\Theta(n^3)$" }
    ]
  },
  {
    id: "e25d-4", origin: { kind: "adapted", detail: "En presisering til slutt i oppgaven er utelatt. Alternativene er algoritmer fra pensum." }, lecture: 1, theme: 4, year: 2025, term: "15. desember 2025", oppg: 4,
    title: "Eksempel: gjennomsnitt lik verste tilfelle", source: SRC_25D,
    text: ["Lurvik og Smartnes har en heftig diskusjon. Smartnes mener man kan ha en algoritme med ulik asymptotisk kjøretid i beste og verste tilfelle, der den gjennomsnittlige kjøretiden likevel er lik én av de to. Lurvik mener dette er umulig, siden gjennomsnittet y av x og z alltid vil ligge imellom dem, altså x < y < z.", "Bruk et eksempel fra pensum for å vise at Smartnes har rett. Forklar kort hvorfor det er mulig."],
    note: "Svaralternativene er laget for denne siden, ikke hentet fra eksamen. Spørsmålet ber om en algoritme fra pensum.",
    ownOptions: true,
    options: [{ t: "Insertion-Sort" }, { t: "Merge-Sort" }, { t: "Build-Max-Heap" }, { t: "Counting-Sort" }]
  },
  {
    id: "e26a-2", origin: { kind: "original" }, lecture: 1, theme: 4, year: 2026, term: "3. august 2026", oppg: 2,
    title: "Kjøretiden til Insertion-Sort", source: SRC_26A,
    text: ["Hva er kjøretiden til Insertion-Sort?", "Oppgi både øvre og nedre grense, om mulig kombinert vha. Θ-notasjon."],
    note: "Oppgaveteksten er gjengitt fra løsningsforslaget.",
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2)$" }, { t: "$\\mathcal{O}(n^2)$ og $\\Omega(n)$" }, { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n)$" }, { t: "$\\Theta(n)$" }]
  },
  {
    id: "e25d-12", origin: { kind: "original" }, lecture: 1, theme: 2, year: 2025, term: "15. desember 2025", oppg: 12,
    title: "Tre nøstede løkker", source: SRC_25D,
    text: ["Hvor mye øker m om du utfører følgende prosedyre?", "Oppgi svaret i Θ-notasjon, som funksjon av n. Forklar kort."],
    code: ["1  for i = 1 to n", "2    m = m + 1", "3    for j = 1 to n", "4      m = m + 1", "5      for k = 1 to n", "6        m = m + 1"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(n^3)$" }, { t: "$\\Theta(n⁴)$" }]
  },
  {
    id: "e25d-13", origin: { kind: "original" }, lecture: 1, theme: 2, year: 2025, term: "15. desember 2025", oppg: 13,
    title: "Løkke der k dobles", source: SRC_25D,
    text: ["Hvor mye øker m om du utfører følgende prosedyre?", "Oppgi svaret i Θ-notasjon, som funksjon av n. Forklar kort."],
    code: ["1  k = 1", "2  for i = 1 to n", "3    m = m + k", "4    k = k + k"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(2^n)$" }, { t: "$\\Theta(n^n)$" }]
  },
  {
    id: "e25a-5", origin: { kind: "original", detail: "Svaralternativene gjelder verste tilfelle." }, lecture: 1, theme: 4, year: 2025, term: "5. august 2025", oppg: 5,
    title: "Prosedyren Too-Tired-For-This", source: SRC_25A,
    text: ["Se prosedyren i algoritme 1. Hva er kjøretiden i beste og verste tilfelle? Hva kan prosedyren brukes til? Forklar."],
    code: ["Too-Tired-For-This(X, n, k)", "1  for i = 2 to n", "2    y = X[i]", "3    j = i − 1", "4    while j > 0 and X[j] > y and j ≥ i − k", "5      X[j + 1] = X[j]", "6      j = j − 1", "7    X[j + 1] = y", "8  if j > 0 and X[j] > y", "9    return false", "10 return true"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(kn)$" }, { t: "$\\Theta(n \\lg n)$" }, { t: "$\\Theta(k)$" }],
    note: "Svaralternativene er laget for denne siden, ikke hentet fra eksamen. Spørsmålet her er verste tilfelle."
  },
  {
    id: "e24d-9", origin: { kind: "original" }, lecture: 1, theme: 2, year: 2024, term: "9. desember 2024", oppg: 9,
    title: "To løkker med Ω og O", source: SRC_24D,
    text: ["Hva er kjøretiden til følgende prosedyre, som funksjon av n?", "1 for i = 1 to Ω(n)", "2   for j = 1 to O(n)", "3     print \"Hello, world!\"", "De asymptotiske operatorene representerer her ukjente men reelle funksjoner, på samme måte som når de f.eks. brukes i aritmetiske uttrykk."],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n)$" }, { t: "$\\Theta(n)$" }, { t: "$\\Omega(n)$" }, { t: "$\\Theta(n^2)$" }]
  },
  {
    id: "e24a-4", origin: { kind: "original", detail: "Svaralternativene er de tre notasjonene i oppgaven." }, lecture: 1, theme: 4, year: 2024, term: "5. august 2024", oppg: 4,
    title: "Best-case og asymptotisk notasjon", source: SRC_24A,
    text: ["Hvis du skal beskrive den beste kjøretiden til en algoritme (best-case), hvilken asymptotisk notasjon (av O, Ω eller Θ) er det best å bruke, om mulig?"],
    options: [{ t: "O" }, { t: "Ω" }, { t: "Θ" }]
  },
  {
    id: "e23d-1a", origin: { kind: "original" }, lecture: 1, theme: 4, year: 2023, term: "12. desember 2023", oppg: 1,
    title: "Insertion-Sort i beste tilfelle", source: SRC_23D,
    text: ["Hva er kjøretiden til Insertion-Sort i beste tilfelle?"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(\\lg n)$" }, { t: "$\\Theta(n \\lg n)$" }]
  },
  {
    id: "e22d-5", origin: { kind: "original" }, lecture: 1, theme: 2, year: 2022, term: "19. desember 2022", oppg: 5,
    title: "Nedre og øvre grense for et sammensatt uttrykk", source: SRC_22D,
    text: ["Gi nedre og øvre asymptotiske grenser for uttrykket n + Θ(n²) + O(n³)."],
    ownOptions: true,
    options: [{ t: "$\\Omega(n)$ og $\\mathcal{O}(n)$" }, { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n^2)$" }, { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n^3)$" }, { t: "$\\Omega(n^3)$ og $\\mathcal{O}(n^3)$" }]
  },
  {
    id: "e22d-6", origin: { kind: "original" }, lecture: 1, theme: 2, year: 2022, term: "19. desember 2022", oppg: 6,
    title: "Forenkle Ω-uttrykket", source: SRC_22D,
    text: ["Forenkle uttrykket Ω(n + Θ(n²) + O(n³))."],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n^2)$" }, { t: "$\\Omega(n^2)$" }, { t: "$\\Omega(n^3)$" }, { t: "$\\Theta(n^2)$" }]
  },
  {
    id: "e26a-5", origin: { kind: "original" }, lecture: 1, theme: 5, year: 2026, term: "3. august 2026", oppg: 5,
    title: "Er 2ⁿ⁺¹ = O(2ⁿ)?", source: SRC_26A,
    text: ["Stemmer følgende påstand?", "2ⁿ⁺¹ = O(2ⁿ)", "Forklar kort."],
    note: "Oppgaven er skrevet som 2ⁿ⁺¹, og løsningsforslaget bruker 2ⁿ⁺¹ = 2 · 2ⁿ.",
    ownOptions: true,
    options: [{ t: "Ja" }, { t: "Nei" }]
  },
  {
    id: "e26a-6", origin: { kind: "original" }, lecture: 1, theme: 5, year: 2026, term: "3. august 2026", oppg: 6,
    title: "Er 4ⁿ = O(2ⁿ)?", source: SRC_26A,
    text: ["Stemmer følgende påstand?", "4ⁿ = O(2ⁿ)", "Forklar kort."],
    ownOptions: true,
    options: [{ t: "Ja" }, { t: "Nei" }]
  },
  {
    id: "e23d-1b", origin: { kind: "original" }, lecture: "2a", support: true, theme: 1, year: 2023, term: "12. desember 2023", oppg: 1,
    title: "Fordelen med en tabell", source: SRC_23D,
    text: ["Hva er den største fordelen med en tabell (array) fremfor en lenket liste?"],
    ownOptions: true,
    options: [{ t: "Direkte oppslag (og innsetting) i konstant tid" }, { t: "Den bruker ikke noe minne" }, { t: "Den kan vokse uten grenser uten kostnad" }, { t: "Elementene ligger alltid sortert" }]
  },
  {
    id: "e25a-1", origin: { kind: "original" }, lecture: "2a", support: true, theme: 3, year: 2025, term: "5. august 2025", oppg: 1,
    title: "Lenkede lister mot tabeller", source: SRC_25A,
    text: ["Sammenlign lenkede lister (linked lists) med tabeller (arrays). Hvilke fordeler og ulemper har de, sammenlignet med hverandre? Forklar."],
    note: "Svaralternativene er laget for denne siden, ikke hentet fra eksamen. Løsningsforslaget forventer forklaring av oppslag og innsetting/endring, gjerne også minnebruk og utvidelse.",
    ownOptions: true,
    options: [
      { t: "Tabell: rask oppslag. Lenket liste: rask innsetting og sletting når du har pekeren." },
      { t: "Lenket liste: rask oppslag. Tabell: rask innsetting." },
      { t: "De har samme kjøretid for alle operasjoner." },
      { t: "Lenkede lister bruker alltid mindre minne." }
    ]
  },
  {
    id: "e22d-2", origin: { kind: "original" }, lecture: "2a", support: true, theme: 2, year: 2022, term: "19. desember 2022", oppg: 2,
    title: "Hvordan ser køen ut?", source: SRC_22D,
    text: ["Q = <0, 0, 0, 0, 0, 0, 0, 0, 0, 0> er en tabell brukt til å implementere en FIFO-kø.", "Utfør følgende prosedyre: 1 Q.head = 1, 2 Q.tail = 2, 3 Enqueue(Q, 1), 4 Enqueue(Q, 2), 5 Q.head = 9, 6 Q.tail = 10, 7 Enqueue(Q, 3), 8 Enqueue(Q, 4).", "Hvordan ser Q ut etterpå?"],
    ownOptions: true,
    options: [
      { t: "<4, 1, 2, 0, 0, 0, 0, 0, 0, 3>" },
      { t: "<3, 4, 1, 2, 0, 0, 0, 0, 0, 0>" },
      { t: "<0, 1, 2, 0, 0, 0, 0, 0, 0, 0>" },
      { t: "<0, 0, 0, 0, 0, 0, 0, 0, 0, 0>" }
    ]
  },
  {
    id: "e24a-1", origin: { kind: "original" }, lecture: "2a", support: true, theme: 2, year: 2024, term: "5. august 2024", oppg: 1,
    title: "Det sensurerte linjen i Enqueue", source: SRC_24A,
    text: ["Det følgende er hentet fra Enqueue:", "1  Q[Q.tail] = x", "2  if Q.tail == Q.size", "3    ______", "4  else Q.tail = Q.tail + 1", "Hva skal den sensurerte biten være?"],
    ownOptions: true,
    options: [{ t: "Q.tail = 1" }, { t: "Q.tail = 0" }, { t: "Q.tail = Q.size" }, { t: "Q.tail = Q.head" }]
  },
  {
    id: "e24a-5", origin: { kind: "original" }, lecture: "2a", support: true, theme: 4, year: 2024, term: "5. august 2024", oppg: 5,
    title: "Hva er kollisjon?", source: SRC_24A,
    text: ["I en hashtabell med hashfunksjon h, hva vil det si at nøklene k1 og k2 kolliderer?"],
    ownOptions: true,
    options: [
      { t: "h(k1) = h(k2)" },
      { t: "k1 < k2" },
      { t: "k1 og k2 er lagt i ulike bøtter" },
      { t: "Tabellen er full" }
    ]
  },
  {
    id: "e24d-3", origin: { kind: "original" }, lecture: "2a", support: true, theme: 4, year: 2024, term: "9. desember 2024", oppg: 3,
    title: "En dårlig hashfunksjon", source: SRC_24D,
    text: ["Hvordan vurderer du følgende hashfunksjon? Forklar kort.", "$h(k) = \\min\\{m, 2^k\\}$", "Spørsmålet er altså hvor god eller dårlig hashfunksjonen er, og hvorfor. Her er k et positivt heltall og m er størrelsen på hashtabellen."],
    ownOptions: true,
    options: [
      { t: "God: den sprer nøklene jevnt over tabellen." },
      { t: "Dårlig: de fleste nøkler får h(k) = m og kolliderer." },
      { t: "Perfekt: ingen nøkler kolliderer." },
      { t: "Nøytral: den gir samme spredning som k mod m." }
    ]
  },
  {
    id: "e22d-4", origin: { kind: "original" }, lecture: "2a", support: true, theme: 4, year: 2022, term: "19. desember 2022", oppg: 4,
    title: "Hva brukes kjeding til?", source: SRC_22D,
    text: ["Hva brukes kjeding (chaining) til?", "Du trenger ikke forklare hvordan det fungerer."],
    ownOptions: true,
    options: [
      { t: "Til å håndtere kollisjoner i hashtabeller" },
      { t: "Til å sortere tabeller i lineær tid" },
      { t: "Til å finne korteste vei i grafer" },
      { t: "Til å øke størrelsen på en tabell uten kopiering" }
    ]
  },
  {
    id: "e24a-6", origin: { kind: "original" }, lecture: "2a", support: true, theme: 5, year: 2024, term: "5. august 2024", oppg: 6,
    title: "Amortisert kjøretid for Table-Insert", source: SRC_24A,
    text: ["Hva er den amortiserte kjøretiden til Table-Insert?", "Det er altså snakk om innsetting i en dynamisk tabell, der vi enten kan sette elementet rett inn, om det er plass, eller må allokere en ny og større tabell ellers. Oppgi svaret med Θ-notasjon."],
    ownOptions: true,
    options: [{ t: "$\\Theta(1)$" }, { t: "$\\Theta(n)$" }, { t: "$\\Theta(\\lg n)$" }, { t: "$\\Theta(n^2)$" }]
  },
  {
    id: "e16d-4", origin: { kind: "original" }, lecture: "2a", support: true, theme: 2, year: 2016, term: "17. desember 2016", oppg: 4,
    title: "Pop og Push på en tabell", source: SRC_16D,
    text: ["La tabellen S[1 . . 10] være ⟨50, 70, 45, 15, 72, 41, 61, 22, 26, 64⟩ og la S.top = 5. Utfør så følgende utsagn, i rekkefølge:", "1  x = Pop(S)", "2  y = Pop(S)", "3  Push(S, x)", "4  Push(S, y)", "Hva er innholdet i tabellen S nå?", "Merk: Det spørres her om innholdet i hele tabellen, ikke bare i stakken."],
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "⟨50, 70, 45, 72, 15, 41, 61, 22, 26, 64⟩" },
      { t: "⟨50, 70, 45, 15, 72, 41, 61, 22, 26, 64⟩" },
      { t: "⟨50, 70, 45, 15, 41, 72, 61, 22, 26, 64⟩" },
      { t: "⟨64, 26, 22, 61, 41, 72, 15, 45, 70, 50⟩" }
    ]
  },
  {
    id: "e18d-11", origin: { kind: "adapted", detail: "Teksten er kortet ned, og de to figurene er ikke med." }, lecture: "2a", support: true, theme: 2, year: 2018, term: "10. desember 2018", oppg: 11,
    title: "Finn head og tail i en full kø", source: SRC_18D,
    text: ["Din venn Gløgsund har satt inn n ulike tall i stigende rekkefølge i en FIFO-kø Q, implementert som en tabell. Køen er full, så tabellen inneholder kun elementene hun har satt inn. Elementene utgjør enten ett stigende segment, ⟨x1, …, xn⟩, eller to stigende segmenter, ⟨xk, …, xn, x1, …, xk−1⟩, der xi < xi+1 for i = 1 … n−1.", "Gløgsund har glemt hvor køen starter og slutter, altså Q.head og Q.tail. Beskriv en algoritme som finner dem så effektivt som mulig. Hva blir kjøretiden?"],
    ownOptions: true,
    options: [
      { t: "Lineært søk gjennom tabellen til vi finner det minste elementet. Θ(n)." },
      { t: "Binærsøk etter splittpunktet, der xi > xi+1. Θ(lg n)." },
      { t: "Sorter tabellen først, og les av head og tail. Θ(n lg n)." },
      { t: "Sammenlign alle par av elementer. Θ(n²)." }
    ]
  },
  {
    id: "o2a-5", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 5,
    title: "Radvis lagring av en matrise", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi har en matrise som vist under. Vi lagrer matrisen radvis (row-major) i en tabell. Hvordan vil tabellen se ut?"],
    ownOptions: true,
    options: [
      { t: "⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩" },
      { t: "⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩" },
      { t: "⟨17, 4, 9, 67, 39, 32, 15, 8, 1⟩" },
      { t: "⟨1, 32, 9, 8, 39, 4, 15, 67, 17⟩" }
    ]
  },
  {
    id: "o2a-6", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 6,
    title: "Kolonnevis lagring av en matrise", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi har den samme matrisen som i forrige oppgave. Vi lagrer matrisen kolonnevis (column-major) i en tabell. Hvordan vil tabellen se ut?"],
    ownOptions: true,
    options: [
      { t: "⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩" },
      { t: "⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩" },
      { t: "⟨1, 32, 9, 8, 39, 4, 15, 67, 17⟩" },
      { t: "⟨17, 4, 9, 67, 39, 32, 15, 8, 1⟩" }
    ]
  },
  {
    id: "o2a-7", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 7,
    title: "PUSH på en stakk", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Anta at du har en stakk S = ⟨12, 21, 20, 30, 39, 26, 7⟩, der elementet helt til høyre, 7, er toppen av stakken.", "Hvordan vil innholdet i stakken se ut etter PUSH(S, 2), gitt at det er plass til flere elementer?"],
    ownOptions: true,
    options: [
      { t: "⟨12, 21, 20, 30, 39, 26, 7, 2⟩" },
      { t: "⟨21, 20, 30, 39, 26, 7⟩" },
      { t: "⟨12, 21, 20, 30, 39, 26, 2⟩" },
      { t: "⟨2, 12, 21, 20, 30, 39, 26, 7⟩" }
    ]
  },
  {
    id: "o2a-9", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 9,
    title: "DEQUEUE på en kø", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Anta at du har en kø Q = ⟨35, 28, 7, 6, 40, 2⟩, der elementet helt til høyre, 2, er hodet (head) i køen.", "Hvordan vil innholdet i køen se ut etter DEQUEUE(Q)?"],
    ownOptions: true,
    options: [
      { t: "⟨35, 28, 7, 6, 40⟩" },
      { t: "⟨28, 7, 6, 40, 2⟩" },
      { t: "⟨35, 28, 7, 6, 40, 0⟩" },
      { t: "⟨0, 28, 7, 6, 40, 2⟩" }
    ]
  },
  {
    id: "o2a-13", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 13,
    title: "Sletting i lenket liste", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi skal slette et element fra en lenket liste. Hva blir kjøretiden i verste tilfelle om vi har en peker til elementet vi skal slette?"],
    ownOptions: true,
    options: [
      { t: "$\\mathcal{O}(1)$ for både enkel- og dobbel-lenket liste" },
      { t: "$\\mathcal{O}(n)$ for en enkel-lenket liste og $\\mathcal{O}(1)$ for en dobbel-lenket liste" },
      { t: "$\\mathcal{O}(1)$ for en enkel-lenket liste og $\\mathcal{O}(n)$ for en dobbel-lenket liste" },
      { t: "$\\mathcal{O}(n)$ for både enkel- og dobbel-lenket liste" }
    ]
  },
  {
    id: "o2a-14", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 14,
    title: "Nøkkel og hash", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Du får oppgitt at x.key = m og h(m) = j, der h er en hashfunksjon. Da er ..."],
    ownOptions: true,
    options: [
      { t: "m elementet, x nøkkelen og j hashen" },
      { t: "j elementet, m nøkkelen og x hashen" },
      { t: "x elementet, j nøkkelen og m hashen" },
      { t: "x elementet, m nøkkelen og j hashen" }
    ]
  },
  {
    id: "o2a-16", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 16,
    title: "Hva er en god hashfunksjon?", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Hvis en hashfunksjon sies å være en god hashfunksjon for en hashtabell, betyr dette at ..."],
    ownOptions: true,
    options: [
      { t: "Hashfunksjonen fordeler nøklene omtrentlig uniformt over hashtabellen." },
      { t: "Ikke noe spesielt. Det finnes ingen dårlige og gode hashfunksjoner, alle er like gode." },
      { t: "Gitt at hashtabellen har størrelse n vil det ikke kunne oppstå kollisjoner før det er lagt til n elementer i hashtabellen." }
    ]
  },
  {
    id: "o2a-21", origin: { kind: "exercise" }, lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 21,
    title: "Hvorfor amortisert analyse?", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Hvorfor er amortisert analyse i mange tilfeller bedre enn å beregne kjøretiden i verste tilfelle?"],
    ownOptions: true,
    options: [
      { t: "Amortisert analyse er raskere å beregne." },
      { t: "Amortisert analyse gir også en nedre grense." },
      { t: "Man kan få et ugyldig svar om man prøver å beregne kjøretiden i verste tilfelle." },
      { t: "Å bruke kjøretiden for verste tilfelle kan være for pessimistisk." }
    ]
  },
  {
    id: "e25d-9", origin: { kind: "original" }, lecture: 13, theme: 1, year: 2025, term: "15. desember 2025", oppg: 9,
    title: "Hvilken vei skal reduksjonen gå?", source: SRC_25D,
    text: ["Du studerer et problem P, og vil sammenligne det med et annet, kjent problem Q ved å finne en effektiv reduksjon. Hvilken vei vil du redusere for å vise hva? Forklar kort."],
    ownOptions: true,
    options: [
      { t: "Reduser alltid fra P til Q" },
      { t: "Hvis Q er vanskelig, reduser fra Q til P. Hvis Q er lett, reduser fra P til Q." },
      { t: "Reduser alltid fra Q til P" },
      { t: "Retningen spiller ingen rolle" }
    ]
  },
  {
    id: "e22d-14", origin: { kind: "original" }, lecture: 13, theme: 1, year: 2022, term: "19. desember 2022", oppg: 14,
    title: "Grafisomorfi og faktorisering", source: SRC_22D,
    text: ["Din venn Smartnes mener at grafisomorfi er minst like vanskelig som faktorisering. For å etablere dette tenker hun å vise at en løsning på det ene problemet kan, med litt ekstra beregning, brukes til å løse det andre. Forklar hvilket problem sin løsning som i så fall må kunne brukes på det andre problemet, og hvorfor det fører til den ønskede konklusjonen."],
    ownOptions: true,
    options: [
      { t: "Faktorisering må kunne løses ved hjelp av grafisomorfi (F ≤P G)" },
      { t: "Grafisomorfi må kunne løses ved hjelp av faktorisering (G ≤P F)" },
      { t: "Begge kan reduseres til hverandre, så de er like vanskelige" },
      { t: "Ingen reduksjon trengs, fordi grafisomorfi alltid er lettere" }
    ]
  },
  {
    id: "e24a-18", origin: { kind: "original" }, lecture: "2b", theme: 4, support: true, year: 2024, term: "5. august 2024", oppg: 18,
    title: "Reduksjoner mellom A og B", source: SRC_24A,
    text: ["Din venn Lurvik studerer to beslutningsproblemer, A og B, der han har en eksponentiell algoritme for A og en polynomisk algoritme for B. Han har vist at A ikke kan løses raskere enn eksponentielt. Lurvik har også funnet reduksjoner fra A til B og fra B til A. Hva kan du si om kjøretiden til hver av disse reduksjonene? Forklar kort.", "Om vi ser på A og B som formelle språk, har Lurvik altså funnet to reduksjonsfunksjoner f og g, der $x \\in A$ hvis og bare hvis $f(x) \\in B$, og $x \\in B$ hvis og bare hvis $g(x) \\in A$.", "Spørsmålet er hva du kan si om kjøretiden som kreves for å beregne reduksjonsfunksjonene f og g.", "I pensum antas en reduksjon generelt å ha polynomisk kjøretid, men her kan du se bort fra det."],
    ownOptions: true,
    options: [
      { t: "Reduksjonen fra A til B må være minst eksponentiell, ellers kunne A løses raskere enn eksponentielt." },
      { t: "Reduksjonen fra B til A må være polynomisk, fordi B er polynomisk." },
      { t: "Begge reduksjonene må være polynomiske." },
      { t: "Reduksjonene er uten betydning, fordi A og B er like vanskelige." }
    ]
  },
  {
    id: "o2b-2", origin: { kind: "exercise" }, lecture: "2b", theme: 1, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 2,
    title: "Sudoku: hvilken type problem?", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Funksjonen mystery(grid) går gjennom alle måter å fylle ut et delvis utfylt sudokubrett på, og returnerer True hvis en av dem er gyldig, ellers False."],
    ownOptions: true,
    options: [
      { t: "Et verifikasjonsproblem" },
      { t: "Et beslutningsproblem" },
      { t: "Et optimeringsproblem" },
      { t: "Et søkeproblem" }
    ]
  },
  {
    id: "o2b-3", origin: { kind: "exercise" }, lecture: "2b", theme: 1, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 3,
    title: "Sudoku: returnerer en løsning", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Funksjonen another_mystery(grid) går gjennom alle fullføringer og returnerer den første gyldige, eller None hvis det ikke finnes noen."],
    ownOptions: true,
    options: [
      { t: "Et verifikasjonsproblem" },
      { t: "Et beslutningsproblem" },
      { t: "Et optimeringsproblem" },
      { t: "Et søkeproblem" }
    ]
  },
  {
    id: "o2b-4", origin: { kind: "exercise" }, lecture: "2b", theme: 1, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 4,
    title: "Verifisering mot søk", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi definerer verify(grid, completed), som bare sjekker om completed er en gyldig fullføring av grid. Hva er tidskompleksiteten til verify sammenlignet med mystery?"],
    ownOptions: true,
    options: [
      { t: "Begge har eksponentiell kjøretid i verste tilfelle." },
      { t: "Begge har polynomisk kjøretid." },
      { t: "verify har eksponentiell kjøretid, mens mystery har polynomisk kjøretid." },
      { t: "verify har polynomisk kjøretid som funksjon av antall ruter, mens mystery har eksponentiell kjøretid som funksjon av antall tomme ruter." }
    ]
  },
  {
    id: "o2b-6", origin: { kind: "exercise" }, lecture: "2b", theme: 3, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 6,
    title: "Hvilken reduksjon viser hva?", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["La FOO, BAR og BAZ være tre problemer. Du vet at FOO er vanskelig og at BAZ er enkelt, men nå vil du finne ut noe om BAR. Hvilke av disse utsagnene stemmer?"],
    ownOptions: true,
    options: [
      { t: "For å finne ut om BAR er vanskelig, kan du redusere fra BAR til FOO." },
      { t: "For å finne ut om BAR er enkelt, kan du redusere fra BAZ til BAR." },
      { t: "For å finne ut om BAR er minst like vanskelig som FOO, kan du redusere fra FOO til BAR." },
      { t: "Gitt det du vet, kan du ikke finne ut noe om BAR." }
    ]
  },
  {
    id: "o2b-7", origin: { kind: "exercise" }, lecture: "2b", theme: 4, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 7,
    title: "Kjøretiden til en reduksjon", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["La X og Y være beslutningsproblemer. Du har en algoritme med eksponentiell kjøretid som løser X, og en algoritme med polynomisk kjøretid som løser Y. Du har bevist at X ikke kan løses raskere enn eksponentielt. Hvilke av disse utsagnene stemmer?"],
    ownOptions: true,
    options: [
      { t: "Hvis du kan redusere fra X til Y, må reduksjonen ha eksponentiell kjøretid." },
      { t: "Hvis du kan redusere fra Y til X, må reduksjonen ha polynomisk kjøretid." },
      { t: "Hvis du kan redusere fra Y til X, betyr det at den polynomiske algoritmen for Y ikke kan være riktig." },
      { t: "Det er umulig å redusere fra X til Y." }
    ]
  },
  {
    id: "o2b-9", origin: { kind: "exercise" }, lecture: "2b", theme: 2, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 9,
    title: "Hva returnerer reduksjonen?", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Du ønsker å løse INDEPENDENT-SET ved å redusere til CLIQUE. Gitt en graf G og et tall k, hva skal reduksjonen returnere?"],
    ownOptions: true,
    options: [
      { t: "Komplementet av G og samme k" },
      { t: "G og samme k" },
      { t: "Komplementet av G og k − 1" },
      { t: "G med alle kanter fjernet og k" }
    ]
  }
];

