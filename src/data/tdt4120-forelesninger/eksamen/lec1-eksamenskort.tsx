// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
// Eksamenskort for forelesning 1. Oppgavetekst er hentet fra eksamensfilene på Google Disk.
// ownOptions: true betyr at svaralternativene er laget av meg (ikke fra eksamen).
// Markup i tekst: [[farge:tekst]] gir farget tekst. Farger: blue, purple, teal, orange, pink, green, red.
export const SRC_23A = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1EPZ-c88kdW5Ze0jX7fXm-oFdKEI2lL4G/view", losn: "2023.aug.tdt4120.losn.no.pdf" };
export const SRC_23D = { oppg: "2023.des.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1I4eJqraqFJ52-0YDRAhoJqg5Gj1nkKWR/view", losn: "2023.des.tdt4120.losn.no.pdf" };
export const SRC_24A = { oppg: "2024.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1Kl9VfwApGHXUa7vtxSy5W7hCizbuH9ba/view", losn: "2024.aug.tdt4120.losn.no.pdf" };
export const SRC_24D = { oppg: "2024.des.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1Mh9F4CxoY9d62xixuo2T_KIIr7FDdmvn/view", losn: "2024.des.tdt4120.losn.no.pdf" };
export const SRC_25A = { oppg: "2025.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1fN1qucb63sGdNauY4KfT9suDi0pAZabI/view", losn: "2025.aug.tdt4120.losn.no.pdf" };
export const SRC_25D = { oppg: "2025.des.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1x3s3EHlpQDm97VCeDgCJsc9VUGlBfAZe/view", losn: "2025.des.tdt4120.losn.no.pdf" };
// The NTNU paper ends with this question. The bank still checks that each preceding number is represented.
export const SRC_26A = { finalQuestionId: "e26a-20", oppg: "2026.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1C94UA40bj_4G8SGG5aja1o5Ek5rJoxHt/view", losn: "2026.aug.tdt4120.losn.no.pdf" };
export const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", losn: "2016.des.tdt4120.losn.no.pdf" };
export const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", losn: "2018.des.tdt4120.losn.no.pdf" };
export const SRC_22D = { oppg: "2022.des.tdt4120.oppg.no.pdf", oppgUrl: "https://drive.google.com/file/d/1EOBWEAebhwgVwYWaDrDIPnUpEG3OYq44/view", losn: "2022.des.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_1 = [
  {
    id: "e23a-1", lecture: 1, theme: 2, year: 2023, term: "10. august 2023", oppg: 1,
    fig: { f: "n2", title: "Antall tester i Fung-Sort", bands: [{ type: "Theta", g: "n2", c: 0.5, c2: 2 }], xMax: 8, interactive: false, math: "0,5·n² ≤ n² ≤ 2·n²  for alle n  ⇒  Θ(n²)" },
    title: "Kjøretiden til Fung-Sort", source: SRC_23A,
    text: ["Algoritme 1 sorterer tabellen A[1: n]. Hva er kjøretiden, som funksjon av n?", "Oppgi svaret i asymptotisk notasjon."],
    code: ["Fung-Sort(A, n)", "1  for i = 1 to n", "2    for j = 1 to n", "3      if A[i] < A[j]", "4        swap A[i] and A[j]"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n \\lg n)$", ok: false }, { t: "$\\Theta(n^2)$", ok: true }, { t: "$\\Theta(2^n)$", ok: false }],
    vis: { type: "table", head: ["i", "j-runder", "tester (linje 3)"], rows: [["1", "4", "4"], ["2", "4", "4"], ["3", "4", "4"], ["4", "4", "4"], ["Sum", "", "16 = 4²"]], hl: 4 },
    steps: [
      "Den ytre løkken kjører $n$ ganger.",
      "For hver verdi av $i$ kjører den indre løkken også $n$ ganger.",
      "Antall tester blir $n \\cdot n = n^2$.",
      "Algoritmen har ingen tidlig stopp, så den gjør alltid $n^2$ tester, uansett input.",
      "Svar: $\\Theta(n^2)$."
    ],
    thinking: [
      "Tell løkke for løkke, fra innerst til ytterst. Hvor mange ganger kjøres linje 3?",
      "Nøstede løkker som går fra 1 til n gir produkt: [[teal:n]] · [[teal:n]].",
      "Sjekk om algoritmen kan stoppe tidlig. Her kan den ikke det, så du får Θ og ikke bare O."
    ],
    traps: [
      { t: "$\\Theta(n)$", why: "Du har tenkt på ett pass gjennom tabellen. Men den indre løkken går gjennom hele tabellen for hver verdi av [[purple:i]]." },
      { t: "$\\Theta(n \\lg n)$", why: "Dette er typisk for Merge-Sort eller Heapsort. Fung-Sort deler ikke problemet opp, så logaritmen dukker ikke opp." },
      { t: "$\\Theta(2^n)$", why: "Eksponentiell vekst kommer når antall valg multipliseres for hvert nytt element. Her er det to nøstede løkker." }
    ],
    answer: "Den ytre løkken kjører n ganger, og for hver av dem kjører den indre n ganger: n · n = $n^2$ tester. Ingen tidlig stopp, så kjøretiden er $\\Theta(n^2)$."
  },
  {
    id: "e23a-9", lecture: 1, theme: 5, year: 2023, term: "10. august 2023", oppg: 9,
    fig: { f: "2^n", title: "Antall passord med k = 2 og n tegn", bands: [{ type: "O", g: "2^n", c: 1 }], xMax: 8, interactive: false, math: "2ⁿ ≤ 1 · kⁿ  for alle n  ⇒  O(kⁿ)" },
    title: "Brute force-passord", source: SRC_23A,
    text: ["Du skal finne et passord som består av n tegn fra et alfabet av størrelse k. Du prøver ett og ett passord (brute force). Hvor mange passord må du prøve før du finner det rette? Oppgi svaret i asymptotisk notasjon.", "Du kan anta at du kjenner både n og k."],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n \\cdot  k)$", ok: false }, { t: "$\\mathcal{O}(n^2)$", ok: false }, { t: "$\\mathcal{O}(k^n)$", ok: true }, { t: "$\\mathcal{O}(\\lg n)$", ok: false }],
    vis: { type: "table", head: ["n", "k", "alle passord", "antall forsøk"], rows: [["2", "2", "00, 01, 10, 11", "2² = 4"], ["3", "2", "000 … 111", "2³ = 8"], ["2", "26", "aa … zz", "26² = 676"]], hl: 1 },
    steps: [
      "Hvert av de $n$ tegnene kan være ett av $k$ tegn.",
      "Antall passord: $k \\cdot k \\cdot \\ldots \\cdot k = k^n$, med $n$ faktorer.",
      "I verste fall må du prøve alle $k^n$ passordene.",
      "Eksempel: med $n = 3$ og $k = 2$ er det $2^3 = 8$ forsøk."
    ],
    thinking: [
      "Prøv først et lite tall. Med n = 2 og k = 26 er det 26 · 26 = 676 passord.",
      "Når [[teal:n]] øker med 1, multipliseres antallet med [[green:k]]. Det er eksponentiell vekst."
    ],
    traps: [
      { t: "$\\mathcal{O}(n \\cdot  k)$", why: "Du har lagt sammen i stedet for å multiplisere. Valgene for hvert tegn ganges sammen." },
      { t: "$\\mathcal{O}(n^2)$", why: "Kvadratisk vekst kommer når arbeidet øker med n for hvert element. Her ganges k-ene sammen." },
      { t: "$\\mathcal{O}(\\lg n)$", why: "Logaritmisk vekst kommer når problemet halveres for hvert steg, som i binærsøk." }
    ],
    answer: "Det finnes [[green:k]]ⁿ mulige passord. I verste tilfelle må du prøve alle, så antallet er $\\mathcal{O}([[green:k]]^n)$."
  },
  {
    id: "e25d-2", lecture: 1, theme: 5, year: 2025, term: "15. desember 2025", oppg: 2,
    fig: { f: "n3p", title: "Θ(n³) betyr at n³ er både øvre og nedre grense", bands: [{ type: "Theta", g: "n3", c: 1, c2: 2 }], xMax: 8, math: "n³ ≤ n³ + n² + n ≤ 2·n³  for n ≥ 2" },
    title: "Lurvik velger O, Ω eller Θ", source: SRC_25D,
    text: ["Din venn Lurvik har klart å vise at to av følgende beskrivelser av kjøretiden til en algoritme er korrekte, men han husker ikke hvilke to:", "1. T(n) = O(n³)   2. T(n) = Ω(n³)   3. T(n) = Θ(n³)", "Sjefen hans har bedt ham velge ut én av beskrivelsene, og nå har Lurvik bedt deg om hjelp. Hvilken av de tre velger du (nummer 1, 2 eller 3)? Forklar kort hvorfor dette er et godt valg."],
    note: "Svaralternativene er de originale fra oppgaven.",
    options: [
      { t: "Nummer 1: T(n) = $\\mathcal{O}(n^3)$", ok: false },
      { t: "Nummer 2: T(n) = $\\Omega(n^3)$", ok: false },
      { t: "Nummer 3: T(n) = $\\Theta(n^3)$", ok: true }
    ],
    vis: { type: "table", head: ["Påstand", "Betyr", "Øvre grense?", "Nedre grense?"], rows: [["O(n³)", "høyst så raskt", "ja", "nei"], ["Ω(n³)", "minst så raskt", "nei", "ja"], ["Θ(n³)", "akkurat så raskt", "ja", "ja"]], hl: 2 },
    steps: [
      "[[blue:$\\mathcal{O}(n^3)$]] er en øvre grense. Kjøretiden vokser ikke raskere enn $n^3$.",
      "[[purple:$\\Omega(n^3)$]] er en nedre grense. Kjøretiden vokser minst like raskt som $n^3$.",
      "[[green:$\\Theta(n^3)$]] betyr at begge gjelder: $\\Theta(n^3)$ = $\\mathcal{O}(n^3)$ og $\\Omega(n^3)$.",
      "Lurvik har vist to av påstandene. De mulige parene er $\\{1, 2\\}$, $\\{1, 3\\}$ og $\\{2, 3\\}$.",
      "Inneholder paret 3, er 3 riktig. Er paret $\\{1, 2\\}$, gir O og Ω sammen Θ, altså 3.",
      "Alltid er 3 riktig, og 3 er den mest presise påstanden."
    ],
    thinking: [
      "Spør: hvilken påstand sier mest? Θ sier både øvre og nedre grense i én påstand.",
      "Når to påstander er sanne, sjekk om de tilsammen gir den tredje."
    ],
    traps: [
      { t: "Nummer 1: T(n) = $\\mathcal{O}(n^3)$", why: "O er bare en øvre grense. Den sier ikke at kjøretiden faktisk er så stor." },
      { t: "Nummer 2: T(n) = $\\Omega(n^3)$", why: "Ω er bare en nedre grense. Den sier ikke at kjøretiden ikke kan være mye større." }
    ],
    answer: "Jeg velger [[green:3, $\\Theta(n^3)$]]. Θ betyr at $n^3$ er både øvre og nedre grense. Har Lurvik vist to påstander, gir de alltid Θ."
  },
  {
    id: "e25d-4", lecture: 1, theme: 4, year: 2025, term: "15. desember 2025", oppg: 4,
    fig: { f: "n2h", title: "Gjennomsnitt lik verste tilfelle", bands: [{ type: "Theta", g: "n2", c: 0.25, c2: 0.5 }], xMax: 12, math: "¼·n² ≤ n²/2 − n/2 ≤ ½·n²  for n ≥ 2" },
    title: "Eksempel: gjennomsnitt lik verste tilfelle", source: SRC_25D,
    text: ["Lurvik og Smartnes har en heftig diskusjon. Smartnes mener man kan ha en algoritme med ulik asymptotisk kjøretid i beste og verste tilfelle, der den gjennomsnittlige kjøretiden likevel er lik én av de to. Lurvik mener dette er umulig, siden gjennomsnittet y av x og z alltid vil ligge imellom dem, altså x < y < z.", "Bruk et eksempel fra pensum for å vise at Smartnes har rett. Forklar kort hvorfor det er mulig."],
    note: "Svaralternativene er laget for denne siden, ikke hentet fra eksamen. Spørsmålet ber om en algoritme fra pensum.",
    ownOptions: true,
    options: [{ t: "Insertion-Sort", ok: true }, { t: "Merge-Sort", ok: false }, { t: "Build-Max-Heap", ok: false }, { t: "Counting-Sort", ok: false }],
    vis: { type: "bars", items: [
      { label: "Beste: 0 flytt (n − 1 = 7 sammenligninger)", value: 0, color: "var(--teal)" },
      { label: "Gjennomsnitt: n(n−1)/4", value: 14, color: "var(--purple)" },
      { label: "Verste tilfelle: n(n−1)/2", value: 28, color: "var(--orange)" }
    ] },
    steps: [
      "Insertion-Sort har beste tilfelle [[teal:$\\Theta(n)$]], verste tilfelle [[orange:$\\Theta(n^2)$]] og gjennomsnitt [[purple:$\\Theta(n^2)$]].",
      "Beste og verste tilfelle er ulike ([[teal:n]] og [[orange:$n^2$]]). Gjennomsnittet er lik verste tilfelle.",
      "Gjennomsnittlig antall flytt er ca. [[purple:n(n−1)/4]]. Verste tilfelle er [[orange:n(n−1)/2]]. Begge er $\\Theta(n^2)$, men konstantene er ulike.",
      "Smartnes har derfor rett: gjennomsnittet er lik ett av ytterpunktene uten at de to ytterpunktene er like.",
      "Heapsort kan også brukes. Anta at input med sannsynlighet 1/2 har bare like nøkler, og ellers er en uniform permutasjon av ulike nøkler. Da er beste tid $\\Theta(n)$, mens både snittet og verste tid er $\\Theta(n\\lg n)$."
    ],
    thinking: [
      "Finn en algoritme der beste og verste tilfelle er ulike. Da må du sjekke om gjennomsnittet er lik ett av dem.",
      "Merge-Sort, Build-Max-Heap og Counting-Sort har samme asymptotiske kjøretid i beste og verste tilfelle for faste størrelsesparametre."
    ],
    traps: [
      { t: "Merge-Sort", why: "Merge-Sort har Θ(n lg n) i alle tilfeller. Beste og verste er like, så det finnes ingen forskjell å vise." },
      { t: "Build-Max-Heap", why: "Build-Max-Heap tar Θ(n) både i beste og verste tilfelle." },
      { t: "Counting-Sort", why: "Counting-Sort har Θ(n + k) i alle tilfeller. Beste og verste er like." }
    ],
    answer: "Insertion-Sort: [[teal:$\\Theta(n)$]] beste, [[orange:$\\Theta(n^2)$]] verste, [[purple:$\\Theta(n^2)$]] gjennomsnitt. Gjennomsnittet er lik verste tilfelle, fordi Θ ikke viser konstantene."
  },
  {
    id: "e26a-2", lecture: 1, theme: 4, year: 2026, term: "3. august 2026", oppg: 2,
    fig: { f: "n2h", title: "Insertion-Sort: øvre grense for verste, nedre grense for beste", bands: [{ type: "O", g: "n2", c: 1 }, { type: "Omega", g: "n", c: 1 }], xMax: 12, interactive: false, math: "Ω(n) ≤ f(n) ≤ O(n²)" },
    title: "Kjøretiden til Insertion-Sort", source: SRC_26A,
    text: ["Hva er kjøretiden til Insertion-Sort?", "Oppgi både øvre og nedre grense, om mulig kombinert vha. Θ-notasjon."],
    note: "Oppgaveteksten er gjengitt fra løsningsforslaget.",
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2)$", ok: false }, { t: "$\\mathcal{O}(n^2)$ og $\\Omega(n)$", ok: true }, { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n)$", ok: false }, { t: "$\\Theta(n)$", ok: false }],
    vis: { type: "bars", items: [
      { label: "Beste (sortert): n − 1 testet", value: 5, color: "var(--teal)" },
      { label: "Verste (synkende): n(n−1)/2", value: 15, color: "var(--orange)" }
    ] },
    steps: [
      "Beste tilfelle: tabellen er sortert, så while-testen er usann med én gang for hver $j$.",
      "Det gir $\\sum_{j=2}^{n} 1 = n - 1 = \\Theta(n)$, altså nedre grense $\\Omega(n)$.",
      "Verste tilfelle: tabellen er synkende, og hver $key$ må flyttes helt til starten.",
      "Det gir $\\sum_{j=2}^{n} (j - 1) = \\frac{n(n-1)}{2} = \\Theta(n^2)$, altså øvre grense $O(n^2)$.",
      "Beste og verste tilfelle er ulike, så vi kan ikke oppgi én $\\Theta$ for alle input. Vi oppgir øvre og nedre grense."
    ],
    thinking: [
      "Finn først beste og verste tilfelle. Hva betyr hvert av dem for antall flytt?",
      "Verste tilfelle gir øvre grense (O), beste tilfelle gir nedre grense (Ω)."
    ],
    traps: [
      { t: "$\\Theta(n^2)$", why: "Dette gjelder bare verste tilfelle. Beste tilfelle er Θ(n), så det finnes ingen felles Θ." },
      { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n)$", why: "Grensene er snudd. Verste tilfelle gir O(n²), og beste tilfelle gir Ω(n)." },
      { t: "$\\Theta(n)$", why: "Dette er beste tilfelle. Verste tilfelle er kvadratisk." }
    ],
    answer: "Insertion-Sort er [[orange:$\\mathcal{O}(n^2)$]] i verste tilfelle og [[teal:$\\Omega(n)$]] i beste tilfelle."
  },
  {
    id: "e25d-12", lecture: 1, theme: 2, year: 2025, term: "15. desember 2025", oppg: 12,
    fig: { f: "n3p", title: "Tre nøstede løkker", bands: [{ type: "Theta", g: "n3", c: 1, c2: 2 }], xMax: 8, math: "n + n² + n³ = Θ(n³)" },
    title: "Tre nøstede løkker", source: SRC_25D,
    text: ["Hvor mye øker m om du utfører følgende prosedyre?", "Oppgi svaret i Θ-notasjon, som funksjon av n. Forklar kort."],
    code: ["1  for i = 1 to n", "2    m = m + 1", "3    for j = 1 to n", "4      m = m + 1", "5      for k = 1 to n", "6        m = m + 1"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(n^3)$", ok: true }, { t: "$\\Theta(n⁴)$", ok: false }],
    vis: { type: "bars", items: [
      { label: "Linje 2 (i-løkken, m = m + 1): n", value: 3, color: "var(--blue)" },
      { label: "Linje 4 (j-løkken): n²", value: 9, color: "var(--purple)" },
      { label: "Linje 6 (k-løkken): n³", value: 27, color: "var(--pink)" }
    ] },
    steps: [
      "Linje 2 kjøres $n$ ganger og øker $m$ med $n$.",
      "Linje 4 kjøres $n \\cdot n = n^2$ ganger.",
      "Linje 6 kjøres $n \\cdot n \\cdot n = n^3$ ganger.",
      "Totalt: $n + n^2 + n^3 = \\Theta(n^3)$, fordi $n^3$ vokser raskest.",
      "Eksempel med $n = 3$: $3 + 9 + 27 = 39$."
    ],
    thinking: ["Tell hver linje for seg. Hver ny nøstet løkke gir en ny faktor n."],
    traps: [
      { t: "$\\Theta(n)$", why: "Du har bare sett på den ytre løkken. Linje 4 og 6 kjøres også mange ganger." },
      { t: "$\\Theta(n^2)$", why: "Du har glemt den tredje løkken. Den gir det største bidraget." },
      { t: "$\\Theta(n⁴)$", why: "Du har lagt til en faktor n for mye. Det er tre nøstede løkker." }
    ],
    answer: "Linje 2 gir [[blue:n]], linje 4 gir [[purple:$n^2$]], linje 6 gir [[pink:$n^3$]]. Summen er [[green:$\\Theta(n^3)$]]."
  },
  {
    id: "e25d-13", lecture: 1, theme: 2, year: 2025, term: "15. desember 2025", oppg: 13,
    fig: { f: "2^n", title: "Summen 2ⁿ − 1 er Θ(2ⁿ)", bands: [{ type: "Theta", g: "2^n", c: 0.5, c2: 1 }], xMax: 10, math: "½·2ⁿ ≤ 2ⁿ − 1 ≤ 2ⁿ  for n ≥ 1" },
    title: "Løkke der k dobles", source: SRC_25D,
    text: ["Hvor mye øker m om du utfører følgende prosedyre?", "Oppgi svaret i Θ-notasjon, som funksjon av n. Forklar kort."],
    code: ["1  k = 1", "2  for i = 1 to n", "3    m = m + k", "4    k = k + k"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(2^n)$", ok: true }, { t: "$\\Theta(n^n)$", ok: false }],
    vis: { type: "table", head: ["runde i", "k før linje 3", "m øker med", "m etter runden"], rows: [["1", "1", "1", "1"], ["2", "2", "2", "3"], ["3", "4", "4", "7"], ["4", "8", "8", "15"]], hl: 2 },
    steps: [
      "$k$ starter på 1. I hver runde legges $k$ til $m$, og så dobles $k$.",
      "Verdiene av $k$ blir $1, 2, 4, 8, \\ldots$",
      "$m$ øker med $1 + 2 + 4 + \\ldots + 2^{n-1} = 2^n - 1$.",
      "Og $2^n - 1 = \\Theta(2^n)$."
    ],
    thinking: [
      "Skriv ut de første verdiene av k i en tabell. Da ser du mønsteret.",
      "Summen av toerpotenser er én mindre enn neste toerpotens."
    ],
    traps: [
      { t: "$\\Theta(n^2)$", why: "Du har tenkt at k vokser lineært. Men k dobles, så det blir eksponentielt." },
      { t: "$\\Theta(n)$", why: "Dette ville vært riktig om k ble lagt til med en fast verdi, ikke doblet." },
      { t: "$\\Theta(n^n)$", why: "Summen har bare n ledd, og hvert ledd er høyst 2ⁿ⁻¹." }
    ],
    answer: "[[green:k]] blir 1, 2, 4, …, $2^{n-1}$. Summen er $2^n - 1$, altså $\\Theta(2^n)$."
  },
  {
    id: "e25a-5", lecture: 1, theme: 4, year: 2025, term: "5. august 2025", oppg: 5,
    title: "Prosedyren Too-Tired-For-This", source: SRC_25A,
    text: ["Se prosedyren i algoritme 1. Hva er kjøretiden i beste og verste tilfelle? Hva kan prosedyren brukes til? Forklar."],
    code: ["Too-Tired-For-This(X, n, k)", "1  for i = 2 to n", "2    y = X[i]", "3    j = i − 1", "4    while j > 0 and X[j] > y and j ≥ i − k", "5      X[j + 1] = X[j]", "6      j = j − 1", "7    X[j + 1] = y", "8  if j > 0 and X[j] > y", "9    return false", "10 return true"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(kn)$", ok: true }, { t: "$\\Theta(n \\lg n)$", ok: false }, { t: "$\\Theta(k)$", ok: false }],
    note: "Svaralternativene er laget for denne siden, ikke hentet fra eksamen. Spørsmålet her er verste tilfelle.",
    vis: { type: "bars", items: [
      { label: "Sortert X (beste): n", value: 8, color: "var(--teal)" },
      { label: "Synkende X (verste), k = 3: kn", value: 24, color: "var(--orange)" }
    ] },
    steps: [
      "Prosedyren er Insertion-Sort med en grense: løkken i linje 4 stopper etter høyst [[green:k]] flytt per element.",
      "[[teal:Beste tilfelle]]: $X$ er sortert. Linje 4 er usann med én gang, så det blir $n - 1$ runder, altså $\\Theta(n)$.",
      "[[orange:Verste tilfelle]]: hvert element flyttes [[green:k]] ganger. Det gir $(n - 1) \\cdot k$ flytt, altså $\\Theta(kn)$.",
      "Prosedyren passer derfor til nesten sorterte tabeller, der hvert element bare må flyttes et lite stykke."
    ],
    thinking: ["Spør: hvor mange flytt kan hvert element ha? Her er svaret k, på grunn av betingelsen i linje 4."],
    traps: [
      { t: "$\\Theta(n)$", why: "Det er beste tilfelle, ikke verste. Synkende input gir full bruk av den indre løkken, opp til k ganger per element." },
      { t: "$\\Theta(n \\lg n)$", why: "Dette er Merge-Sort. Denne prosedyren bruker bare Insertion-Sort-strukturen." },
      { t: "$\\Theta(k)$", why: "Du har glemt at den ytre løkken går gjennom alle n elementene." }
    ],
    answer: "Beste tilfelle $\\Theta(n)$, verste tilfelle [[orange:$\\Theta(kn)$]]. Prosedyren er Insertion-Sort med en grense på k flytt per element."
  },
  {
    id: "e24d-9", lecture: 1, theme: 2, year: 2024, term: "9. desember 2024", oppg: 9,
    fig: { f: "n", title: "Ytre løkke er Ω(n)", bands: [{ type: "Omega", g: "n", c: 1 }], xMax: 10, interactive: false, math: "Vi vet bare en nedre grense: Ω(n)" },
    title: "To løkker med Ω og O", source: SRC_24D,
    text: ["Hva er kjøretiden til følgende prosedyre, som funksjon av n?", "1 for i = 1 to Ω(n)", "2   for j = 1 to O(n)", "3     print \"Hello, world!\"", "De asymptotiske operatorene representerer her ukjente men reelle funksjoner, på samme måte som når de f.eks. brukes i aritmetiske uttrykk."],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n)$", ok: false }, { t: "$\\Theta(n)$", ok: false }, { t: "$\\Omega(n)$", ok: true }, { t: "$\\Theta(n^2)$", ok: false }],
    steps: [
      "Den ytre løkken kjører [[purple:minst]] [[teal:c·n]] ganger, fordi den er $\\Omega(n)$. Den kan kjøre mer.",
      "Den indre løkken kjører høyst [[blue:c′·n]] ganger, fordi den er $\\mathcal{O}(n)$. Den kan kjøre mindre.",
      "Hver ytre runde koster minst én sjekk av løkkehodet til den indre løkken, også når den indre løkken kjører 0 ganger. Den ytre løkken kjører minst [[teal:c·n]] ganger, så kjøretiden er minst [[teal:c·n]]. Det gir nedre grense.",
      "Vi vet bare en nedre grense: kjøretiden er [[green:$\\Omega(n)$]]. Med bare O på den indre løkken kan vi ikke si noe sikkert om øvre grense."
    ],
    thinking: ["Les hver operator som en ukjent funksjon. En Ω på løkken gir nedre grense, og en O gir øvre grense.", "Hva skjer med en ytre runde hvis den indre løkken kjører 0 ganger? Løkkehodet blir likevel sjekket én gang."],
    traps: [
      { t: "$\\mathcal{O}(n)$", why: "Den ytre løkken kan kjøre mer enn n ganger, så vi kan ikke gi en øvre grense." },
      { t: "$\\Theta(n)$", why: "Θ krever både øvre og nedre grense. Vi har bare en nedre." },
      { t: "$\\Theta(n^2)$", why: "Vi vet ikke at den indre løkken kjører n ganger. Den er bare O(n)." }
    ],
    answer: "Den ytre løkken er $\\Omega(n)$, og den indre er bare $\\mathcal{O}(n)$. Derfor er den eneste sikre påstanden [[green:$\\Omega(n)$]]."
  },
  {
    id: "e24a-4", lecture: 1, theme: 4, year: 2024, term: "5. august 2024", oppg: 4,
    fig: { f: "5n+3", title: "Best case med Θ", bands: [{ type: "Theta", g: "n", c: 1, c2: 6 }], xMax: 10, math: "n ≤ 5n + 3 ≤ 6n  for n ≥ 3" },
    title: "Best-case og asymptotisk notasjon", source: SRC_24A,
    text: ["Hvis du skal beskrive best-case-kjøretiden til en algoritme, hvilken asymptotisk notasjon (av O, o eller Θ) er best å bruke, om mulig?"],
    options: [{ t: "O", ok: false }, { t: "o", ok: false }, { t: "Θ", ok: true }],
    steps: [
      "Best-case er en bestemt type kjøretid, og du kan bruke alle fem notasjonene på den.",
      "[[green:Θ]] gir både øvre og nedre grense, så den gir mest informasjon.",
      "O gir bare øvre grense, og o gir en streng øvre grense. Begge sier mindre enn Θ."
    ],
    thinking: ["Spør: gir denne notasjonen både øvre og nedre grense? Velg den som sier mest."],
    traps: [
      { t: "O", why: "O er en øvre grense. Den er riktig, men sier mindre enn Θ." },
      { t: "o", why: "o er en streng øvre grense. Den er enda svakere som informasjon om best case." }
    ],
    answer: "Bruk [[green:Θ]] for best case når den er kjent, fordi Θ gir både øvre og nedre grense."
  },
  {
    id: "e23d-1a", lecture: 1, theme: 4, year: 2023, term: "12. desember 2023", oppg: 1,
    title: "Insertion-Sort i beste tilfelle", source: SRC_23D,
    text: ["Hva er kjøretiden til Insertion-Sort i beste tilfelle?"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: true }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(\\lg n)$", ok: false }, { t: "$\\Theta(n \\lg n)$", ok: false }],
    steps: [
      "Beste tilfelle: tabellen er sortert, så while-løkken stopper med én gang i hver runde.",
      "Summen blir $\\sum_{j=2}^{n} 1 = n - 1 = \\Theta(n)$.",
      "Beste tilfelle er $\\Theta(n)$. Verste tilfelle er $\\Theta(n^2)$."
    ],
    thinking: ["Spør: hvor mye arbeid gjør algoritmen per element når input er ferdig sortert?"],
    traps: [
      { t: "$\\Theta(n^2)$", why: "Dette er verste tilfelle, ikke beste." },
      { t: "$\\Theta(\\lg n)$", why: "Insertion-Sort må se på alle elementene, så den kan ikke være logaritmisk." },
      { t: "$\\Theta(n \\lg n)$", why: "Dette er typisk for Merge-Sort, ikke for Insertion-Sort." }
    ],
    answer: "Beste tilfelle for Insertion-Sort er [[teal:$\\Theta(n)$]], fordi hvert element bare testes én gang."
  },
  {
    id: "e22d-5", lecture: 1, theme: 2, year: 2022, term: "19. desember 2022", oppg: 5,
    fig: { f: "n2+5n", title: "Nedre og øvre grense", bands: [{ type: "Omega", g: "n2", c: 1 }, { type: "O", g: "n3", c: 1 }], xMax: 12, interactive: false, math: "Ω(n²) ≤ f(n) ≤ O(n³)" },
    title: "Nedre og øvre grense for et sammensatt uttrykk", source: SRC_22D,
    text: ["Gi nedre og øvre asymptotiske grenser for uttrykket n + Θ(n²) + O(n³)."],
    ownOptions: true,
    options: [{ t: "$\\Omega(n)$ og $\\mathcal{O}(n)$", ok: false }, { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n^2)$", ok: false }, { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n^3)$", ok: true }, { t: "$\\Omega(n^3)$ og $\\mathcal{O}(n^3)$", ok: false }],
    vis: { type: "table", head: ["ledd", "gir nedre grense", "gir øvre grense"], rows: [["n", "Ω(n)", "O(n)"], ["Θ(n²)", "Ω(n²)", "O(n²)"], ["O(n³)", "ingen", "O(n³)"]], hl: 1 },
    steps: [
      "Del uttrykket i ledd: [[blue:n]], [[purple:$\\Theta(n^2)$]] og [[pink:$\\mathcal{O}(n^3)$]].",
      "[[purple:$\\Theta(n^2)$]] gir [[green:nedre grense]] $n^2$ for store n. Ingen av leddene er negative, så [[green:$\\Omega(n^2)$]].",
      "[[pink:$\\mathcal{O}(n^3)$]] gir [[orange:øvre grense]] $n^3$. Summen er [[orange:$\\mathcal{O}(n^3)$]].",
      "Hvorfor ikke $\\mathcal{O}(n^2)$? Ledd [[pink:$\\mathcal{O}(n^3)$]] kan være så stort som $n^3$, så det gir ikke en øvre grense på $n^2$."
    ],
    thinking: ["Lag to lister: ett ledd gir nedre grense, og ett ledd gir øvre grense.", "Ta den strengeste nedre og den strengeste øvre grensen."],
    traps: [
      { t: "$\\Omega(n)$ og $\\mathcal{O}(n)$", why: "O(n) er for lav øvre grense. Leddet O(n³) kan være mye større enn n." },
      { t: "$\\Omega(n^2)$ og $\\mathcal{O}(n^2)$", why: "Samme feil: O(n³)-leddet tillater større verdier enn n²." },
      { t: "$\\Omega(n^3)$ og $\\mathcal{O}(n^3)$", why: "Θ(n²)-leddet kan være akkurat n², så vi kan ikke garantere n³ som nedre grense." }
    ],
    answer: "Uttrykket er [[green:$\\Omega(n^2)$ og $\\mathcal{O}(n^3)$]]."
  },
  {
    id: "e22d-6", lecture: 1, theme: 2, year: 2022, term: "19. desember 2022", oppg: 6,
    fig: { f: "n2+5n", title: "Nedre grense Ω(n²)", bands: [{ type: "Omega", g: "n2", c: 1 }], xMax: 12, interactive: false, math: "n² ≤ n² + 5n  for alle n ≥ 1" },
    title: "Forenkle Ω-uttrykket", source: SRC_22D,
    text: ["Forenkle uttrykket Ω(n + Θ(n²) + O(n³))."],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n^2)$", ok: false }, { t: "$\\Omega(n^2)$", ok: true }, { t: "$\\Omega(n^3)$", ok: false }, { t: "$\\Theta(n^2)$", ok: false }],
    steps: [
      "Ω-uttrykket beskriver bare en nedre grense for hele summen.",
      "Summen er minst c · $n^2$ for store n, fordi [[purple:$\\Theta(n^2)$]]-leddet alltid er der.",
      "[[green:$\\Omega(n^2)$]] er den enkleste og mest presise forenklingen.",
      "[[red:$\\Theta(n^2)$]] er feil, fordi uttrykket ikke har noen øvre grense på $n^2$."
    ],
    thinking: ["Ω handler bare om nedre grense. Finn leddet som gir den strengeste nedre grensen."],
    traps: [
      { t: "$\\mathcal{O}(n^2)$", why: "Du har byttet om Ω og O. Uttrykket har ingen øvre grense på n²." },
      { t: "$\\Omega(n^3)$", why: "O(n³) gir bare øvre grense, så det gir ingen nedre grense på n³." },
      { t: "$\\Theta(n^2)$", why: "Θ krever både øvre og nedre grense. Her har vi bare nedre." }
    ],
    answer: "$\\Omega(n + \\Theta(n^2) + \\mathcal{O}(n^3))$ forenkles til [[green:$\\Omega(n^2)$]]."
  },
  {
    id: "e26a-5", lecture: 1, theme: 5, year: 2026, term: "3. august 2026", oppg: 5,
    fig: { f: "2^(n+1)", title: "2ⁿ⁺¹ = O(2ⁿ)", bands: [{ type: "O", g: "2^n", c: 2 }], xMax: 8, math: "2ⁿ⁺¹ = 2 · 2ⁿ ≤ 2 · 2ⁿ  for alle n ≥ 1" },
    title: "Er 2ⁿ⁺¹ = O(2ⁿ)?", source: SRC_26A,
    text: ["Stemmer følgende påstand?", "2ⁿ⁺¹ = O(2ⁿ)", "Forklar kort."],
    note: "Oppgaven er skrevet som 2ⁿ⁺¹, og løsningsforslaget bruker 2ⁿ⁺¹ = 2 · 2ⁿ.",
    ownOptions: true,
    options: [{ t: "Ja", ok: true }, { t: "Nei", ok: false }],
    vis: { type: "table", head: ["n", "2ⁿ⁺¹", "c · 2ⁿ med c = 2"], rows: [["1", "4", "2 · 2 = 4"], ["2", "8", "2 · 4 = 8"], ["5", "64", "2 · 32 = 64"], ["10", "2048", "2 · 1024 = 2048"]], hl: 3 },
    steps: [
      "Skriv om det øverste uttrykket: [[blue:$2^{n+1}$]] = [[blue:$2 \\cdot 2^n$]].",
      "Da er [[blue:$2^{n+1}$]] $\\leq$ [[orange:$c$]] $\\cdot$ [[green:$2^n$]] for [[orange:$c = 2$]] og alle $n \\geq$ [[pink:$n_0 = 1$]].",
      "Det finnes altså en konstant c som gjør ulikheten sann, så påstanden stemmer."
    ],
    thinking: ["Skriv den eksponentielle delen som en konstant ganger den andre, og spør: finnes det en konstant c?"],
    traps: [
      { t: "Nei", why: "Det ser ut som om 2ⁿ⁺¹ vokser raskere, men den ekstra faktoren 2 er bare en konstant. O tillater konstanter." }
    ],
    answer: "[[green:Ja]]: $2^{n+1} = 2 \\cdot 2^n$, og $c = 2$ gjør ulikheten sann for alle $n \\geq 1$."
  },
  {
    id: "e26a-6", lecture: 1, theme: 5, year: 2026, term: "3. august 2026", oppg: 6,
    fig: { f: "4^n", title: "4ⁿ er ikke O(2ⁿ)", bands: [{ type: "O", g: "2^n", c: 4 }], xMax: 6, math: "4ⁿ ≤ 4 · 2ⁿ  ⇔  2ⁿ ≤ 4  holder bare for n ≤ 2" },
    title: "Er 4ⁿ = O(2ⁿ)?", source: SRC_26A,
    text: ["Stemmer følgende påstand?", "4ⁿ = O(2ⁿ)", "Forklar kort."],
    ownOptions: true,
    options: [{ t: "Ja", ok: false }, { t: "Nei", ok: true }],
    vis: { type: "table", head: ["n", "4ⁿ", "2ⁿ", "4ⁿ / 2ⁿ"], rows: [["1", "4", "2", "2"], ["3", "64", "8", "8"], ["6", "4096", "64", "64"], ["10", "1 048 576", "1024", "1024"]], hl: 3 },
    steps: [
      "Skriv om: [[blue:$4^n$]] = ([[green:$2^n$]])² = [[green:$2^n$]] · [[green:$2^n$]].",
      "Forholdet [[blue:$4^n$]] / [[green:$2^n$]] = [[green:$2^n$]], og det vokser uten grense.",
      "For å være $\\mathcal{O}(2^n)$ må det finnes en konstant c med $4^n$ ≤ [[orange:c]] · $2^n$, altså $2^n$ ≤ [[orange:c]]. Det går ikke for store n.",
      "Derfor er påstanden [[red:feil]]."
    ],
    thinking: ["Del den ene funksjonen på den andre. Hvis resultatet vokser uten grense, kan ikke en konstant rette opp det."],
    traps: [
      { t: "Ja", why: "4ⁿ og 2ⁿ er begge eksponentielle, men 4ⁿ vokser som kvadratet av 2ⁿ. En konstant hjelper ikke." }
    ],
    answer: "[[red:Nei]]. Forholdet $4^n$/$2^n$ = $2^n$ vokser uten grense, så ingen konstant c kan gjøre ulikheten sann."
  },
  {
    id: "e23d-1b", lecture: "2a", support: true, theme: 1, year: 2023, term: "12. desember 2023", oppg: 1,
    title: "Fordelen med en tabell", source: SRC_23D,
    text: ["Hva er den største fordelen med en tabell (array) fremfor en lenket liste?"],
    ownOptions: true,
    options: [{ t: "Direkte oppslag (og innsetting) i konstant tid", ok: true }, { t: "Den bruker ikke noe minne", ok: false }, { t: "Den kan vokse uten grenser uten kostnad", ok: false }, { t: "Elementene ligger alltid sortert", ok: false }],
    vis: { type: "table", head: ["Operasjon", "Tabell", "Lenket liste"], rows: [["Oppslag på plass i", "O(1)", "O(n)"], ["Innsetting først", "O(n)", "O(1)"], ["Innsetting bakerst", "O(1) (når det er plass)", "O(1) med peker til siste"]], hl: 0 },
    steps: [
      "Tabellen ligger i sammenhengende minne, så A[i] finnes direkte ved utregning av adressen. Det tar konstant tid.",
      "En lenket liste må følges node for node fra head, så oppslag på plass i tar $\\mathcal{O}(i)$ tid.",
      "Det er derfor den største fordelen med tabellen er direkte oppslag, $\\mathcal{O}(1)$."
    ],
    thinking: ["Spør: hvordan finner jeg element nummer i? I en tabell kan jeg regne ut adressen, i en lenket liste må jeg lete."],
    traps: [
      { t: "Den bruker ikke noe minne", why: "Tabellen trenger plass til alle elementene og kan ha ledig plass. Lenkede lister bruker ekstra minne til pekerne." },
      { t: "Den kan vokse uten grenser uten kostnad", why: "En full tabell må kopieres til en større. Det koster tid." },
      { t: "Elementene ligger alltid sortert", why: "Det er ikke noe krav om sortering i en tabell." }
    ],
    answer: "Den største fordelen med tabellen er [[green:direkte oppslag (og innsetting) i konstant tid]]."
  },
  {
    id: "e25a-1", lecture: "2a", support: true, theme: 3, year: 2025, term: "5. august 2025", oppg: 1,
    title: "Lenkede lister mot tabeller", source: SRC_25A,
    text: ["Sammenlign lenkede lister (linked lists) med tabeller (arrays). Hvilke fordeler og ulemper har de, sammenlignet med hverandre? Forklar."],
    note: "Svaralternativene er laget for denne siden, ikke hentet fra eksamen. Løsningsforslaget forventer forklaring av oppslag og innsetting/endring, gjerne også minnebruk og utvidelse.",
    ownOptions: true,
    options: [
      { t: "Tabell: rask oppslag. Lenket liste: rask innsetting og sletting når du har pekeren.", ok: true },
      { t: "Lenket liste: rask oppslag. Tabell: rask innsetting.", ok: false },
      { t: "De har samme kjøretid for alle operasjoner.", ok: false },
      { t: "Lenkede lister bruker alltid mindre minne.", ok: false }
    ],
    vis: { type: "table", head: ["", "Tabell", "Lenket liste"], rows: [["Oppslag etter plass", "O(1)", "O(n)"], ["Innsetting først", "O(n)", "O(1)"], ["Sletting med peker", "O(n)", "O(1)"]], hl: 0 },
    steps: [
      "Oppslag: i en tabell regner vi ut adressen, så det tar $\\mathcal{O}(1)$. I en lenket liste må vi følge pekerne, så det tar $\\mathcal{O}(n)$.",
      "Innsetting først i en lenket liste krever bare å endre to pekere, $\\mathcal{O}(1)$. I en tabell må alle elementene flyttes, $\\mathcal{O}(n)$.",
      "Lenkede lister bruker ekstra minne til pekerne. Tabeller kan være bedre når vi leser mye."
    ],
    thinking: ["Lag en tabell med operasjonene og sammenlign hver rad. Ingen av de to er best i alt."],
    traps: [
      { t: "Lenket liste: rask oppslag. Tabell: rask innsetting.", why: "Det er motsatt. Oppslag er raskt i tabellen, og innsetting først er raskt i listen." },
      { t: "De har samme kjøretid for alle operasjoner.", why: "Forskjellene er akkurat det som gjør at vi velger den ene eller den andre." },
      { t: "Lenkede lister bruker alltid mindre minne.", why: "Pekerne tar plass, og en tabell kan være tettere pakket." }
    ],
    answer: "[[green:Tabell: rask oppslag. Lenket liste: rask innsetting og sletting når du har pekeren.]] Valget avhenger av hva du gjør mest."
  },
  {
    id: "e22d-2", lecture: "2a", support: true, theme: 2, year: 2022, term: "19. desember 2022", oppg: 2,
    title: "Hvordan ser køen ut?", source: SRC_22D,
    text: ["Q = <0, 0, 0, 0, 0, 0, 0, 0, 0, 0> er en tabell brukt til å implementere en FIFO-kø.", "Utfør følgende prosedyre: 1 Q.head = 1, 2 Q.tail = 2, 3 Enqueue(Q, 1), 4 Enqueue(Q, 2), 5 Q.head = 9, 6 Q.tail = 10, 7 Enqueue(Q, 3), 8 Enqueue(Q, 4).", "Hvordan ser Q ut etterpå?"],
    ownOptions: true,
    options: [
      { t: "<4, 1, 2, 0, 0, 0, 0, 0, 0, 3>", ok: true },
      { t: "<3, 4, 1, 2, 0, 0, 0, 0, 0, 0>", ok: false },
      { t: "<0, 1, 2, 0, 0, 0, 0, 0, 0, 0>", ok: false },
      { t: "<0, 0, 0, 0, 0, 0, 0, 0, 0, 0>", ok: false }
    ],
    vis: { type: "table", head: ["Operasjon", "tail før", "skrives på", "tail etter"], rows: [["Enqueue(1)", "2", "2", "3"], ["Enqueue(2)", "3", "3", "4"], ["head = 9, tail = 10", "", "", "10"], ["Enqueue(3)", "10", "10", "1 (hopper tilbake)"], ["Enqueue(4)", "1", "1", "2"]], hl: 4 },
    steps: [
      "Enqueue(1) skriver 1 på plass tail = 2. Deretter er tail = 3.",
      "Enqueue(2) skriver 2 på plass 3. Deretter er tail = 4.",
      "Oppgaven setter head = 9 og tail = 10. Nå er tail på den siste plassen.",
      "Enqueue(3) skriver 3 på plass 10. Siden tail var på slutten, hopper den tilbake til 1.",
      "Enqueue(4) skriver 4 på plass 1, og tail blir 2.",
      "$Q = ⟨4, 1, 2, 0, 0, 0, 0, 0, 0, 3⟩$"
    ],
    thinking: ["Følg tail for hver operasjon og skriv ned hvor elementet havner. Husk at tail hopper tilbake til 1 etter plass 10."],
    traps: [
      { t: "<3, 4, 1, 2, 0, 0, 0, 0, 0, 0>", why: "Du har tenkt at køen starter fra plass 1 hver gang. Tail fortsetter der den slapp." },
      { t: "<0, 1, 2, 0, 0, 0, 0, 0, 0, 0>", why: "Du har glemt at 3 og 4 også skal inn." },
      { t: "<0, 0, 0, 0, 0, 0, 0, 0, 0, 0>", why: "Enqueue skriver elementene inn, så tabellen kan ikke være tom etterpå." }
    ],
    answer: "[[green:Q = ⟨4, 1, 2, 0, 0, 0, 0, 0, 0, 3⟩]]. Tail hoppet tilbake til plass 1 etter plass 10."
  },
  {
    id: "e24a-1", lecture: "2a", support: true, theme: 2, year: 2024, term: "5. august 2024", oppg: 1,
    title: "Det sensurerte linjen i Enqueue", source: SRC_24A,
    text: ["Det følgende er hentet fra Enqueue:", "1  Q[Q.tail] = x", "2  if Q.tail == Q.size", "3    ______", "4  else Q.tail = Q.tail + 1", "Hva skal den sensurerte biten være?"],
    ownOptions: true,
    options: [{ t: "Q.tail = 1", ok: true }, { t: "Q.tail = 0", ok: false }, { t: "Q.tail = Q.size", ok: false }, { t: "Q.tail = Q.head", ok: false }],
    steps: [
      "Linje 2 sjekker om tail er på slutten av tabellen.",
      "Hvis den er det, skal tail hoppe tilbake til første plass, 1. Det gjør køen sirkulær.",
      "Linje 4 gjør det motsatte: den flytter tail ett steg til høyre når den ikke er på slutten."
    ],
    thinking: ["Spør: hva skal tail være når den har vært på siste plass? Den første plassen i tabellen er 1."],
    traps: [
      { t: "Q.tail = 0", why: "Det finnes ingen plass 0 i tabellen. Vi bruker 1 til Q.size." },
      { t: "Q.tail = Q.size", why: "Det er allerede der tail er, så neste innsetting ville overskrive det som står der." },
      { t: "Q.tail = Q.head", why: "head og tail er to ulike pekere. Å sette tail til head ville ødelegge køen." }
    ],
    answer: "Linje 3 skal være [[green:Q.tail = 1]]."
  },
  {
    id: "e24a-5", lecture: "2a", support: true, theme: 4, year: 2024, term: "5. august 2024", oppg: 5,
    title: "Hva er kollisjon?", source: SRC_24A,
    text: ["I en hashtabell med hashfunksjon h, hva vil det si at nøklene k1 og k2 kolliderer?"],
    ownOptions: true,
    options: [
      { t: "h(k1) = h(k2)", ok: true },
      { t: "k1 < k2", ok: false },
      { t: "k1 og k2 er lagt i ulike bøtter", ok: false },
      { t: "Tabellen er full", ok: false }
    ],
    vis: { type: "table", head: ["k", "h(k) = k mod 5", "bøtte"], rows: [["12", "2", "2"], ["7", "2", "2"], ["3", "3", "3"]], hl: 1 },
    steps: [
      "En kollisjon betyr at to nøkler får samme hashverdi.",
      "I tabellen har 12 og 7 begge h-verdi 2, så de kolliderer i bøtte 2.",
      "Da må vi bruke en metode for å håndtere kollisjonen, for eksempel kjeding."
    ],
    thinking: ["Regn ut hashverdien for begge nøklene og sammenlign dem."],
    traps: [
      { t: "k1 < k2", why: "Størrelsen på nøklene sier ingenting om kollisjon. Det er hashverdiene som må være like." },
      { t: "k1 og k2 er lagt i ulike bøtter", why: "Det er akkurat det som ikke skjer ved kollisjon." },
      { t: "Tabellen er full", why: "Kollisjon handler om hashverdier, ikke om hvor full tabellen er." }
    ],
    answer: "[[green:Nøklene kolliderer når h(k1) = h(k2)]], altså når de får samme bøtte."
  },
  {
    id: "e24d-3", lecture: "2a", support: true, theme: 4, year: 2024, term: "9. desember 2024", oppg: 3,
    title: "En dårlig hashfunksjon", source: SRC_24D,
    note: "Oppgaveteksten står som 2k, men løsningsforslaget bruker 2^k (log₂ m-argumentet). Kortet bruker 2^k.",
    text: ["Hvordan vurderer du følgende hashfunksjon? Forklar kort.", "h(k) = min{m, 2^k}", "Her er k et positivt heltall og m er størrelsen på hashtabellen."],
    ownOptions: true,
    options: [
      { t: "God: den sprer nøklene jevnt over tabellen.", ok: false },
      { t: "Dårlig: de fleste nøkler får h(k) = m og kolliderer.", ok: true },
      { t: "Perfekt: ingen nøkler kolliderer.", ok: false },
      { t: "Nøytral: den gir samme spredning som k mod m.", ok: false }
    ],
    vis: { type: "table", head: ["k", "2^k", "h(k) = min{m, 2^k}, m = 5"], rows: [["1", "2", "2"], ["2", "4", "4"], ["3", "8", "5 (= m)"], ["4", "16", "5 (= m)"], ["5", "32", "5 (= m)"]], hl: 2 },
    steps: [
      "For $k \\geq \\log_2 m$ er $2^k \\geq m$, så $h(k) = m$.",
      "Alle disse nøklene havner da i samme bøtte, og de kolliderer.",
      "Hashfunksjonen utnytter bare noen få av plassene. Den er derfor dårlig."
    ],
    thinking: ["Regn ut h(k) for noen verdier av k og se hvor mange som havner på samme sted."],
    traps: [
      { t: "God: den sprer nøklene jevnt over tabellen.", why: "Spredningen er ikke jevn. Alle store nøkler havner på plass m." },
      { t: "Perfekt: ingen nøkler kolliderer.", why: "Perfekt hashing krever en spesiell konstruksjon. Her kolliderer mange nøkler." },
      { t: "Nøytral: den gir samme spredning som k mod m.", why: "k mod m fordeler nøklene over alle plassene. Her blir mange av dem liggende på samme plass." }
    ],
    answer: "Hashfunksjonen er [[red:dårlig]]: for k ≥ log₂ m er h(k) = m, så alle disse nøklene kolliderer. Bare omtrent log₂ m av plassene brukes."
  },
  {
    id: "e22d-4", lecture: "2a", support: true, theme: 4, year: 2022, term: "19. desember 2022", oppg: 4,
    title: "Hva brukes kjeding til?", source: SRC_22D,
    text: ["Hva brukes kjeding (chaining) til?", "Du trenger ikke forklare hvordan det fungerer."],
    ownOptions: true,
    options: [
      { t: "Til å håndtere kollisjoner i hashtabeller", ok: true },
      { t: "Til å sortere tabeller i lineær tid", ok: false },
      { t: "Til å finne korteste vei i grafer", ok: false },
      { t: "Til å øke størrelsen på en tabell uten kopiering", ok: false }
    ],
    steps: [
      "Kjeding betyr at hver bøtte i hashtabellen er en lenket liste.",
      "Når flere nøkler har samme bøtte, legges de i kjeden. Da går ingen nøkler tapt.",
      "Derfor brukes kjeding til å håndtere kollisjoner."
    ],
    thinking: ["Spør: hva skjer med en nøkkel når bøtta allerede er opptatt? Kjeding svarer på det."],
    traps: [
      { t: "Til å sortere tabeller i lineær tid", why: "Kjeding brukes i hashtabeller, ikke til sortering." },
      { t: "Til å finne korteste vei i grafer", why: "Korteste vei er et helt annet problem." },
      { t: "Til å øke størrelsen på en tabell uten kopiering", why: "Kjeding gir ikke større tabell. Tabelldobling krever kopiering." }
    ],
    answer: "Kjeding brukes til å [[green:håndtere kollisjoner i hashtabeller]]."
  },
  {
    id: "e24a-6", lecture: "2a", support: true, theme: 5, year: 2024, term: "5. august 2024", oppg: 6,
    title: "Amortisert kjøretid for Table-Insert", source: SRC_24A,
    text: ["Hva er den amortiserte kjøretiden til Table-Insert?", "Det er altså snakk om innsetting i en dynamisk tabell, der vi enten kan sette elementet rett inn, om det er plass, eller må allokere en ny og større tabell ellers. Oppgi svaret med Θ-notasjon."],
    ownOptions: true,
    options: [{ t: "$\\Theta(1)$", ok: true }, { t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(\\lg n)$", ok: false }, { t: "$\\Theta(n^2)$", ok: false }],
    vis: { type: "table", head: ["n innsettinger", "Totalkostnad", "Gjennomsnitt"], rows: [["1", "1", "1"], ["2", "3", "1,5"], ["4", "7", "1,75"], ["8", "15", "1,9"], ["9", "24", "2,7"]], hl: 4 },
    steps: [
      "En vanlig innsetting koster 1. En kopiering koster antall elementer som flyttes.",
      "Kopieringene skjer sjelden: bare når tabellen dobles. Summen av alle kopieringer er lavere enn $2n$.",
      "Totalkostnaden for $n$ innsettinger er derfor høyst $cn$, og gjennomsnittet per innsetting er konstant.",
      "$\\text{Amortisert kjøretid} = \\Theta(1)$"
    ],
    thinking: ["Ikke se på én dyr innsetting alene. Se på gjennomsnittet over en serie innsettinger."],
    traps: [
      { t: "$\\Theta(n)$", why: "Den enkelte kopieringen er dyr, men den skjer sjelden. Gjennomsnittet forblir konstant." },
      { t: "$\\Theta(\\lg n)$", why: "Det er ingen halvering av problemet her. Hver innsetting gjøres én gang." },
      { t: "$\\Theta(n^2)$", why: "Dette ville vært riktig om hver innsetting kopierte hele tabellen." }
    ],
    answer: "Den amortiserte kjøretiden til Table-Insert er [[green:$\\Theta(1)$]], fordi totalkostnaden for n innsettinger er $\\Theta(n)$."
  },
  {
    id: "e16d-4", lecture: "2a", support: true, theme: 2, year: 2016, term: "17. desember 2016", oppg: 4,
    title: "Pop og Push på en tabell", source: SRC_16D,
    text: ["La tabellen S[1 . . 10] være ⟨50, 70, 45, 15, 72, 41, 61, 22, 26, 64⟩ og la S.top = 5. Utfør så følgende utsagn, i rekkefølge:", "1  x = Pop(S)", "2  y = Pop(S)", "3  Push(S, x)", "4  Push(S, y)", "Hva er innholdet i tabellen S nå? Det spørres om hele tabellen, ikke bare stakken."],
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "⟨50, 70, 45, 72, 15, 41, 61, 22, 26, 64⟩", ok: true },
      { t: "⟨50, 70, 45, 15, 72, 41, 61, 22, 26, 64⟩", ok: false },
      { t: "⟨50, 70, 45, 15, 41, 72, 61, 22, 26, 64⟩", ok: false },
      { t: "⟨64, 26, 22, 61, 41, 72, 15, 45, 70, 50⟩", ok: false }
    ],
    vis: { type: "table", head: ["Steg", "S.top", "x", "y", "S[4]", "S[5]"], rows: [["Start", "5", "–", "–", "15", "72"], ["1. x = Pop(S)", "4", "72", "–", "15", "72"], ["2. y = Pop(S)", "3", "72", "15", "15", "72"], ["3. Push(S, x)", "4", "72", "15", "72", "72"], ["4. Push(S, y)", "5", "72", "15", "72", "15"]], hl: 4 },
    steps: [
      "Stakken er S[1 … S.top] = ⟨50, 70, 45, 15, 72⟩. Øverste element er 72 på plass 5.",
      "Pop gir x = 72 og setter S.top = 4. Tabellen endres ikke.",
      "Pop gir y = 15 og setter S.top = 3. Også her endres tabellen ikke.",
      "Push(S, x) setter S.top = 4 og skriver 72 på plass 4. Der sto 15 før.",
      "Push(S, y) setter S.top = 5 og skriver 15 på plass 5. Der sto 72 før.",
      "$S = ⟨50, 70, 45, 72, 15, 41, 61, 22, 26, 64⟩$. Elementene på plass 4 og 5 har byttet plass."
    ],
    thinking: ["Spør: endrer Pop tabellen, eller bare S.top? Og hvilken plass skriver Push til?"],
    traps: [
      { t: "⟨50, 70, 45, 15, 72, 41, 61, 22, 26, 64⟩", why: "Du har tenkt at Pop og Push ikke endrer tabellen. Push skriver over plassen rett over S.top." },
      { t: "⟨50, 70, 45, 15, 41, 72, 61, 22, 26, 64⟩", why: "Du har byttet plass 5 og 6. Det tyder på at du tror stakken vokser nedover mot plass 1. Den vokser oppover, mot høyere indekser." },
      { t: "⟨64, 26, 22, 61, 41, 72, 15, 45, 70, 50⟩", why: "Du har snudd hele tabellen. Bare plassene rundt S.top endres." }
    ],
    answer: "[[green:⟨50, 70, 45, 72, 15, 41, 61, 22, 26, 64⟩]]. Pop endrer bare S.top. Push skriver over plassen over toppen."
  },
  {
    id: "e18d-11", lecture: "2a", support: true, theme: 2, year: 2018, term: "10. desember 2018", oppg: 11,
    title: "Finn head og tail i en full kø", source: SRC_18D,
    text: ["Din venn Gløgsund har satt inn n ulike tall i stigende rekkefølge i en FIFO-kø Q, implementert som en tabell. Køen er full, så tabellen inneholder kun elementene hun har satt inn. Elementene utgjør enten ett stigende segment, ⟨x1, …, xn⟩, eller to stigende segmenter, ⟨xk, …, xn, x1, …, xk−1⟩, der xi < xi+1 for i = 1 … n−1.", "Gløgsund har glemt hvor køen starter og slutter, altså Q.head og Q.tail. Beskriv en algoritme som finner dem så effektivt som mulig. Hva blir kjøretiden?"],
    note: "Eksempeltabellen er laget for kortet. Figurene i eksamensoppgaven er ikke gjengitt. Fasit er fra løsningsforslaget: binærsøk etter splittpunktet, Θ(lg n).",
    ownOptions: true,
    options: [
      { t: "Lineært søk gjennom tabellen til vi finner det minste elementet. Θ(n).", ok: false },
      { t: "Binærsøk etter splittpunktet, der xi > xi+1. Θ(lg n).", ok: true },
      { t: "Sorter tabellen først, og les av head og tail. Θ(n lg n).", ok: false },
      { t: "Sammenlign alle par av elementer. Θ(n²).", ok: false }
    ],
    vis: { type: "table", head: ["Plass", "1", "2", "3", "4", "5", "6", "7"], rows: [["Ett stigende segment", "1", "2", "3", "4", "5", "6", "7"], ["To segmenter, head på plass 5", "4", "5", "6", "7", "1", "2", "3"]], hl: 1 },
    steps: [
      "Hvis elementene står i ett stigende segment, er head = 1 og tail = n. Da finnes det ingen splitt.",
      "Ellers finnes det ett sted der verdien synker: xi > xi+1. Der går køen fra slutten til starten, og det er splittpunktet.",
      "Velg et intervall ⟨xi, …, xj⟩ der xi > xj. Splittpunktet ligger i det. Ta midten xm, og sjekk hvilken halvdel som har xi > xm.",
      "Fortsett i den halvdelen som inneholder splittpunktet. Hver test halverer intervallet, så det tar Θ(lg n) tid."
    ],
    thinking: ["Spør: hvor i tabellen synker verdien? Et tall som er mindre enn tallet før det, markerer splittpunktet."],
    traps: [
      { t: "Lineært søk, Θ(n)", why: "Det gir riktig svar, men det er ikke så effektivt som oppgaven ber om. Binærsøk utnytter at tabellen er delvis sortert." },
      { t: "Sorter først, Θ(n lg n)", why: "Det trengs ingen full sortering for å finne splittpunktet." },
      { t: "Sammenlign alle par, Θ(n²)", why: "Det er unødvendig tregt. Ett splittpunkt er nok." }
    ],
    answer: "Bruk [[green:binærsøk etter splittpunktet]], der xi > xi+1. Kjøretiden er [[green:Θ(lg n)]]."
  },
  {
    id: "o2a-5", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 5,
    title: "Radvis lagring av en matrise", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi har en matrise som vist under. Vi lagrer matrisen radvis (row-major) i en tabell. Hvordan vil tabellen se ut?"],
    vis: { type: "table", head: ["Matrise", "Kolonne 1", "Kolonne 2", "Kolonne 3"], rows: [["Rad 1", "9", "4", "17"], ["Rad 2", "32", "39", "67"], ["Rad 3", "1", "8", "15"]], hl: 0 },
    ownOptions: true,
    options: [
      { t: "⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩", ok: true },
      { t: "⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩", ok: false },
      { t: "⟨17, 4, 9, 67, 39, 32, 15, 8, 1⟩", ok: false },
      { t: "⟨1, 32, 9, 8, 39, 4, 15, 67, 17⟩", ok: false }
    ],
    steps: [
      "Radvis betyr at vi legger rad 1 først, så rad 2 og så rad 3, etter hverandre.",
      "Rad 1 er 9, 4, 17. Rad 2 er 32, 39, 67. Rad 3 er 1, 8, 15.",
      "$⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩$"
    ],
    thinking: ["Spør: hvilken rad kommer først i tabellen? Les hele raden før du går videre til neste."],
    traps: [
      { t: "⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩", why: "Dette er kolonnevis lagring. Kolonne 1 kommer først." },
      { t: "⟨17, 4, 9, 67, 39, 32, 15, 8, 1⟩", why: "Du har snudd radene, eller lest dem baklengs." },
      { t: "⟨1, 32, 9, 8, 39, 4, 15, 67, 17⟩", why: "Blandet rekkefølge. Radvis betyr at hver rad ligger samlet." }
    ],
    answer: "[[green:⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩]]. Hver rad ligger etter hverandre."
  },
  {
    id: "o2a-6", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 6,
    title: "Kolonnevis lagring av en matrise", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi har den samme matrisen som i forrige oppgave. Vi lagrer matrisen kolonnevis (column-major) i en tabell. Hvordan vil tabellen se ut?"],
    vis: { type: "table", head: ["Matrise", "Kolonne 1", "Kolonne 2", "Kolonne 3"], rows: [["Rad 1", "9", "4", "17"], ["Rad 2", "32", "39", "67"], ["Rad 3", "1", "8", "15"]], hl: 0 },
    ownOptions: true,
    options: [
      { t: "⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩", ok: true },
      { t: "⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩", ok: false },
      { t: "⟨1, 32, 9, 8, 39, 4, 15, 67, 17⟩", ok: false },
      { t: "⟨17, 4, 9, 67, 39, 32, 15, 8, 1⟩", ok: false }
    ],
    steps: [
      "Kolonnevis betyr at vi legger kolonne 1 først, så kolonne 2 og så kolonne 3.",
      "Kolonne 1 er 9, 32, 1. Kolonne 2 er 4, 39, 8. Kolonne 3 er 17, 67, 15.",
      "$⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩$"
    ],
    thinking: ["Spør: hvilken kolonne kommer først? Les ned kolonnen, ikke over raden."],
    traps: [
      { t: "⟨9, 4, 17, 32, 39, 67, 1, 8, 15⟩", why: "Dette er radvis lagring. Rad 1 kommer først." },
      { t: "⟨1, 32, 9, 8, 39, 4, 15, 67, 17⟩", why: "Tallene står ikke i kolonnene. Kolonnevis lagring legger hele kolonne 1 først." },
      { t: "⟨17, 4, 9, 67, 39, 32, 15, 8, 1⟩", why: "Du har snudd rekkefølgen av kolonnene." }
    ],
    answer: "[[green:⟨9, 32, 1, 4, 39, 8, 17, 67, 15⟩]]. Hver kolonne ligger etter hverandre."
  },
  {
    id: "o2a-7", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 7,
    title: "PUSH på en stakk", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Anta at du har en stakk S = ⟨12, 21, 20, 30, 39, 26, 7⟩, der elementet helt til høyre, 7, er toppen av stakken.", "Hvordan vil innholdet i stakken se ut etter PUSH(S, 2), gitt at det er plass til flere elementer?"],
    ownOptions: true,
    options: [
      { t: "⟨12, 21, 20, 30, 39, 26, 7, 2⟩", ok: true },
      { t: "⟨21, 20, 30, 39, 26, 7⟩", ok: false },
      { t: "⟨12, 21, 20, 30, 39, 26, 2⟩", ok: false },
      { t: "⟨2, 12, 21, 20, 30, 39, 26, 7⟩", ok: false }
    ],
    steps: [
      "PUSH legger alltid elementet øverst, altså på høyre ende av listen.",
      "Øverste element er 7 før PUSH. Etter PUSH(S, 2) er 2 det nye øverste elementet.",
      "$⟨12, 21, 20, 30, 39, 26, 7⟩  →  ⟨12, 21, 20, 30, 39, 26, 7, 2⟩$"
    ],
    thinking: ["Spør hvor elementet legges. PUSH er alltid øverst, og ingen andre elementer flyttes."],
    traps: [
      { t: "⟨21, 20, 30, 39, 26, 7⟩", why: "Det er en POP, ikke en PUSH. Den fjerner 12." },
      { t: "⟨12, 21, 20, 30, 39, 26, 2⟩", why: "Du har erstattet 7 med 2. PUSH fjerner ikke elementer." },
      { t: "⟨2, 12, 21, 20, 30, 39, 26, 7⟩", why: "Du har lagt 2 nederst. Stakken legger alltid til øverst." }
    ],
    answer: "[[green:⟨12, 21, 20, 30, 39, 26, 7, 2⟩]]. 2 ligger øverst."
  },
  {
    id: "o2a-9", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 9,
    title: "DEQUEUE på en kø", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Anta at du har en kø Q = ⟨35, 28, 7, 6, 40, 2⟩, der elementet helt til høyre, 2, er hodet (head) i køen.", "Hvordan vil innholdet i køen se ut etter DEQUEUE(Q)?"],
    ownOptions: true,
    options: [
      { t: "⟨35, 28, 7, 6, 40⟩", ok: true },
      { t: "⟨28, 7, 6, 40, 2⟩", ok: false },
      { t: "⟨35, 28, 7, 6, 40, 0⟩", ok: false },
      { t: "⟨0, 28, 7, 6, 40, 2⟩", ok: false }
    ],
    steps: [
      "DEQUEUE tar ut elementet ved head, som er 2 her.",
      "Etter DEQUEUE er 2 fjernet. Køen består av de gjenværende elementene.",
      "$⟨35, 28, 7, 6, 40, 2⟩  →  ⟨35, 28, 7, 6, 40⟩$",
      "Oppgaven spør om innholdet i køen, ikke om hvordan tabellen ser ut i minnet. Plassen som ble ledig, er ikke lenger en del av køen."
    ],
    thinking: ["Spør: hvilket element er ved head? Det er det som tas ut. Resten står igjen i samme rekkefølge."],
    traps: [
      { t: "⟨28, 7, 6, 40, 2⟩", why: "Du har tatt ut 35, som er det bakerste elementet. DEQUEUE tar ut fra head." },
      { t: "⟨35, 28, 7, 6, 40, 0⟩", why: "Du har satt en 0 der 2 sto. Tomme plasser er ikke en del av køen." },
      { t: "⟨0, 28, 7, 6, 40, 2⟩", why: "Du har byttet ut 35 med 0. DEQUEUE tar ut hele elementet og endrer ikke de andre." }
    ],
    answer: "[[green:⟨35, 28, 7, 6, 40⟩]]. Elementet ved head, 2, er fjernet."
  },
  {
    id: "o2a-13", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 13,
    title: "Sletting i lenket liste", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi skal slette et element fra en lenket liste. Hva blir kjøretiden i verste tilfelle om vi har en peker til elementet vi skal slette?"],
    ownOptions: true,
    options: [
      { t: "$\\mathcal{O}(1)$ for både enkel- og dobbel-lenket liste", ok: false },
      { t: "$\\mathcal{O}(n)$ for en enkel-lenket liste og $\\mathcal{O}(1)$ for en dobbel-lenket liste", ok: true },
      { t: "$\\mathcal{O}(1)$ for en enkel-lenket liste og $\\mathcal{O}(n)$ for en dobbel-lenket liste", ok: false },
      { t: "$\\mathcal{O}(n)$ for både enkel- og dobbel-lenket liste", ok: false }
    ],
    steps: [
      "I en enkel-lenket liste må vi oppdatere next-pekeren til forgjengeren. Den finner vi bare ved å søke gjennom listen, $\\mathcal{O}(n)$.",
      "I en dobbel-lenket liste har vi x.prev, så forgjengeren finnes direkte. Da er sletting $\\mathcal{O}(1)$.",
      "Derfor er svaret $\\mathcal{O}(n)$ for enkel-lenket og $\\mathcal{O}(1)$ for dobbel-lenket."
    ],
    thinking: ["Spør: trenger jeg å finne forgjengeren? Hvis ja, må jeg søke. Hvis pekeren finnes i noden, trenger jeg ikke."],
    traps: [
      { t: "$\\mathcal{O}(1)$ for både enkel- og dobbel-lenket liste", why: "Enkel-lenket liste mangler en peker bakover, så forgjengeren må letes opp." },
      { t: "$\\mathcal{O}(1)$ for en enkel-lenket liste og $\\mathcal{O}(n)$ for en dobbel-lenket liste", why: "Det er motsatt. Dobbel-lenket har den ekstra pekeren, og det gjør sletting raskere." },
      { t: "$\\mathcal{O}(n)$ for både enkel- og dobbel-lenket liste", why: "I dobbel-lenket liste trenger vi ikke søke, så den er O(1)." }
    ],
    answer: "[[green:$\\mathcal{O}(n)$ for en enkel-lenket liste og $\\mathcal{O}(1)$ for en dobbel-lenket liste]], fordi den dobbel-lenkede har prev-peker."
  },
  {
    id: "o2a-14", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 14,
    title: "Nøkkel og hash", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Du får oppgitt at x.key = m og h(m) = j, der h er en hashfunksjon. Da er ..."],
    ownOptions: true,
    options: [
      { t: "m elementet, x nøkkelen og j hashen", ok: false },
      { t: "j elementet, m nøkkelen og x hashen", ok: false },
      { t: "x elementet, j nøkkelen og m hashen", ok: false },
      { t: "x elementet, m nøkkelen og j hashen", ok: true }
    ],
    steps: [
      "x er elementet, altså objektet som lagres i tabellen.",
      "x.key = m betyr at nøkkelen til elementet er m.",
      "h(m) = j betyr at hashverdien, altså plassen i tabellen, er j."
    ],
    thinking: ["Les symbolene ett om gangen: x er elementet, x.key er nøkkelen, h(key) er hashverdien."],
    traps: [
      { t: "m elementet, x nøkkelen og j hashen", why: "m er nøkkelen, ikke elementet. Elementet er alltid x." },
      { t: "j elementet, m nøkkelen og x hashen", why: "j er hashverdien, ikke elementet." },
      { t: "x elementet, j nøkkelen og m hashen", why: "Nøkkelen er m, og hashverdien er j." }
    ],
    answer: "[[green:x er elementet, m er nøkkelen og j er hashverdien]]."
  },
  {
    id: "o2a-16", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 16,
    title: "Hva er en god hashfunksjon?", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Hvis en hashfunksjon sies å være en god hashfunksjon for en hashtabell, betyr dette at ..."],
    ownOptions: true,
    options: [
      { t: "Hashfunksjonen fordeler nøklene omtrentlig uniformt over hashtabellen.", ok: true },
      { t: "Ikke noe spesielt. Det finnes ingen dårlige og gode hashfunksjoner, alle er like gode.", ok: false },
      { t: "Gitt at hashtabellen har størrelse n vil det ikke kunne oppstå kollisjoner før det er lagt til n elementer i hashtabellen.", ok: false }
    ],
    steps: [
      "En god hashfunksjon sprer nøklene jevnt over hashverdiene, så ingen bøtte blir mye fyllere enn de andre.",
      "Det betyr ikke at kollisjoner er umulige. Med flere nøkler enn bøtter må det alltid komme kollisjoner (skuffeprinsippet)."
    ],
    thinking: ["Spør: hva vil jeg at hashfunksjonen skal gjøre med nøklene? Jevn fordeling er målet."],
    traps: [
      { t: "Ikke noe spesielt. Det finnes ingen dårlige og gode hashfunksjoner, alle er like gode.", why: "Hashfunksjoner kan være dårlige, for eksempel h(k) = 0." },
      { t: "Gitt at hashtabellen har størrelse n vil det ikke kunne oppstå kollisjoner før det er lagt til n elementer i hashtabellen.", why: "Kollisjoner kan oppstå med én gang to nøkler får samme hashverdi, uansett antall elementer." }
    ],
    answer: "[[green:En god hashfunksjon fordeler nøklene omtrentlig uniformt over hashtabellen.]]"
  },
  {
    id: "o2a-21", lecture: "2a", theme: 6, support: true, practice: true, year: 2026, term: "Øving 2a", oppg: 21,
    title: "Hvorfor amortisert analyse?", source: { oppg: "Øving 2a (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1ciOWzqT78H1JXmuChFm7GFTod4lFRwqU/view", losn: "lf-2a.pdf (lysark med kommentarer til øvingen)" },
    text: ["Hvorfor er amortisert analyse i mange tilfeller bedre enn å beregne kjøretiden i verste tilfelle?"],
    ownOptions: true,
    options: [
      { t: "Amortisert analyse er raskere å beregne.", ok: false },
      { t: "Amortisert analyse gir også en nedre grense.", ok: false },
      { t: "Man kan få et ugyldig svar om man prøver å beregne kjøretiden i verste tilfelle.", ok: false },
      { t: "Å bruke kjøretiden for verste tilfelle kan være for pessimistisk.", ok: true }
    ],
    steps: [
      "I mange algoritmer koster en operasjon $\\mathcal{O}(1)$ de første n − 1 gangene, men den n-te gangen blir dyr.",
      "Verste tilfelle ser bare på den dyre gangen, og det gir for høy kostnad for hver enkelt operasjon.",
      "Totalt sett er kostnaden for n operasjoner ofte bare $\\mathcal{O}(n)$, så gjennomsnittet per operasjon er $\\mathcal{O}(1)$."
    ],
    thinking: ["Spør: hva skjer med gjennomsnittet over mange operasjoner? Ett dyrt steg trenger ikke å dominere."],
    traps: [
      { t: "Amortisert analyse er raskere å beregne.", why: "Det er ikke derfor vi bruker den. Den gir et riktigere bilde av kostnaden." },
      { t: "Amortisert analyse gir også en nedre grense.", why: "Amortisert analyse gir en grense for gjennomsnittet over en serie operasjoner." },
      { t: "Man kan få et ugyldig svar om man prøver å beregne kjøretiden i verste tilfelle.", why: "Verste tilfelle er gyldig som øvre grense. Det er bare for pessimistisk." }
    ],
    answer: "[[green:Å bruke kjøretiden for verste tilfelle kan være for pessimistisk.]] Amortisert analyse viser gjennomsnittet over en serie operasjoner."
  },
  {
    id: "e25d-9", lecture: "2b", theme: 3, support: true, year: 2025, term: "15. desember 2025", oppg: 9,
    title: "Hvilken vei skal reduksjonen gå?", source: SRC_25D,
    text: ["Du studerer et problem P, og vil sammenligne det med et annet, kjent problem Q ved å finne en effektiv reduksjon. Hvilken vei vil du redusere for å vise hva? Forklar kort."],
    ownOptions: true,
    options: [
      { t: "Reduser alltid fra P til Q", ok: false },
      { t: "Hvis Q er vanskelig, reduser fra Q til P. Hvis Q er lett, reduser fra P til Q.", ok: true },
      { t: "Reduser alltid fra Q til P", ok: false },
      { t: "Retningen spiller ingen rolle", ok: false }
    ],
    steps: [
      "Hvis Q er vanskelig, og vi reduserer fra Q til P, får vi at P er minst like vanskelig som Q.",
      "Hvis Q er lett, og vi reduserer fra P til Q, får vi at P er lett.",
      "Retningen må derfor velges etter hva vi vet om Q."
    ],
    thinking: ["Spør: hva vil jeg vise? Å vise at P er lett: reduser P til noe lett. Å vise at P er vanskelig: reduser noe vanskelig til P."],
    traps: [
      { t: "Reduser alltid fra P til Q", why: "Det viser bare at P er lett hvis Q er lett. Hvis Q er vanskelig, sier det ingenting." },
      { t: "Reduser alltid fra Q til P", why: "Det viser bare at P er vanskelig hvis Q er vanskelig. Det er ikke alltid det vi vil vite." },
      { t: "Retningen spiller ingen rolle", why: "Retningen avgjør hva som kan konkluderes." }
    ],
    answer: "[[green:Hvis Q er vanskelig, reduser fra Q til P. Hvis Q er lett, reduser fra P til Q.]]"
  },
  {
    id: "e22d-14", lecture: "2b", theme: 3, support: true, year: 2022, term: "19. desember 2022", oppg: 14,
    title: "Grafisomorfi og faktorisering", source: SRC_22D,
    text: ["Din venn Smartnes mener at grafisomorfi er minst like vanskelig som faktorisering. For å etablere dette tenker hun å vise at en løsning på det ene problemet kan, med litt ekstra beregning, brukes til å løse det andre. Forklar hvilket problem sin løsning som i så fall må kunne brukes på det andre problemet, og hvorfor det fører til den ønskede konklusjonen."],
    ownOptions: true,
    options: [
      { t: "Faktorisering må kunne løses ved hjelp av grafisomorfi (F ≤P G)", ok: true },
      { t: "Grafisomorfi må kunne løses ved hjelp av faktorisering (G ≤P F)", ok: false },
      { t: "Begge kan reduseres til hverandre, så de er like vanskelige", ok: false },
      { t: "Ingen reduksjon trengs, fordi grafisomorfi alltid er lettere", ok: false }
    ],
    steps: [
      "Vi vil vise at grafisomorfi (G) er minst like vanskelig som faktorisering (F).",
      "Da må vi vise at F kan løses ved hjelp av G: $F \\leq_P G$.",
      "Hvis vi kan løse G, og oversettelsen fra F til G er billig, kan vi løse F. Derfor er G minst like vanskelig som F."
    ],
    thinking: ["Spør: hvilket problem skal være løseren, og hvilket problem skal løses? Løseren er G. Det som skal løses, er F."],
    traps: [
      { t: "Grafisomorfi må kunne løses ved hjelp av faktorisering (G ≤P F)", why: "Det ville vise at faktorisering er minst like vanskelig som grafisomorfi, ikke omvendt." },
      { t: "Begge kan reduseres til hverandre, så de er like vanskelige", why: "Smartnes vil vise én retning. Å vise begge retninger er et annet bevis." },
      { t: "Ingen reduksjon trengs, fordi grafisomorfi alltid er lettere", why: "Det er påstanden som skal vises, ikke en antagelse." }
    ],
    answer: "[[green:Faktorisering må kunne løses ved hjelp av grafisomorfi, altså F ≤P G.]] Da er G minst like vanskelig som F."
  },
  {
    id: "e24a-18", lecture: "2b", theme: 4, support: true, year: 2024, term: "5. august 2024", oppg: 18,
    title: "Reduksjoner mellom A og B", source: SRC_24A,
    text: ["Din venn Lurvik studerer to beslutningsproblemer, A og B, der han har en eksponentiell algoritme for A og en polynomisk algoritme for B. Han har vist at A ikke kan løses raskere enn eksponentielt. Lurvik har også funnet reduksjoner fra A til B og fra B til A. Hva kan du si om kjøretiden til hver av disse reduksjonene? Forklar kort."],
    ownOptions: true,
    options: [
      { t: "Reduksjonen fra A til B må være minst eksponentiell, ellers kunne A løses raskere enn eksponentielt.", ok: true },
      { t: "Reduksjonen fra B til A må være polynomisk, fordi B er polynomisk.", ok: false },
      { t: "Begge reduksjonene må være polynomiske.", ok: false },
      { t: "Reduksjonene er uten betydning, fordi A og B er like vanskelige.", ok: false }
    ],
    steps: [
      "Lurvik har bevist at A ikke kan løses raskere enn eksponentielt.",
      "Hvis reduksjonen fra A til B var raskere enn eksponentiell, kunne vi løse A ved å redusere til B og løse B polynomisk. Det ville bryte beviset.",
      "Om reduksjonen fra B til A sier vi ingenting. Den kan ha vilkårlig kjøretid, så vi kan ikke konkludere."
    ],
    thinking: ["Spør: hva ville skje om reduksjonen var rask? Da ville A kunne løses rask, og det er bevist umulig."],
    traps: [
      { t: "Reduksjonen fra B til A må være polynomisk, fordi B er polynomisk.", why: "Det følger ikke. B er polynomisk som problem, men reduksjonen kan ha en annen kjøretid." },
      { t: "Begge reduksjonene må være polynomiske.", why: "Det er ikke et krav i denne oppgaven. Lurvik kan ha reduksjoner med høy kjøretid." },
      { t: "Reduksjonene er uten betydning, fordi A og B er like vanskelige.", why: "Vi vet ikke at A og B er like vanskelige. Det er nettopp det reduksjonene skal fortelle." }
    ],
    answer: "[[green:Reduksjonen fra A til B må være minst eksponentiell]], ellers kunne vi løse A raskere. Om reduksjonen fra B til A sier vi bare at den kan være polynomisk, for eksempel en som løser B og velger et svar. Den generelle reduksjonen kan likevel bli dyr, fordi den kan lage store instanser av A."
  },
  {
    id: "o2b-2", lecture: "2b", theme: 1, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 2,
    title: "Sudoku: hvilken type problem?", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Funksjonen mystery(grid) går gjennom alle måter å fylle ut et delvis utfylt sudokubrett på, og returnerer True hvis en av dem er gyldig, ellers False."],
    ownOptions: true,
    options: [
      { t: "Et verifikasjonsproblem", ok: false },
      { t: "Et beslutningsproblem", ok: true },
      { t: "Et optimeringsproblem", ok: false },
      { t: "Et søkeproblem", ok: false }
    ],
    steps: [
      "Svaret er True eller False. Funksjonen svarer bare ja eller nei.",
      "Derfor er problemet et beslutningsproblem. Den finner ikke selve fullføringen."
    ],
    thinking: ["Spør: hva er svaret? Hvis det bare er ja eller nei, er det et beslutningsproblem."],
    traps: [
      { t: "Et søkeproblem", why: "Et søkeproblem gir selve løsningen, ikke bare ja eller nei." },
      { t: "Et verifikasjonsproblem", why: "Verifikasjon sjekker én gitt løsning. Her leter funksjonen etter en løsning." }
    ],
    answer: "[[green:Et beslutningsproblem]]: svaret er ja eller nei."
  },
  {
    id: "o2b-3", lecture: "2b", theme: 1, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 3,
    title: "Sudoku: returnerer en løsning", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Funksjonen another_mystery(grid) går gjennom alle fullføringer og returnerer den første gyldige, eller None hvis det ikke finnes noen."],
    ownOptions: true,
    options: [
      { t: "Et verifikasjonsproblem", ok: false },
      { t: "Et beslutningsproblem", ok: false },
      { t: "Et optimeringsproblem", ok: false },
      { t: "Et søkeproblem", ok: true }
    ],
    steps: [
      "Funksjonen returnerer selve fullføringen når den finnes.",
      "Det er et søkeproblem: vi ber om en løsning, ikke bare ja eller nei."
    ],
    thinking: ["Spør: får jeg tilbake en løsning, eller bare et svar? Her får vi en løsning."],
    traps: [
      { t: "Et beslutningsproblem", why: "Her returneres selve fullføringen, ikke bare True eller False." },
      { t: "Et verifikasjonsproblem", why: "Verifikasjon krever at løsningen er gitt som input." }
    ],
    answer: "[[green:Et søkeproblem]]: funksjonen returnerer en gyldig løsning, eller None."
  },
  {
    id: "o2b-4", lecture: "2b", theme: 1, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 4,
    title: "Verifisering mot søk", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Vi definerer verify(grid, completed), som bare sjekker om completed er en gyldig fullføring av grid. Hva er tidskompleksiteten til verify sammenlignet med mystery?"],
    ownOptions: true,
    options: [
      { t: "Begge har eksponentiell kjøretid i verste tilfelle.", ok: false },
      { t: "Begge har polynomisk kjøretid.", ok: false },
      { t: "verify har eksponentiell kjøretid, mens mystery har polynomisk kjøretid.", ok: false },
      { t: "verify har polynomisk kjøretid som funksjon av antall ruter, mens mystery har eksponentiell kjøretid som funksjon av antall tomme ruter.", ok: true }
    ],
    steps: [
      "verify sjekker én fullført løsning. Det tar polynomisk tid i antall ruter.",
      "mystery må prøve alle fullføringer, og antallet vokser eksponentielt med antall tomme ruter.",
      "Derfor er verifisering raskt, mens å finne en løsning kan være tregt."
    ],
    thinking: ["Spør: hva gjør hver funksjon? verify sjekker én gitt løsning. mystery prøver alle mulige."],
    traps: [
      { t: "Begge har eksponentiell kjøretid i verste tilfelle.", why: "verify sjekker bare én fullføring, så den er ikke eksponentiell." },
      { t: "Begge har polynomisk kjøretid.", why: "mystery må prøve alle fullføringer, og det er eksponentielt." },
      { t: "verify har eksponentiell kjøretid, mens mystery har polynomisk kjøretid.", why: "Det er motsatt." }
    ],
    answer: "[[green:verify er polynomisk, mens mystery er eksponentiell i antall tomme ruter.]]"
  },
  {
    id: "o2b-6", lecture: "2b", theme: 3, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 6,
    title: "Hvilken reduksjon viser hva?", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["La FOO, BAR og BAZ være tre problemer. Du vet at FOO er vanskelig og at BAZ er enkelt, men nå vil du finne ut noe om BAR. Hvilke av disse utsagnene stemmer?"],
    ownOptions: true,
    options: [
      { t: "For å finne ut om BAR er vanskelig, kan du redusere fra BAR til FOO.", ok: false },
      { t: "For å finne ut om BAR er enkelt, kan du redusere fra BAZ til BAR.", ok: false },
      { t: "For å finne ut om BAR er minst like vanskelig som FOO, kan du redusere fra FOO til BAR.", ok: true },
      { t: "Gitt det du vet, kan du ikke finne ut noe om BAR.", ok: false }
    ],
    steps: [
      "Hvis vi reduserer fra FOO til BAR, kan ikke BAR være enklere enn FOO. Da ville vi kunne løse FOO ved å redusere og løse BAR.",
      "Å redusere fra BAR til FOO sier ingenting om BAR.",
      "Å redusere fra BAZ til BAR sier heller ikke noe. Da trenger vi reduksjon fra BAR til BAZ for å si noe om at BAR er enkelt."
    ],
    thinking: ["Spør: hva vil jeg vise? For å vise at X er minst like vanskelig som Y, reduser Y til X."],
    traps: [
      { t: "For å finne ut om BAR er vanskelig, kan du redusere fra BAR til FOO.", why: "Å redusere til et vanskelig problem sier ingenting." },
      { t: "For å finne ut om BAR er enkelt, kan du redusere fra BAZ til BAR.", why: "Det gir ikke svar om BAR. Vi trenger reduksjon fra BAR til BAZ." },
      { t: "Gitt det du vet, kan du ikke finne ut noe om BAR.", why: "Det er feil: reduksjon fra FOO til BAR gir informasjon." }
    ],
    answer: "[[green:Reduser FOO til BAR for å vise at BAR er minst like vanskelig som FOO.]]"
  },
  {
    id: "o2b-7", lecture: "2b", theme: 4, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 7,
    title: "Kjøretiden til en reduksjon", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["La X og Y være beslutningsproblemer. Du har en algoritme med eksponentiell kjøretid som løser X, og en algoritme med polynomisk kjøretid som løser Y. Du har bevist at X ikke kan løses raskere enn eksponentielt. Hvilke av disse utsagnene stemmer?"],
    ownOptions: true,
    options: [
      { t: "Hvis du kan redusere fra X til Y, må reduksjonen ha eksponentiell kjøretid.", ok: true },
      { t: "Hvis du kan redusere fra Y til X, må reduksjonen ha polynomisk kjøretid.", ok: false },
      { t: "Hvis du kan redusere fra Y til X, betyr det at den polynomiske algoritmen for Y ikke kan være riktig.", ok: false },
      { t: "Det er umulig å redusere fra X til Y.", ok: false }
    ],
    steps: [
      "Hvis reduksjonen fra X til Y var polynomisk, kunne vi løse X ved å redusere til Y og løse Y polynomisk.",
      "Det ville bryte beviset om at X ikke kan løses raskere enn eksponentielt. Derfor må reduksjonen være minst eksponentiell.",
      "Reduksjonen fra Y til X sier ingenting om kjøretiden. Den kan være hva som helst."
    ],
    thinking: ["Spør: hva ville skje om reduksjonen var rask? Det ville gi en rask løser for X."],
    traps: [
      { t: "Hvis du kan redusere fra Y til X, må reduksjonen ha polynomisk kjøretid.", why: "Den kan være tung. Vi kan ikke konkludere om kjøretiden." },
      { t: "Hvis du kan redusere fra Y til X, betyr det at den polynomiske algoritmen for Y ikke kan være riktig.", why: "Det følger ikke. Y kan fortsatt være polynomisk løsbar." },
      { t: "Det er umulig å redusere fra X til Y.", why: "Det kan være mulig, bare med eksponentiell kjøretid." }
    ],
    answer: "[[green:En reduksjon fra X til Y må være eksponentiell, siden X ikke kan løses raskere.]]"
  },
  {
    id: "o2b-9", lecture: "2b", theme: 2, support: true, practice: true, ovNo: "2b", year: 2026, term: "Øving 2b", oppg: 9,
    title: "Hva returnerer reduksjonen?", source: { oppg: "Øving 2b (INGInious, arkivert)", oppgUrl: "https://drive.google.com/file/d/1eMtFt93zdbkNgssgsg36Q1BLk4ktcS67/view", losn: "lf-2b.pdf (lysark med kommentarer til øvingen)" },
    text: ["Du ønsker å løse INDEPENDENT-SET ved å redusere til CLIQUE. Gitt en graf G og et tall k, hva skal reduksjonen returnere?"],
    ownOptions: true,
    options: [
      { t: "Komplementet av G og samme k", ok: true },
      { t: "G og samme k", ok: false },
      { t: "Komplementet av G og k − 1", ok: false },
      { t: "G med alle kanter fjernet og k", ok: false }
    ],
    steps: [
      "En uavhengig mengde i G er en klikk i komplementet av G.",
      "Derfor returnerer reduksjonen (komplementet av G, k). Samme k, siden vi trenger en mengde med k noder.",
      "$IS-TO-CLIQUE(G, k) = (G', k)$"
    ],
    thinking: ["Spør: hva gjør en uavhengig mengde til en klikk? Komplementet, der manglende kanter blir til kanter."],
    traps: [
      { t: "G og samme k", why: "Da løser vi CLIQUE på G, og det er ikke det samme som INDEPENDENT-SET." },
      { t: "Komplementet av G og k − 1", why: "Vi trenger k noder, så k skal være samme." },
      { t: "G med alle kanter fjernet og k", why: "Da finnes det ingen klikker av størrelse k > 1." }
    ],
    answer: "[[green:(komplementet av G, k)]]. Uavhengige noder i G blir en klikk i komplementet."
  }
];

