// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_16D, SRC_22D, SRC_23D, SRC_24A, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";

const SRC_20A = { oppg: "2020.aug.tdt4120.oppg.no.pdf", losn: "2020.aug.tdt4120.losn.no.pdf" };

// Eksamenskort og øvingskort for forelesning 4 (lineær tid og seleksjon).
// Oppgavetekst og fasit er hentet fra eksamensfilene og øving 4 (INGInious + løsningsforslag lf-04).
// multi: true betyr at flere svar kan være riktige (avkrysningsbokser).
export const SRC_O4 = { oppg: "Øving 4, INGInious (arkiv)", oppgUrl: "https://drive.google.com/file/d/1E7jTmI9w_ILcUbq7OQkC9FAxh-5qEJbU/view", losn: "lf-04 (løsningsforslag til øving 4)" };

export const EXAM_CARDS_PART_3 = [
  {
    id: "e26a-7", lecture: 4, theme: 5, year: 2026, term: "3. august 2026", oppg: 7,
    title: "Radix-Sort: tabellen etter andre runde", source: SRC_26A,
    text: ["Du skal utføre Radix-Sort på tabellen A = ⟨011, 110, 001, 100⟩.", "Hva er A etter andre runde med sortering?", "Her består altså hvert tall av tre siffer. For eksempel har 011 sifrene 0, 1 og 1."],
    ownOptions: true,
    options: [{ t: "⟨011, 110, 001, 100⟩", ok: false }, { t: "⟨110, 100, 011, 001⟩", ok: false }, { t: "⟨100, 001, 110, 011⟩", ok: true }, { t: "⟨001, 100, 011, 110⟩", ok: false }],
    vis: { type: "table", head: ["Runde", "Siffer", "Resultat"], rows: [["0", "–", "⟨011, 110, 001, 100⟩"], ["1 (siste siffer)", "1, 0, 1, 0", "⟨110, 100, 011, 001⟩"], ["2 (midterste)", "1, 0, 1, 0", "⟨100, 001, 110, 011⟩"]], hl: 2 },
    steps: [
      "Radix-Sort sorterer etter siffer, fra [[blue:siste]] til første. Hver runde må bruke en [[purple:stabil]] sortering.",
      "Runde 1 sorterer på siste siffer: 011 → 1, 110 → 0, 001 → 1, 100 → 0. Stabilt gir ⟨110, 100, 011, 001⟩.",
      "Runde 2 sorterer på midterste siffer: 110 → 1, 100 → 0, 011 → 1, 001 → 0. Nullene først, og de står i samme innbyrdes rekkefølge: ⟨100, 001⟩. Så enerne: ⟨110, 011⟩.",
      "Etter andre runde er A = [[green:⟨100, 001, 110, 011⟩]]."
    ],
    thinking: ["Hver runde sorterer bare på ett siffer. Stabilitet gjør at sorteringen av forrige siffer bevares."],
    traps: [{ t: "⟨110, 100, 011, 001⟩", why: "Det er resultatet etter runde 1, ikke runde 2." }],
    answer: "[[green:⟨100, 001, 110, 011⟩]]. Runde 1 gir ⟨110, 100, 011, 001⟩, og runde 2 på midterste siffer gir ⟨100, 001, 110, 011⟩."
  },
  {
    id: "e25d-3", lecture: 4, theme: 4, year: 2025, term: "15. desember 2025", oppg: 3,
    title: "Hvorfor er Counting-Sort raskere enn Merge-Sort?", source: SRC_25D,
    text: ["Hva er det som gjør at Counting-Sort har lavere asymptotisk kjøretid enn f.eks. Merge-Sort? Forklar kort."],
    ownOptions: true,
    options: [{ t: "Den bruker en stabil sortering.", ok: false }, { t: "Den sorterer heltall i et fast område 0…k, uten å sammenligne elementer.", ok: true }, { t: "Den bruker mindre minne.", ok: false }, { t: "Den bruker ikke rekursjon.", ok: false }],
    steps: [
      "Merge-Sort bruker sammenligninger, og må derfor bruke $\\Omega(n \\lg n)$ i verste tilfelle.",
      "Counting-Sort gjør ikke sammenligninger. Den teller forekomster av hver verdi i et område 0…k.",
      "Når k er en konstant, er kjøretiden $\\Theta(n)$. Det er derfor den er raskere: den utnytter at verdiene er heltall i et lite, fast område."
    ],
    thinking: ["Spør hvilke forutsetninger om input algoritmen bruker. Counting-Sort utnytter at verdiene er heltall i et kjent område."],
    traps: [{ t: "Den bruker en stabil sortering.", why: "Stabilitet er en egenskap, ikke grunnen til at kjøretiden er lavere." }],
    answer: "Vi sorterer heltall i området 0…k, for en konstant k. Da trenger vi ingen sammenligninger, og kjøretiden er $\\Theta(n + k)$ = $\\Theta(n)$."
  },
  {
    id: "e24d-2", lecture: 4, theme: 6, year: 2024, term: "9. desember 2024", oppg: 2,
    title: "Antagelser om input til Bucket-Sort", source: SRC_24D,
    text: ["Hvilke antagelser gjør vi normalt om input til Bucket-Sort?"],
    ownOptions: true,
    options: [{ t: "Tallene er heltall mellom 0 og k.", ok: false }, { t: "Tallene er uavhengige og uniformt fordelt i intervallet [0, 1).", ok: true }, { t: "Tallene er sortert på forhånd.", ok: false }, { t: "Alle tallene er ulike.", ok: false }],
    steps: [
      "Bucket-Sort deler intervallet [0, 1) i n like store bøtter. Hver bøtte har forventet bare $\\mathcal{O}(1)$ elementer.",
      "Det forutsetter at tallene er tilfeldige, uavhengige og uniformt fordelt over [0, 1). Da fordeler de seg jevnt på bøttene.",
      "Uten denne antagelsen kan én bøtte få nesten alle elementene, og da blir kjøretiden $\\mathcal{O}(n^2)$ i verste tilfelle."
    ],
    thinking: ["Spør hva som må være sant om fordelingen, for at de n bøttene skal få omtrent like mange elementer hver."],
    traps: [{ t: "Tallene er heltall mellom 0 og k.", why: "Det er forutsetningen for Counting-Sort, ikke for Bucket-Sort." }],
    answer: "At elementene er tilfeldige og uavhengige tall i [0, 1), og uniformt fordelt. Da blir forventet kjøretid $\\mathcal{O}(n)$."
  },
  {
    id: "e24d-10", lecture: 4, theme: 1, year: 2024, term: "9. desember 2024", oppg: 10,
    title: "Nedre grense for en sammenligningsbasert sortering", source: SRC_24D,
    text: ["De følgende to trinnene utgjør tilsammen en sammenligningsbasert sorteringsalgoritme (comparison sort), som sorterer en tabell A med n elementer:", "1 Init(A, n)", "2 Main(A, n)", "Kjøretiden til Main er O(n). Hva er kjøretiden til Init i verste tilfelle?"],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n)$", ok: false }, { t: "$\\Omega(n \\lg n)$", ok: true }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(n)$", ok: false }],
    steps: [
      "Hele sorteringen, Init + Main, er en sammenligningsbasert sortering. Den må ha verste tilfelle $\\Omega(n \\lg n)$.",
      "Main er $\\mathcal{O}(n)$, og legger ikke til noe som kan redde grensen. Derfor må Init være $\\Omega(n \\lg n)$ i verste tilfelle.",
      "Svaret er [[green:$\\Omega(n \\lg n)$]]."
    ],
    thinking: ["Summen av to trinn kan ikke være raskere enn grensen for hele sorteringen. Hvilket trinn må ta nesten all tiden?"],
    traps: [{ t: "$\\mathcal{O}(n)$", why: "Det er bare Main sin kjøretid. Den summen må være Ω(n lg n), og Main er lineær." }],
    answer: "[[green:$\\Omega(n \\lg n)$]]. Sorteringsgrensen gjelder for hele algoritmen, og Main er $\\mathcal{O}(n)$, så Init må stå for $\\Omega(n \\lg n)$."
  },
  {
    id: "o4-3", lecture: 4, theme: 5, practice: true, ovNo: "4", oppg: 3, year: 2026, term: "øving 4", support: false,
    title: "Stabil sortering på x-verdien", source: SRC_O4,
    text: ["La A = ⟨(8,3),(3,4),(3,2),(5,1),(1,5),(3,3)⟩ være en tabell av koordinater (x,y). Gitt en stabil sorteringsalgoritme som sorterer tabeller basert på x-verdiene, hvordan vil A se ut etter sorteringen?"],
    options: [{ t: "⟨(1,5),(3,2),(3,3),(3,4),(5,1),(8,3)⟩", ok: false }, { t: "⟨(1,5),(3,4),(3,3),(3,2),(5,1),(8,3)⟩", ok: false }, { t: "⟨(5,1),(3,2),(8,3),(3,3),(3,4),(1,5)⟩", ok: false }, { t: "⟨(1,5),(3,4),(3,2),(3,3),(5,1),(8,3)⟩", ok: true }, { t: "⟨(5,1),(3,2),(3,3),(8,3),(3,4),(1,5)⟩", ok: false }],
    steps: [
      "Sorter bare på x. Elementene med x = 3 er (3,4), (3,2) og (3,3), i den rekkefølgen de står i A.",
      "En stabil algoritme beholder den innbyrdes rekkefølgen av like x-verdier. Derfor må (3,4) komme før (3,2), og (3,2) før (3,3).",
      "Resultatet er [[green:⟨(1,5),(3,4),(3,2),(3,3),(5,1),(8,3)⟩]]."
    ],
    thinking: ["Ser du bare på x-verdien? Hvilken rekkefølge hadde (3,4), (3,2) og (3,3) i den opprinnelige tabellen?"],
    traps: [{ t: "⟨(1,5),(3,2),(3,3),(3,4),(5,1),(8,3)⟩", why: "Her er tallene med x = 3 sortert på y. Det gjør en stabil algoritme ikke." }],
    answer: "[[green:⟨(1,5),(3,4),(3,2),(3,3),(5,1),(8,3)⟩]]. Stabilitet betyr at (3,4), (3,2), (3,3) beholder sin rekkefølge."
  },
  {
    id: "o4-4", lecture: 4, theme: 5, practice: true, multi: true, ovNo: "4", oppg: 4, year: 2026, term: "øving 4", support: false,
    title: "Hvilke sorteringer er stabile?", source: SRC_O4,
    text: ["Hvilke av følgende algoritmer er stabile sorteringsalgoritmer (som beskrevet i dette emnet)?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er stabile, og trykk Sjekk svar.",
    options: [{ t: "INSERTION-SORT", ok: true }, 
      { t: "RADIX-SORT med INSERTION-SORT som subrutine", ok: true },
      { t: "QUICKSORT", ok: false },
      { t: "MERGE-SORT", ok: true },
      { t: "COUNTING-SORT", ok: true },
      { t: "RADIX-SORT med QUICKSORT som subrutine", ok: false },
      { t: "BUCKET-SORT med INSERTION-SORT som subrutine", ok: true },
      { t: "BUCKET-SORT med QUICKSORT som subrutine", ok: false }
    ],
    steps: [
      "Quicksort bytter elementer på tvers av partisjonen, så like elementer kan bytte innbyrdes rekkefølge. Eksempel: i A = ⟨2, 2, 1⟩ kan den andre toeren havne foran den første. Den er ikke stabil.",
      "Merge-Sort er stabil. Counting-Sort er stabil når den itererer over A baklengs og plasserer elementene i B.",
      "Radix-Sort og Bucket-Sort er stabile bare hvis subrutinen er stabil. Insertion-Sort er stabil, mens Quicksort ikke er det."
    ],
    thinking: ["Spør om algoritmen bytter like elementer forbi hverandre. Radix-Sort og Bucket-Sort arver stabilitet fra subrutinen."],
    traps: [{ t: "RADIX-SORT med QUICKSORT som subrutine", why: "Radix-Sort trenger en stabil subrutine. Quicksort er ikke stabil, så resultatet er heller ikke stabilt." }],
    answer: "[[green:INSERTION-SORT]], [[green:MERGE-SORT]], [[green:COUNTING-SORT]], [[green:RADIX-SORT med INSERTION-SORT]] og [[green:BUCKET-SORT med INSERTION-SORT]] er stabile. QUICKSORT er ikke stabil, og det gjør heller ikke Radix- eller Bucket-Sort med QUICKSORT som subrutine."
  },
  {
    id: "o4-6", lecture: 4, theme: 1, practice: true, multi: true, ovNo: "4", oppg: 6, year: 2026, term: "øving 4", support: false,
    title: "Sammenligningsbaserte sorteringer", source: SRC_O4,
    text: ["La S være en sammenligningsbasert sorteringsalgoritme. Hvilke av følgende utsagn er korrekte?"],
    note: "Flere utsagn kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "S kan være BUCKET-SORT", ok: false },
      { t: "Kjøretiden til S i verste tilfelle kan være $\\Theta(n)$", ok: false },
      { t: "Kjøretiden til S i verste tilfelle kan være $\\Theta(n^3)$", ok: true },
      { t: "S kan være QUICKSORT", ok: true },
      { t: "Kjøretiden til S i beste tilfelle kan være $\\Theta(n)$", ok: true },
      { t: "S er en stabil sorteringsalgoritme", ok: false }
    ],
    steps: [
      "Bucket-Sort er ikke sammenligningsbasert. Den bruker verdiene direkte til å plassere elementene.",
      "Verste tilfelle for en sammenligningsbasert sortering er $\\Omega(n \\lg n)$, så $\\Theta(n)$ er umulig der. Men $\\Theta(n^3)$ er mulig, siden den kan være dårligere.",
      "Quicksort er sammenligningsbasert, så den kan være S. Insertion-Sort er også sammenligningsbasert og har $\\Theta(n)$ i beste tilfelle, så S kan ha $\\Theta(n)$ i beste tilfelle.",
      "Stabilitet gjelder ikke generelt: ikke alle sammenligningsbaserte sorteringer er stabile, og Quicksort er det ikke."
    ],
    thinking: ["Skill mellom beste og verste tilfelle. Sorteringsgrensen gjelder bare verste tilfelle."],
    traps: [{ t: "Kjøretiden til S i verste tilfelle kan være $\\Theta(n)$", why: "Sorteringsgrensen Ω(n lg n) gjelder for alle sammenligningsbaserte sorteringer i verste tilfelle." }],
    answer: "[[green:$\\Theta(n^3)$ i verste tilfelle]], [[green:S kan være QUICKSORT]] og [[green:$\\Theta(n)$ i beste tilfelle]] er riktige."
  },
  {
    id: "o4-8", lecture: 4, theme: 4, practice: true, ovNo: "4", oppg: 8, year: 2026, term: "øving 4", support: false,
    title: "Counting-Sort når k ≫ n", source: SRC_O4,
    text: ["Gitt en tabell med n heltall i intervallet [0, k], hvor k ≫ n (k er mye større enn n), hvilket uttrykk ville du brukt for å beskrive kjøretiden til COUNTING-SORT på denne tabellen?"],
    options: [{ t: "$\\Theta(k)$", ok: true }, { t: "$\\Theta(n + k)$", ok: false }, { t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(nk)$", ok: false }],
    note: "Θ(n + k) er den generelle formen. Når k ≫ n er Θ(k) det mest presise svaret, fordi leddet n da ikke betyr noe.",
    steps: [
      "Kjøretiden til Counting-Sort er $\\Theta(n + k)$. Vi skal beskrive den når k ≫ n.",
      "Da domineres n av k, så n + k og k vokser likt. Vi kan droppe det minste leddet.",
      "Svaret er [[green:$\\Theta(k)$]]."
    ],
    thinking: ["Hvilket ledd dominerer når k er mye større enn n?"],
    traps: [{ t: "$\\Theta(n)$", why: "Counting-Sort må gå gjennom tellearrayen på k + 1 plasser, så k må være med." }],
    answer: "[[green:$\\Theta(k)$]]. Når k ≫ n, er kjøretiden $\\Theta(n + k)$ = $\\Theta(k)$."
  },
  {
    id: "o4-10", lecture: 4, theme: 4, practice: true, ovNo: "4", oppg: 10, year: 2026, term: "øving 4", support: false,
    title: "Hvorfor går Counting-Sort baklengs?", source: SRC_O4,
    text: ["Når COUNTING-SORT legger elementer inn i B (linjene 10, 11 og 12), itereres det over A fra slutt til start. Hva er grunnen til dette?"],
    options: [
      { t: "Det er raskere å iterere fra slutt til start enn fra start til slutt.", ok: false },
      { t: "Hvis man itererer over A i motsatt retning, vil man ikke alltid få med alle elementene i B.", ok: false },
      { t: "Hvis man itererer over A i motsatt retning, vil ikke algoritmen produsere en sortert tabell.", ok: false },
      { t: "Dette er nødvendig for at algoritmen skal være en stabil sorteringsalgoritme.", ok: true }
    ],
    steps: [
      "Counting-Sort plasserer elementer ved å telle ned fra den siste plassen for hver verdi.",
      "Går vi baklengs gjennom A, havner den siste av to like verdier sist i B. Det er stabilitet.",
      "Går vi forlengs, havner de like elementene i omvendt rekkefølge. Algoritmen er fortsatt sortert, men ikke stabil."
    ],
    thinking: ["Hva skjer med rekkefølgen av like verdier i B, hvis vi går forlengs?"],
    traps: [{ t: "Det er raskere å iterere fra slutt til start", why: "Kjøretiden er den samme i begge retninger." }],
    answer: "[[green:Dette er nødvendig for at algoritmen skal være stabil.]] Baklengs iterasjon bevarer rekkefølgen av like verdier."
  },
  {
    id: "o4-13", lecture: 4, theme: 6, practice: true, ovNo: "4", oppg: 13, year: 2026, term: "øving 4", support: false,
    title: "100 000 terningkast", source: SRC_O4,
    text: ["Du ønsker å sortere en tabell bestående av 100 000 verdier, hvor hver verdi er resultatet av å kaste en standard sekssidet terning. Hvilken av følgende sorteringsalgoritmer er mest effektiv i denne situasjonen?"],
    options: [{ t: "COUNTING-SORT", ok: true }, { t: "RADIX-SORT med COUNTING-SORT", ok: false }, { t: "BUCKET-SORT", ok: false }, { t: "INSERTION-SORT", ok: false }, { t: "MERGE-SORT", ok: false }],
    steps: [
      "Verdiene er heltall i intervallet 1–6. Vi har mange elementer, men bare seks mulige verdier.",
      "Counting-Sort teller hver verdi med én jobb per element, og tellearrayen er bare seks plasser. Det er svært effektivt.",
      "Radix-Sort og Bucket-Sort gir ekstra arbeid, siden Bucket-Sort må lage mange bøtter for å være effektiv."
    ],
    thinking: ["Hvor mange mulige verdier finnes? Hvor stort er k?"],
    traps: [{ t: "BUCKET-SORT", why: "Bucket-Sort trenger mange bøtter for å fungere godt. Med bare seks verdier blir det mye unødvendig arbeid." }],
    answer: "[[green:COUNTING-SORT]]. Det er bare seks mulige verdier, så tellearrayen er liten, og sorteringen er $\\Theta(n + 6)$ = $\\Theta(n)$."
  },
  {
    id: "o4-18", lecture: 4, theme: 2, practice: true, ovNo: "4", oppg: 18, year: 2026, term: "øving 4", support: false, ownOptions: true,
    title: "SELECT og RANDOMIZED-SELECT", source: SRC_O4, note: "Oppgaven er laget ut fra øving 4, oppgave 18. Ett alternativ er riktig.",
    text: ["SELECT og RANDOMIZED-SELECT har samme forventede kjøretid, men SELECT har en bedre kjøretid i verste tilfelle enn RANDOMIZED-SELECT. Hva skyldes dette?"],
    options: [
      { t: "RANDOMIZED-SELECT velger et tilfeldig element som pivot, mens SELECT velger et element nær medianen.", ok: true },
      { t: "SELECT velger alltid det første elementet som pivot.", ok: false },
      { t: "RANDOMIZED-SELECT bruker ikke partisjonering.", ok: false },
      { t: "SELECT er alltid raskere enn RANDOMIZED-SELECT.", ok: false }
    ],
    steps: [
      "Begge partisjonerer rundt en pivot. Forskjellen ligger i hvordan pivoten velges.",
      "RANDOMIZED-SELECT kan i verste tilfelle velge et ekstremt element, og da får vi $\\Theta(n^2)$.",
      "SELECT bruker median-av-medianer, som garanterer en pivot nær medianen og dermed lineær verste tilfelle."
    ],
    thinking: ["Hva er forskjellen i hvordan pivoten velges?"],
    traps: [{ t: "SELECT velger alltid det første elementet", why: "SELECT velger ikke det første elementet. Den bruker median av medianer." }],
    answer: "[[green:RANDOMIZED-SELECT velger tilfeldig pivot, mens SELECT velger en pivot nær medianen.]]"
  },
  {
    id: "e22d-15", lecture: 4, theme: 2, year: 2022, term: "15. desember 2022", oppg: 15,
    title: "Lurviks Randomized-Select: hva må fikses?", source: SRC_22D,
    text: ["Din venn Lurvik har skrevet Randomized-Select etter hukommelsen. Pseudokoden er: 1 if r ⩽ p; 2 return A[p]; 3 q = Randomized-Partition(A, p, r); 4 k = q − p + 1; 5 if i == k; 6 return A[q]; 7 elseif i < k; 8 Randomized-Select(A, p, q − 1, i); 9 Randomized-Select(A, q + 1, r, i − k).", "Resultatet er ikke helt riktig. Hva må fikses for at algoritmen skal bli korrekt?"],
    ownOptions: true,
    options: [
      { t: "Linje 8 og 9 må ha return og else, slik at resultatet fra det rekursive kallet returneres.", ok: true },
      { t: "Randomized-Partition må byttes med Partition.", ok: false },
      { t: "Linje 4 må være k = q − p.", ok: false },
      { t: "Algoritmen er allerede korrekt.", ok: false }
    ],
    steps: [
      "Uten return forkastes svaret fra det rekursive kallet, og funksjonen returnerer ingenting. Linje 8 og 9 må derfor ha return.",
      "Linje 9 skal være else. Da er det bare én gren som kjøres.",
      "Linje 1 kan gjerne være p == r. Det endrer ikke oppførselen, siden r < p aldri skjer."
    ],
    thinking: ["Hva skal funksjonen returnere, og hvilken linje gir svaret videre?"],
    traps: [{ t: "Partition i stedet for Randomized-Partition", why: "Det er ikke feilen. Vanlig Partition ville fjerne den tilfeldige pivoten." }],
    answer: "[[green:return foran de rekursive kallene på linje 8 og 9, og else på linje 9.]] Linje 1 kan være p == r, men det er ikke nødvendig."
  },
  {
    id: "e23d-8", lecture: 4, theme: 2, year: 2023, term: "12. desember 2023", oppg: 8,
    title: "Randomized-Select som finner de k minste", source: SRC_23D,
    text: ["Algoritme 1, Untitled(A, p, r, k): 1 if p < r; 2 q = Randomized-Partition(A, p, r); 3 Untitled(A, p, q − 1, k); 4 if q < k; 5 Untitled(A, q + 1, r, k). Algoritmen startes med Untitled(A, 1, n, k).", "Hva er den forventede kjøretiden, som funksjon av n og k? Oppgi svaret i Θ-notasjon. Anta at q alltid havner midt mellom p og r."],
    ownOptions: true,
    options: [
      { t: "$\\Theta(n + k\\lg k)$", ok: true },
      { t: "$\\Theta(n)$", ok: false },
      { t: "$\\Theta(k\\lg k)$", ok: false },
      { t: "$\\Theta(n\\lg k)$", ok: false }
    ],
    steps: [
      "Algoritmen sorterer de k minste elementene, så de havner i A[1 : k]. Den behandler venstre del og fortsetter til høyre når q < k.",
      "Fase 1 (q ≥ k): den oppfører seg som Randomized-Select. Med oppgavens antakelse om midtpivot halveres området i hver runde. Summen av partisjoneringskostnadene er Θ(n).",
      "Fase 2 (q < k): da er de k minste i A[1 : r], og r er mindre enn 2k. Det sorteres med Randomized-Quicksort, som koster Θ(k lg k).",
      "Til sammen: $\\Theta(n) + \\Theta(k\\lg k) = \\Theta(n + k\\lg k)$."
    ],
    thinking: ["Del algoritmen i to faser, og regn ut kostnaden for hver."],
    traps: [{ t: "$\\Theta(n)$", why: "Fase 2 sorterer de k minste, og det koster mer enn Θ(n) når k er stor." }],
    answer: "[[green:$\\Theta(n + k\\lg k)$]]. Fase 1 koster Θ(n), og fase 2 sorterer de k minste med Randomized-Quicksort, Θ(k lg k)."
  },
  {
    id: "e16d-8", lecture: 4, theme: 6, year: 2016, term: "17. desember 2016", oppg: 8,
    title: "Forventet kjøretid for hvert kall til Insertion-Sort i Bucket-Sort", source: SRC_16D,
    text: ["Om man bruker Bucket-Sort på n uavhengige, uniformt fordelte tall i [0, 1), får man kjøretid O(n). Underveis kalles Insertion-Sort flere ganger. Hva er den forventede kjøretiden til hvert enkelt av disse kallene, uttrykt som funksjon av n (input-størrelsen til Bucket-Sort)?"],
    ownOptions: true,
    options: [
      { t: "$\\mathcal{O}(1)$", ok: true },
      { t: "$\\mathcal{O}(n)$", ok: false },
      { t: "$\\mathcal{O}(n^2)$", ok: false },
      { t: "$\\mathcal{O}(\\lg n)$", ok: false }
    ],
    steps: [
      "Hver av de n bøttene får i forventning ett tall, fordi n tall fordeles på n bøtter: $E[n_i] = 1$.",
      "Insertion-Sort på en bøtte med $k$ tall koster $\\mathcal{O}(k^2)$. Forventet kostnad er $E[n_i^2] = 2 - \\frac{1}{n}$, altså $\\mathcal{O}(1)$.",
      "Hvert kall er altså konstant i forventning. De n kallene gir til sammen $\\mathcal{O}(n)$, som er kjøretiden for hele Bucket-Sort."
    ],
    thinking: ["Hvor mange tall ender det i én bøtte i forventning, når n tall fordeles på n bøtter?"],
    traps: [{ t: "$\\mathcal{O}(n)$", why: "Det er hele Bucket-Sort, ikke ett kall. Hvert kall sorterer en liten bøtte." }],
    answer: "[[green:$\\mathcal{O}(1)$ i forventning.]] De n kallene gir til sammen $\\mathcal{O}(n)$."
  },
  {
    id: "e20a-1", lecture: 4, theme: 3, year: 2020, term: "august 2020", oppg: 1,
    title: "De k største tallene: hvilken metode gir O(n)?", source: SRC_20A,
    text: ["Du har en tabell med n heltall og skal finne de k største tallene. Hvilken av disse løsningene gir O(n) kjøretid?"],
    ownOptions: true,
    options: [
      { t: "Sorter tabellen med Merge-Sort, og velg de k siste elementene. Kjøretid $\\mathcal{O}(n\\lg n)$.", ok: false },
      { t: "Bruk Select med parameter $n - k + 1$, og velg de k siste elementene. Kjøretid $\\mathcal{O}(n)$.", ok: true },
      { t: "Hold k kandidater, og bytt ut den minste for hver verdi $x$. Kjøretid $\\mathcal{O}(kn)$.", ok: false },
      { t: "Bruk en min-haug med k elementer. Kjøretid $\\mathcal{O}(n\\lg k)$.", ok: false }
    ],
    steps: [
      "Select finner det $(n - k + 1)$-te minste i $\\mathcal{O}(n)$.",
      "Løsningsforslaget tar de $k$ siste. Med ulike verdier består de av rang $n-k+1$ og de $k-1$ større verdiene.",
      "Det gir $\\mathcal{O}(n)$ totalt. Sortering koster $\\mathcal{O}(n\\lg n)$, og min-haugen koster $\\mathcal{O}(n\\lg k)$."
    ],
    thinking: ["Hvilken løsning bruker bare én lineær utvelgelse, i stedet for å sortere?"],
    traps: [{ t: "Min-haug", why: "Den er raskere enn sortering når k er liten, men den er ikke lineær." }],
    answer: "[[green:Select med $n - k + 1$, og de k siste elementene.]] Det gir $\\mathcal{O}(n)$."
  },
  {
    id: "e24a-3", lecture: 4, theme: 4, year: 2024, term: "5. august 2024", oppg: 3,
    title: "Hva skjer om Counting-Sort går forover i stedet for baklengs?", source: SRC_24A,
    text: ["En av løkkene i Counting-Sort går fra n ned til 1 (for j = n downto 1). Hva er konsekvensen av å skifte retning på løkka til for j = 1 to n? Ingen forklaring kreves."],
    ownOptions: true,
    options: [
      { t: "Sorteringen blir ustabil.", ok: true },
      { t: "Kjøretiden øker til $\\mathcal{O}(n^2)$.", ok: false },
      { t: "Algoritmen blir feil, og tallene blir ikke sortert.", ok: false },
      { t: "Ingenting endres.", ok: false }
    ],
    steps: [
      "Når løkka går forover, havner den første av to like verdier sist i B, i stedet for den siste.",
      "Tallene blir fortsatt sortert, men like verdier bytter rekkefølge. Det er ustabilt.",
      "Kjøretiden er den samme, $\\Theta(n + k)$, fordi løkka fortsatt går én gang over A."
    ],
    thinking: ["Hva må være sant om rekkefølgen av like verdier, og hva styrer hvilken av dem som havner sist i B?"],
    traps: [{ t: "Algoritmen blir feil", why: "Tallene blir sortert. Det som går tapt, er rekkefølgen mellom like verdier." }],
    answer: "[[green:Sorteringen blir ustabil.]] Kjøretiden og sorteringen av verdiene er uendret."
  }
];
