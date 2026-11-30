// Migrert fra TDT4120-artifacten (09-ov1-kort.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
// ---------- Øving 1 som kort i samme format som eksamenskortene ----------
// Oppgavene er fra øving 1 (INGInious). Fasit er fra løsningsforslaget lf-01 på Drive.
// practice: true betyr at kortet er øving, ikke eksamen.
export const SRC_OV1 = { oppg: "Øving 1, INGInious", oppgUrl: "https://drive.google.com/file/d/1R_ZZBxTmOKgfqFdav8CT3ITIBeEix8bM/view", losn: "lf-01.pdf (Drive)" };

export const EXAM_CARDS_PART_11 = [
  {
    id: "ov1-2", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 2, practice: true, ovNo: "1",
    title: "Hvilke logaritmer stemmer?", source: SRC_OV1,
    text: ["Hvilke av disse utsagnene om logaritmer stemmer?"],
    multi: true,
    options: [
      { t: "$\\log_2 1024 = 10$", ok: true },
      { t: "$\\log_a b < \\log_{a+1} b$, der $a, b > 1$", ok: false },
      { t: "$\\log_a a^n = n$", ok: true },
      { t: "$\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$", ok: true },
      { t: "$\\log_a b = \\dfrac{\\log_c a}{\\log_c b}$", ok: false },
      { t: "$\\log_3 126 \\approx 5.2$", ok: false }
    ],
    steps: [
      "Husk: $\\log_a x = n$ betyr at $a^n = x$.",
      "Utsagn 1: $2^{10} = 1024$. Riktig.",
      "Utsagn 2: Med større grunntall blir logaritmen mindre. Så $\\log_a b$ er større enn $\\log_{a+1} b$. Feil.",
      "Utsagn 3: $\\log_a a^n$ spør hvilken eksponent vi må sette på $a$ for å få $a^n$. Svaret er $n$. Riktig.",
      "Utsagn 4: Regelen for å bytte grunntall er $\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$. Riktig.",
      "Utsagn 5: $3^4 = 81$ og $3^5 = 243$. Da må $\\log_3 126$ ligge mellom 4 og 5, ikke på 5,2. Feil."
    ],
    thinking: [
      "Gjør om hver logaritme til en potens, og sjekk med ett tall.",
      "Hvis du er usikker på grunntall, velg $a = c = 2$ og regn ut begge sidene."
    ],
    traps: [
      { t: "$\\log_a b = \\dfrac{\\log_c a}{\\log_c b}$", why: "Brøken er snudd. Bruk regelen med $\\log_c b$ i telleren." },
      { t: "$\\log_3 126 \\approx 5.2$", why: "Du har regnet med en logaritme i feil grunntall, eller ikke sjekket med potenser." }
    ],
    answer: "Riktig: $\\log_2 1024 = 10$, $\\log_a a^n = n$ og $\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$. Feil: $\\log_a b < \\log_{a+1} b$ og $\\log_3 126 \\approx 5.2$."
  },
  {
    id: "ov1-3", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 3, practice: true, ovNo: "1",
    title: "Hva må gjelde når a mod n = 1?", source: SRC_OV1,
    text: ["Hvilket av disse utsagnene må stemme, gitt at $a \\bmod n = 1$?"],
    options: [
      { t: "$a$ er delelig på $n$", ok: false },
      { t: "$a - 1$ er delelig på $n$", ok: true },
      { t: "$a + 1$ er delelig på $n$", ok: false }
    ],
    steps: [
      "$a \\bmod n = 1$ betyr at resten er 1 når vi deler $a$ på $n$.",
      "Da er $a = x \\cdot n + 1$ for et heltall $x$.",
      "Trekk fra 1: $a - 1 = x \\cdot n$.",
      "Da er $a - 1$ delelig på $n$. Svaret er riktig."
    ],
    thinking: [
      "Skriv $a$ som (noe) $\\cdot n$ + rest. Rest er 1.",
      "Hva må du trekke fra for å bli kvitt resten?"
    ],
    traps: [
      { t: "$a$ er delelig på $n$", why: "Resten er 1, så $a$ er ikke delelig på $n$. Det hadde bare vært riktig med rest 0." },
      { t: "$a + 1$ er delelig på $n$", why: "Hvis du legger til 1, blir resten 2, ikke 0. Du må trekke fra 1." }
    ],
    answer: "$a = x \\cdot n + 1$, altså $a - 1 = x \\cdot n$. Derfor er $a - 1$ delelig på $n$."
  },
  {
    id: "ov1-4", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 4, practice: true, ovNo: "1",
    title: "Rekkefølgen av kjøretidsklasser", source: SRC_OV1,
    text: ["Velg alternativet som ordner kjøretidsklassene i stigende rekkefølge. Med linearitmisk menes $\\Theta(n \\lg n)$."],
    options: [
      { t: "konstant, eksponentiell, kvadratisk, linearitmisk, faktoriell, kubisk, logaritmisk, lineær", ok: false },
      { t: "konstant, logaritmisk, lineær, linearitmisk, kvadratisk, kubisk, eksponentiell, faktoriell", ok: true },
      { t: "kubisk, logaritmisk, faktoriell, lineær, kvadratisk, konstant, linearitmisk, eksponentiell", ok: false },
      { t: "konstant, logaritmisk, linearitmisk, lineær, kvadratisk, kubisk, eksponentiell, faktoriell", ok: false }
    ],
    steps: [
      "Skriv hver klasse som et uttrykk: $\\Theta(1)$, $\\Theta(\\lg n)$, $\\Theta(n)$, $\\Theta(n \\lg n)$, $\\Theta(n^2)$, $\\Theta(n^3)$, $\\Theta(2^n)$, $\\Theta(n!)$.",
      "Sett dem i rekkefølge fra minst til størst.",
      "Riktig rekkefølge: konstant, logaritmisk, lineær, linearitmisk, kvadratisk, kubisk, eksponentiell, faktoriell."
    ],
    thinking: [
      "Lineær $n$ kommer før $n \\lg n$, fordi $n \\lg n$ er $n$ ganger større.",
      "Eksponentiell $2^n$ kommer før faktoriell $n!$."
    ],
    traps: [
      { t: "linearitmisk før lineær", why: "$n \\lg n$ er alltid større enn $n$ for store $n$. Lineær kommer først." },
      { t: "kubisk før kvadratisk", why: "$n^3$ vokser raskere enn $n^2$. Kubisk kommer etter kvadratisk." }
    ],
    answer: "Rekkefølgen er konstant, logaritmisk, lineær, linearitmisk, kvadratisk, kubisk, eksponentiell, faktoriell."
  },
  {
    id: "ov1-5", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 5, practice: true, ovNo: "1",
    title: "Er $f(n) = \\lg(n^{\\lg 5})$ og $g(n) = \\lg(5^{\\lg n})$ like?", source: SRC_OV1,
    text: ["La $f(n) = \\lg(n^{\\lg 5})$ og $g(n) = \\lg(5^{\\lg n})$. Hvilke av disse utsagnene stemmer?"],
    multi: true,
    options: [
      { t: "$f(n) = \\Omega(g(n))$", ok: true },
      { t: "$f(n) = o(g(n))$", ok: false },
      { t: "$f(n) = \\omega(g(n))$", ok: false },
      { t: "$f(n) = O(g(n))$", ok: true },
      { t: "$f(n) = \\Theta(g(n))$", ok: true }
    ],
    steps: [
      "$f(n) = \\lg(n^{\\lg 5}) = \\lg 5 \\cdot \\lg n$. Regelen er $\\lg(x^y) = y \\cdot \\lg x$.",
      "$g(n) = \\lg(5^{\\lg n}) = \\lg n \\cdot \\lg 5$.",
      "Begge er like: $f(n) = g(n)$.",
      "Når to funksjoner er like, er de $O$, $\\Omega$ og $\\Theta$ av hverandre. De strenge $o$ og $\\omega$ er ikke oppfylt."
    ],
    thinking: [
      "Skriv om med loggregler før du sammenligner.",
      "Er funksjonene like, er grensen med likhet riktig. Strenge grenser holder ikke."
    ],
    traps: [
      { t: "$f(n) = o(g(n))$", why: "$o$ krever at $f$ er strengt mindre. Her er $f = g$." },
      { t: "$f(n) = \\omega(g(n))$", why: "Også $\\omega$ krever at $f$ er strengt større. Her er de like." }
    ],
    answer: "Riktig: $\\Omega$, $O$ og $\\Theta$. Feil: $o$ og $\\omega$. Grunnen er at $f(n) = g(n) = \\lg 5 \\cdot \\lg n$."
  },
  {
    id: "ov1-6", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 6, practice: true, ovNo: "1",
    title: "Er $f(n) = n^2 \\lg n + n + n \\lg n$ og $g(n) = n^2$ like?", source: SRC_OV1,
    text: ["La $f(n) = n^2 \\lg n + n + n \\lg n$ og $g(n) = n^2$. Hvilke av disse utsagnene stemmer?"],
    multi: true,
    options: [
      { t: "$f(n) = \\Theta(g(n))$", ok: false },
      { t: "$f(n) = \\omega(g(n))$", ok: true },
      { t: "$g(n) = O(f(n))$", ok: true },
      { t: "$g(n) = \\omega(f(n))$", ok: false },
      { t: "$g(n) = \\Theta(f(n))$", ok: false },
      { t: "$f(n) = O(g(n))$", ok: false }
    ],
    steps: [
      "Del $f$ på $g$: $\\dfrac{f(n)}{g(n)} = \\dfrac{n^2 \\lg n + n + n \\lg n}{n^2}$.",
      "Del hvert ledd på $n^2$: $\\lg n + \\dfrac{1}{n} + \\dfrac{\\lg n}{n}$.",
      "Når $n$ blir stor, går $\\lg n$ mot uendelig. De to siste leddene går mot 0.",
      "Brøken går mot uendelig. Derfor er $f$ mye større enn $g$: $f(n) = \\omega(g(n))$.",
      "Da er $g$ mindre enn $f$, så $g(n) = O(f(n))$ er riktig."
    ],
    thinking: [
      "Når $f/g$ går mot uendelig, er $f$ strengt større.",
      "Når $f/g$ går mot en konstant, er de $\\Theta$ av hverandre."
    ],
    traps: [
      { t: "$f(n) = \\Theta(g(n))$", why: "$\\lg n$ vokser mot uendelig, så brøken er ikke en konstant. Da er det ikke $\\Theta$." },
      { t: "$g(n) = \\omega(f(n))$", why: "Det er motsatt: $g$ er mindre enn $f$." }
    ],
    answer: "Riktig: $f(n) = \\omega(g(n))$ og $g(n) = O(f(n))$. Forklaringen er at $f(n)/g(n) = \\lg n + \\dfrac{1}{n} + \\dfrac{\\lg n}{n}$ går mot uendelig."
  },
  {
    id: "ov1-7", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 7, practice: true, ovNo: "1",
    title: "Kjøretiden til Insertion-Sort", source: SRC_OV1,
    text: ["Hvilket av disse uttrykkene beskriver kjøretiden til Insertion-Sort?"],
    code: ["Insertion-Sort(A, n)", "1  for i = 2 to n", "2    key = A[i]", "3    j = i − 1", "4    while j > 0 and A[j] > key", "5      A[j + 1] = A[j]", "6      j = j − 1", "7    A[j + 1] = key"],
    options: [
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Omega(n^2)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$O(n^2)$", ok: true }
    ],
    steps: [
      "Beste tilfelle (sortert input): $\\Omega(n)$. Hver node sjekkes minst én gang.",
      "Verste tilfelle (omvendt sortert): $\\Theta(n^2)$. Da flyttes nesten alle par.",
      "Uten antagelser om input er kjøretiden $O(n^2)$ og $\\Omega(n)$. Det beste svaret blant alternativene er $O(n^2)$.",
      "$\\Omega(n^2)$ er feil, fordi beste tilfelle er bare $n$ steg."
    ],
    thinking: [
      "Tenk først på sortert input, og så på omvendt sortert input.",
      "$O$ gir en øvre grense for alle input. Det er svaret når vi ikke vet hvilket input som kommer."
    ],
    traps: [
      { t: "$\\Theta(n)$", why: "Det er bare riktig for beste tilfelle. Verste tilfelle er kvadratisk." },
      { t: "$\\Omega(n^2)$", why: "Ω er en nedre grense. Beste tilfelle er bare lineært, så $\\Omega(n^2)$ holder ikke." }
    ],
    answer: "$O(n^2)$. Insertion-Sort er $\\Omega(n)$ i beste tilfelle og $O(n^2)$ i verste tilfelle, så $O(n^2)$ gjelder for alle input."
  },
  {
    id: "ov1-9", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 9, practice: true, ovNo: "1",
    title: "Kjøretiden til Dual-Sort", source: SRC_OV1,
    text: ["En tenkt sorteringsalgoritme, DUAL-SORT, sorterer en tabell, A = ⟨a₁, a₂, …, aₙ⟩, ved å iterere over tabellen ⌊n/2⌋ ganger. I hver iterasjon, i, finner algoritmen det minste og største elementet i ⟨aᵢ, aᵢ₊₁, …, aₙ₋ᵢ₊₁⟩ og bytter om aᵢ og aₙ₋ᵢ₊₁ med henholdsvis det minste og største elementet.", "Hvilket uttrykk beskriver kjøretiden til DUAL-SORT mest nøyaktig?"],
    options: [
      { t: "$O(n^3)$", ok: false },
      { t: "$\\Omega(1)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: true },
      { t: "$\\Omega(n^3)$", ok: false },
      { t: "$O(n^2)$", ok: false },
      { t: "$\\Theta(n \\lg n)$", ok: false }
    ],
    steps: [
      "Antall runder er $\\lfloor n/2 \\rfloor$.",
      "I runde $i$ er det $n - 2i + 2$ elementer å se på.",
      "Summen blir $\\sum_{i=1}^{\\lfloor n/2 \\rfloor} (n - 2i + 2)$. Den er mellom $\\dfrac{n^2}{4}$ og $\\dfrac{n^2}{2}$.",
      "Derfor er kjøretiden $\\Theta(n^2)$.",
      "$O(n^2)$ er også riktig, men $\\Theta(n^2)$ er det mest nøyaktige svaret."
    ],
    thinking: [
      "Tell først hvor mange runder det er. Tell så hvor mange elementer hver runde ser på.",
      "Summer leddene. Da får du en andregradsfunksjon i $n$."
    ],
    traps: [
      { t: "$O(n^2)$", why: "Riktig som øvre grense, men ikke den mest nøyaktige. Vi kan også si $\\Theta(n^2)$, fordi summen både er minst og høyst $n^2$ ganger en konstant." },
      { t: "$\\Theta(n \\lg n)$", why: "Dual-Sort har ikke delt opp problemet. Den går gjennom tabellen mange ganger, så loggen dukker ikke opp." }
    ],
    answer: "$\\Theta(n^2)$. Antall runder er $\\lfloor n/2 \\rfloor$, og hver runde ser på $n - 2i + 2$ elementer. Summen er $\\Theta(n^2)$."
  },
  {
    id: "ov1-12", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 12, practice: true, ovNo: "1",
    title: "Forenkle $O(n^2) + \\Theta(n^3)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $O(n^2) + \\Theta(n^3)$ til det enkleste ekvivalente uttrykket som ikke mister presisjon."],
    options: [
      { t: "$\\Theta(n^3)$", ok: true },
      { t: "$O(n^2) + \\Theta(n^3)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$O(n^3)$", ok: false },
      { t: "$O(n^2)$", ok: false }
    ],
    steps: [
      "Leddet $O(n^2)$ er høyst $n^2$ i størrelse.",
      "Leddet $\\Theta(n^3)$ er alltid $n^3$ i størrelse.",
      "$n^3$ vokser raskere enn $n^2$. Derfor kan $O(n^2)$ fjernes uten tap av presisjon.",
      "Svaret er $\\Theta(n^3)$."
    ],
    thinking: [
      "Spør: hvilket ledd dominerer når $n$ blir stor?"
    ],
    traps: [
      { t: "$O(n^3)$", why: "Det er riktig som øvre grense, men det er ikke det mest presise svaret. $\\Theta(n^3)$ er bedre." }
    ],
    answer: "$\\Theta(n^3)$. Leddet $n^3$ dominerer, så $n^2$ kan fjernes."
  },
  {
    id: "ov1-13", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 13, practice: true, ovNo: "1",
    title: "Forenkle $\\Omega(n^2) + \\Theta(n^3)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $\\Omega(n^2) + \\Theta(n^3)$."],
    options: [
      { t: "$\\Omega(n^2) + \\Theta(n^3)$", ok: false },
      { t: "$\\Theta(n^3)$", ok: false },
      { t: "$\\Theta(n^2)$", ok: false },
      { t: "$\\Omega(n^3)$", ok: true },
      { t: "$\\Omega(n^2)$", ok: false }
    ],
    steps: [
      "$\\Omega(n^2)$ betyr at leddet er minst $n^2$. Det kan være mye større, for eksempel $n^{100}$.",
      "$\\Theta(n^3)$ betyr at leddet alltid har $n^3$ i størrelse.",
      "Vi kan ikke fjerne $\\Omega(n^2)$, fordi den kan være større enn $n^3$.",
      "Den nedre grensen som alltid holder, er $\\Omega(n^3)$."
    ],
    thinking: [
      "Forskjellen fra forrige oppgave: her er leddet med $\\Omega$, ikke $O$. Det kan vokse mer."
    ],
    traps: [
      { t: "$\\Theta(n^3)$", why: "Det er ikke sikkert kjøretiden er $\\Theta(n^3)$. $\\Omega(n^2)$-leddet kan være større enn $n^3$." }
    ],
    answer: "$\\Omega(n^3)$. $\\Theta(n^3)$ gir alltid et ledd av størrelse $n^3$, og $\\Omega(n^2)$ sier bare at det finnes et ledd på minst $n^2$. Derfor er svaret $\\Omega(n^3)$."
  },
  {
    id: "ov1-14", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 14, practice: true, ovNo: "1",
    title: "Forenkle $O(n^3) \\cdot \\Omega(n) + \\Theta(\\lg \\lg n)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $O(n^3) \\cdot \\Omega(n) + \\Theta(\\lg \\lg n)$."],
    options: [
      { t: "$\\Omega(\\lg \\lg n)$", ok: true },
      { t: "$\\Omega(n)$", ok: false },
      { t: "$\\Theta(n^4)$", ok: false },
      { t: "$\\Theta(\\lg \\lg n)$", ok: false },
      { t: "$O(n^3) + \\Theta(\\lg \\lg n)$", ok: false }
    ],
    steps: [
      "Produktet $O(n^3) \\cdot \\Omega(n)$ kan være hva som helst. Det kan vokse veldig sakte, og det kan vokse veldig raskt.",
      "Vi kan derfor ikke gi noen øvre grense for produktet.",
      "Leddet $\\Theta(\\lg \\lg n)$ er med i summen hele tiden. Summen er minst $\\lg \\lg n$.",
      "Svaret er $\\Omega(\\lg \\lg n)$."
    ],
    thinking: [
      "Når ett ledd er ukjent i begge retninger, kan du ikke gi en øvre grense på summen.",
      "En summe er minst like stor som det største nedre leddet."
    ],
    traps: [
      { t: "$\\Theta(n^4)$", why: "$O(n^3)$ er en øvre grense, ikke en grense som gjelder for alle $n$. Produktet kan være lite." },
      { t: "$\\Theta(\\lg \\lg n)$", why: "Vi kan ikke si noe øvre om hele uttrykket, så det holder bare med $\\Omega$." }
    ],
    answer: "$\\Omega(\\lg \\lg n)$. Vi kan ikke gi en øvre grense, men leddet $\\Theta(\\lg \\lg n)$ gir alltid en nedre grense."
  },
  {
    id: "ov1-17", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 17, practice: true, ovNo: "1",
    title: "Forenkle $O(n^a) + \\Omega(n^b / n^3) + \\Theta(n^{10} / n^c)$", source: SRC_OV1,
    text: ["Forenkle uttrykket $O(n^a) + \\Omega(n^b / O(n^3)) + \\Theta(n^{10} / \\Theta(n^c))$, der $a, b, c \\in [4, 7]$."],
    options: [
      { t: "$\\Omega(n^b) + \\Theta(n^{10-c})$", ok: false },
      { t: "$\\Omega(n^{10})$", ok: false },
      { t: "$\\Omega(n^{b-3})$", ok: false },
      { t: "$\\Omega(n^b)$", ok: false },
      { t: "$\\Theta(n^{10-c})$", ok: false },
      { t: "$\\Omega(n^b) + \\Theta(n^{10})$", ok: false },
      { t: "$\\Omega(n^{10} + n^{b-c})$", ok: false },
      { t: "$\\Omega(n^{b-3} + n^{10-c})$", ok: true }
    ],
    steps: [
      "Første brøk: $\\Omega(n^b) / O(n^3)$. Telleren er minst $n^b$, og nevneren er høyst $n^3$. Resultatet er minst $n^{b-3}$, altså $\\Omega(n^{b-3})$.",
      "Andre brøk: $\\Theta(n^{10}) / \\Theta(n^c)$ blir $\\Theta(n^{10-c})$.",
      "Nå har vi $O(n^a) + \\Omega(n^{b-3}) + \\Theta(n^{10-c})$.",
      "Leddet $O(n^a)$ gir bare en øvre grense, og den kan fjernes i den nedre grensen.",
      "Svaret er $\\Omega(n^{b-3} + n^{10-c})$."
    ],
    thinking: [
      "Forenkle hver brøk for seg først. Da blir summen lettere.",
      "Husk at $\\Omega(n^x)/O(n^y)$ gir $\\Omega(n^{x-y})$."
    ],
    traps: [
      { t: "$\\Omega(n^b) + \\Theta(n^{10-c})$", why: "Du har glemt å trekke fra 3 i eksponenten til $n^b$. Nevneren er høyst $n^3$." },
      { t: "$\\Omega(n^{10} + n^{b-c})$", why: "Eksponentene er byttet. Den ene brøken gir $n^{b-3}$ og den andre $n^{10-c}$." }
    ],
    answer: "$\\Omega(n^{b-3} + n^{10-c})$. Brøkene blir $\\Omega(n^{b-3})$ og $\\Theta(n^{10-c})$, og $O(n^a)$ faller bort."
  },
  {
    id: "ov1-19", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 19, practice: true, ovNo: "1",
    title: "Beste og verste tilfelle", source: SRC_OV1,
    text: ["Kjøretiden til en algoritme kan skrives som $\\Omega(n) + \\Theta(n^2 \\lg n) + O(n^3)$. La $B(n)$ være kjøretiden i beste tilfelle og $W(n)$ kjøretiden i verste tilfelle. Hvilke utsagn stemmer?"],
    multi: true,
    options: [
      { t: "$W(n) = \\Theta(n)$", ok: false },
      { t: "$W(n) = \\Theta(n^2 \\lg n)$", ok: false },
      { t: "$W(n) = \\Omega(n)$", ok: true },
      { t: "$B(n) = \\Theta(n^3)$", ok: false },
      { t: "$W(n) = \\omega(n^2 \\lg n)$", ok: false },
      { t: "$B(n) = O(n^3)$", ok: false },
      { t: "$B(n) = \\omega(n^2)$", ok: true }
    ],
    steps: [
      "Leddet $\\Omega(n)$ har ingen øvre grense. Derfor kan vi bare si noe om nedre grenser.",
      "Leddet $\\Theta(n^2 \\lg n)$ gir at kjøretiden er minst $n^2 \\lg n$ for store $n$.",
      "Verste tilfelle: kjøretiden er minst $\\Omega(n^2 \\lg n)$ fra Θ-leddet, og da er også $\\Omega(n)$ riktig. Av alternativene er $\\Omega(n)$ det som stemmer.",
      "Beste tilfelle: kjøretiden er mer enn $n^2$ for store $n$, så $B(n) = \\omega(n^2)$."
    ],
    thinking: [
      "Når du bare har nedre grenser, kan du si hvor stor kjøretiden er minst.",
      "Det er ikke mulig å si den eksakte kjøretiden her."
    ],
    traps: [
      { t: "$W(n) = \\Theta(n)$", why: "$\\Theta$ krever en øvre grense også. Vi har ikke det her." }
    ],
    answer: "$W(n) = \\Omega(n)$ og $B(n) = \\omega(n^2)$. Leddet $\\Theta(n^2 \\lg n)$ gir en nedre grense, og ingen øvre grense er gitt. Derfor kan vi ikke si noe eksakt om kjøretiden."
  },
  {
    id: "ov1-20", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 20, practice: true, ovNo: "1",
    title: "Kjøretiden til K-LARGEST", source: SRC_OV1,
    text: ["Gitt en usortert tabell, A = ⟨a₁, a₂, …, aₙ⟩, hvor aᵢ > 0, ønsker vi å finne summen av de k største tallene i tabellen (1 ⩽ k ⩽ n). For å løse dette problemet har algoritmen K-LARGEST blitt laget:", "Hvilke uttrykk beskriver kjøretiden til K-LARGEST?"],
    code: ["K-Largest(A, k, n)", "1  let B[1:k] be a new array", "2  for i = 1 to k", "3    B[i] = 0", "4  for i = 1 to n", "5    if A[i] > B[1]", "6      B[1] = A[i]", "7      j = 2", "8      while j ≤ k and B[j−1] > B[j]", "9        exchange B[j−1] with B[j]", "10       j = j + 1", "11 sum = 0", "12 for i = 1 to k", "13   sum = sum + B[i]", "14 return sum"],
    multi: true,
    options: [
      { t: "$O(n^2)$", ok: true },
      { t: "$\\Omega(n + k^2)$", ok: true },
      { t: "$O(nk)$", ok: true },
      { t: "$O(n + k^2)$", ok: false },
      { t: "$O(n)$", ok: false },
      { t: "$\\Omega(n^2)$", ok: false },
      { t: "$\\Theta(nk)$", ok: false }
    ],
    steps: [
      "Den ytre løkken går gjennom $n$ tall, så det er $n$ runder.",
      "For hvert tall kan den indre løkken gå opptil $k$ ganger.",
      "I verste tilfelle blir det $n \\cdot k$ steg: $O(nk)$.",
      "Siden $k \\le n$, er $nk \\le n^2$, så $O(n^2)$ er også riktig.",
      "I beste tilfelle må algoritmen gå gjennom alle $n$ tallene, og de første $k$ tallene gir minst $k^2$ steg. Derfor er $\\Omega(n + k^2)$ riktig."
    ],
    thinking: [
      "Tell løkkene innerst først. Tenk så på hva som skjer i beste og verste tilfelle hver for seg."
    ],
    traps: [
      { t: "$O(n + k^2)$", why: "Dette er ikke en øvre grense. Verste tilfelle er $n \\cdot k$, og det kan være større enn $n + k^2$." },
      { t: "$\\Theta(nk)$", why: "Beste tilfelle er ikke $nk$. Da er kjøretiden lavere, så $\\Theta$ passer ikke." }
    ],
    answer: "Riktig: $O(n^2)$, $O(nk)$ og $\\Omega(n + k^2)$. Verste tilfelle er $O(nk)$, og beste tilfelle er $\\Omega(n + k^2)$."
  },
  {
    id: "ov1-21", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 21, practice: true, ovNo: "1",
    title: "Labyrintutforskning med CAN-ESCAPE", source: SRC_OV1,
    text: ["Gitt en labyrint uten sykler, slik som denne, ønsker vi å finne ut om det fra inngangen er mulig å komme seg til utgangen. Til dette er algoritmen CAN-ESCAPE laget. Den tar inn en labyrint, M, og en lokasjon, ℓ = (x, y, direction), der direction er retningen man skal gå fra lokasjonen (øst, vest, nord eller sør).", "Gitt at labyrinten har størrelse n × n, hva er den mest nøyaktige beskrivelsen du kan gi av kjøretiden til CAN-ESCAPE i verste tilfelle?", "Hjelpeprosedyrer: IS-GOAL(ℓ) returnerer TRUE hvis ℓ er utgangen, ellers FALSE. Kjøretid O(1). EXPLORE(M, ℓ) beveger seg fra ℓ i retningen ℓ.direction til et kryss, utgangen eller enden av en blindvei, og returnerer stedet. Kjøretid O(k), der k er antall ruter den går over. POSSIBLE-DIRECTIONS(M, ℓ) returnerer alle lovlige retninger fra ℓ, unntatt ℓ.direction. Kjøretid O(1).", "Merk: Labyrinten har ingen sykler. Derfor kan man ikke nå samme plass to ganger, så lenge man aldri går tilbake i retningen man kom fra."],
    code: ["Can-Escape(M, ℓ)", "1  let S be a new stack", "2  Push(S, ℓ)", "3  while not Stack-Empty(S)", "4    ℓ = Pop(S)", "5    ℓ_new = Explore(M, ℓ)", "6    if Is-Goal(ℓ_new)", "7      return True", "8    for direction in Possible-Directions(M, ℓ_new)", "9      let ℓ_copy be a new location", "10     ℓ_copy.x = ℓ_new.x", "11     ℓ_copy.y = ℓ_new.y", "12     ℓ_copy.direction = direction", "13     Push(S, ℓ_copy)", "14 return False"],
    options: [
      { t: "$O(n^n)$", ok: false },
      { t: "$O(n^3)$", ok: false },
      { t: "$O(n \\lg n)$", ok: false },
      { t: "$O(n^2)$", ok: true },
      { t: "Algoritmen kan i noen tilfeller aldri stoppe", ok: false },
      { t: "$O(n)$", ok: false }
    ],
    steps: [
      "Labyrinten har ingen sykler. Derfor besøker EXPLORE hver rute høyst én gang.",
      "Labyrinten har $n \\times n$ ruter, så det er høyst $n^2$ ruter å besøke.",
      "Hvert kryss behandles høyst én gang, og det er også høyst $n^2$ kryss.",
      "Hver annen operasjon tar konstant tid, så totalt blir det $O(n^2)$."
    ],
    thinking: [
      "Hvor mange ruter kan algoritmen besøke? Det er antall ruter i labyrinten.",
      "Ingen sykler betyr at ingen rute besøkes to ganger."
    ],
    traps: [
      { t: "$O(n)$", why: "Labyrinten har $n^2$ ruter, ikke $n$. Algoritmen må i verste tilfelle gå gjennom mange av dem." },
      { t: "Algoritmen kan i noen tilfeller aldri stoppe", why: "Uten sykler kan den ikke gå i ring, så den stopper alltid." }
    ],
    answer: "$O(n^2)$. Det er høyst $n^2$ ruter, og hver rute besøkes høyst én gang."
  },
  {
    id: "ov1-15", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 15, practice: true, ovNo: "1",
    title: "Hvilke uttrykk passer på høyre side?", source: SRC_OV1,
    text: ["Betrakt ligningen Ω(n²) + Θ(n² lg n) = ?", "Hvilke av uttrykkene passer på høyre side?"],
    multi: true,
    options: [
      { t: "$O(n \\lg n) + \\Omega(n)$", ok: true },
      { t: "$\\Theta(n^2 \\lg n)$", ok: false },
      { t: "$\\Omega(n^2 \\lg n) + \\Theta(n^3)$", ok: false },
      { t: "$\\Omega(n^2 \\lg n)$", ok: true },
      { t: "$\\Omega(n^2)$", ok: true },
      { t: "$O(n^4)$", ok: false },
      { t: "$\\Omega(1) + \\Theta(n^2 \\lg n)$", ok: true }
    ],
    steps: [
      "Venstre side er minst $n^2$, og den kan være større.",
      "Høyre side må kunne beskrive alt venstre side kan være.",
      "$\\Theta(n^2 \\lg n)$ er feil, fordi venstre side kan være større enn $n^2 \\lg n$.",
      "$O(n^4)$ er feil, fordi venstre side kan være $n^5$."
    ],
    thinking: ["Venstre side har bare en nedre grense. Høyre side må derfor også være like løs eller løsere."],
    traps: [
      { t: "$\\Theta(n^2 \\lg n)$", why: "Θ krever også en øvre grense. Venstre side har ingen øvre grense." }
    ],
    answer: "Riktig: $O(n \\lg n) + \\Omega(n)$, $\\Omega(n^2 \\lg n)$, $\\Omega(n^2)$ og $\\Omega(1) + \\Theta(n^2 \\lg n)$. Feil: $\\Theta(n^2 \\lg n)$, $\\Omega(n^2 \\lg n) + \\Theta(n^3)$ og $O(n^4)$."
  },
  {
    id: "ov1-16", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 16, practice: true, ovNo: "1",
    title: "Hvilke uttrykk passer på høyre side?", source: SRC_OV1,
    text: ["Betrakt ligningen Θ(n²) + O(lg n) = ?", "Hvilke av uttrykkene passer på høyre side?"],
    multi: true,
    options: [
      { t: "$\\Theta(n^2) + O(n^3)$", ok: true },
      { t: "$O(\\lg n)$", ok: false },
      { t: "$O(n!)$", ok: true },
      { t: "$\\Theta(n^2)$", ok: true },
      { t: "$\\Theta(n^3) + O(n \\lg n)$", ok: false },
      { t: "$\\Omega(n)$", ok: true },
      { t: "$\\Theta(n^3)$", ok: false }
    ],
    steps: [
      "Venstre side er minst $n^2$.",
      "$O(\\lg n)$ er feil, fordi $n^2$ er større enn $\\lg n$.",
      "$\\Theta(n^3)$ er feil, fordi venstre side ikke har et ledd av størrelse $n^3$.",
      "$\\Omega(n)$ er riktig, fordi $n^2$ er større enn $n$."
    ],
    thinking: ["Spør: er høyre side minst like stor som venstre side for alle mulige tolkninger?"],
    traps: [
      { t: "$O(\\lg n)$", why: "Venstre side er minst $n^2$, og det er mye større enn $\\lg n$." }
    ],
    answer: "Riktig: $\\Theta(n^2) + O(n^3)$, $O(n!)$, $\\Theta(n^2)$ og $\\Omega(n)$. Feil: $O(\\lg n)$, $\\Theta(n^3) + O(n \\lg n)$ og $\\Theta(n^3)$."
  },
  {
    id: "ov1-18", lecture: 1, theme: 6, year: 0, term: "Øving 1", oppg: 18, practice: true, ovNo: "1",
    title: "Gjennomsnittlig kjøretid og asymptotisk notasjon", source: SRC_OV1,
    text: ["En algoritme har gjennomsnittlig kjøretid A(n).", "Hvilket utsagn stemmer om kjøretiden mer generelt?"],
    options: [
      { t: "$\\Omega(A(n))$", ok: false },
      { t: "Det er ikke mulig å beskrive sammenhengen med asymptotisk notasjon", ok: false },
      { t: "$\\Theta(A(n))$", ok: false },
      { t: "$o(A(n))$", ok: false },
      { t: "$O(A(n))$", ok: false },
      { t: "$\\omega(A(n))$", ok: false },
      { t: "Sammenhengen kan beskrives med asymptotisk notasjon, men ingen av uttrykkene i denne oppgaven stemmer", ok: true }
    ],
    steps: [
      "Gjennomsnittet er ikke en grense for alle input.",
      "Verste tilfelle er minst like stort som gjennomsnittet. Beste tilfelle er høyst like stort.",
      "Derfor kan kjøretiden ikke bindes direkte av $O(A(n))$ eller $\\Omega(A(n))$.",
      "Riktig beskrivelse er $O(\\Omega(A(n)))$ og $\\Omega(O(A(n)))$, og det står ikke blant alternativene."
    ],
    thinking: ["Gjennomsnitt er ett tilfelle blant mange. Det sier ikke noe sikkert om alle input."],
    traps: [
      { t: "$\\Theta(A(n))$", why: "Θ krever at kjøretiden er bundet begge veier for alle input. Gjennomsnittet gir ikke det." }
    ],
    answer: "Riktig er det siste alternativet: sammenhengen kan beskrives med asymptotisk notasjon, men ingen av uttrykkene i oppgaven stemmer."
  }
];

