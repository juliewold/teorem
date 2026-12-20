// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_22D, SRC_23A, SRC_23D, SRC_24D, SRC_25A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { SRC_O4 } from "./lec4-kort";

// Eksamenskort og øvingskort for forelesning 5 (rotfestede trær, hauger og binære søketrær).
// Oppgavetekst og fasit er hentet fra eksamenssettene 2022 des., 2023 aug. og des., 2024–2026 og øving 5 (lf-05).
// Der svaralternativene er utarbeidet av Teorem, står det i kortet (ownOptions).
export const SRC_O5 = { oppg: "Øving 5, INGInious (arkiv)", oppgUrl: "https://drive.google.com/file/d/1f7OhuQZKL9HHdOEsPfu1Z3lRes-D-a84/view", losn: "lf-05 (løsningsforslag til øving 5)" };
export const SRC_22D_O = SRC_22D;
export const SRC_23A_O = SRC_23A;
export const SRC_23D_O = SRC_23D;

export const EXAM_CARDS_PART_4 = [
  {
    id: "e25a-4", lecture: 5, theme: 2, year: 2025, term: "5. august 2025", oppg: 4,
    title: "Kjøretid for søk i et tilfeldig bygget søketre", source: SRC_25A,
    text: ["Om du bygger et binært søketre av n elementer, hva blir kjøretiden til søk i treet etterpå, i beste og verste tilfelle, og i gjennomsnitt? Forklar.", "Du kan anta at elementene er tallene 1 … n i en (uniformt) tilfeldig rekkefølge."],
    note: "Flere svar kan være riktige. Alternativene er laget for denne siden, etter løsningsforslaget.",
    ownOptions: true, multi: true,
    options: [
      { t: "Beste tilfelle er $\\Theta(1)$, fordi søket kan stoppe ved roten.", ok: true },
      { t: "Verste tilfelle er $\\Theta(n)$, når treet er en kjede.", ok: true },
      { t: "Gjennomsnitt er $\\Theta(\\lg n)$, fordi forventet høyde er $\\Theta(\\lg n)$.", ok: true },
      { t: "Gjennomsnitt er $\\Theta(n)$, fordi halvparten av nodene ligger dypt.", ok: false }
    ],
    steps: [
      "Beste tilfelle: søket kan slutte med det vi leter etter i roten, og det tar $\\Theta(1)$.",
      "Verste tilfelle: treet kan bli en kjede, og søket kan gå gjennom alle $n$ nodene: $\\Theta(n)$.",
      "Med tilfeldig rekkefølge er forventet høyde $\\Theta(\\lg n)$. De fleste nodene ligger på den dybden, så gjennomsnittet er [[green:$\\Theta(\\lg n)$]]."
    ],
    thinking: ["Hva avgjør hvor lang søkeveien blir: rekkefølgen av innsettingen, eller antall noder?"],
    traps: [{ t: "Gjennomsnitt er Θ(n)", why: "Den verste rekkefølgen er en kjede. Tilfeldig rekkefølge gir et tre med høyde Θ(lg n) i forventning." }],
    answer: "[[green:Beste tilfelle Θ(1), verste tilfelle Θ(n) og gjennomsnitt Θ(lg n)]]. Forventet høyde for et tilfeldig binært søketre er Θ(lg n)."
  },
  {
    id: "e22d-8", lecture: 5, theme: 2, year: 2022, term: "19. desember 2022", oppg: 8,
    title: "Tree-Insert og Inorder-Tree-Walk", source: SRC_22D_O,
    text: ["Start med et tomt binært søketre, og sett så inn følgende verdier, i rekkefølge, med Tree-Insert: ⟨7, 1, 0, 5, 4, 8, 3, 2, 9, 6⟩", "Utfør deretter Inorder-Tree-Walk på rotnoden i det resulterende treet. Hva skriver algoritmen ut? Du skal her kun svare med output fra algoritmen."],
    ownOptions: true,
    options: [{ t: "0 1 2 3 4 5 6 7 8 9", ok: true }, { t: "7 1 0 5 4 8 3 2 9 6", ok: false }, { t: "9 8 7 6 5 4 3 2 1 0", ok: false }, { t: "7 1 0 2 3 5 4 6 8 9", ok: false }],
    steps: [
      "Sett inn 7 som rot. Så 1 til venstre for 7, og 0 til venstre for 1. Videre 5 til høyre for 1, og 4 til venstre for 5.",
      "Fortsett: 8 til høyre for 7, 3 til venstre for 4, 2 til venstre for 3, 9 til høyre for 8 og 6 til høyre for 5.",
      "Inorder-Tree-Walk besøker venstre deltre, noden og så høyre deltre. Det gir nøklene i sortert rekkefølge.",
      "Utskriften er [[green:0 1 2 3 4 5 6 7 8 9]]."
    ],
    thinking: ["Hva er egenskapen til et binært søketre som inorder-gjennomgang utnytter? Trenger du å tegne hele treet?"],
    traps: [{ t: "7 1 0 5 4 8 3 2 9 6", why: "Det er innsettingsrekkefølgen (preorder-lignende), ikke inorder. Inorder-gjennomgang gir sortert rekkefølge." }],
    answer: "[[green:0 1 2 3 4 5 6 7 8 9]]. Inorder-gjennomgang av et binært søketre gir alltid nøklene i sortert rekkefølge."
  },
  {
    id: "e22d-11", lecture: 5, theme: 4, year: 2022, term: "19. desember 2022", oppg: 11,
    title: "Antall elementer i en binærhaug med høyde h", source: SRC_22D_O,
    text: ["Hva er det minste og største antallet elementer i en binærhaug med høyde h?"],
    note: "Alternativene er laget for denne siden. Løsningsforslaget godtar også $2^{h-1}$ og $2^{h} - 1$ hvis høyde telles som antall nivåer.",
    ownOptions: true,
    options: [{ t: "$2^{h}$ og $2^{h+1} - 1$", ok: true }, { t: "h og $2^{h}$", ok: false }, { t: "$2^{h} - 1$ og $2^{h+1}$", ok: false }, { t: "1 og h", ok: false }],
    steps: [
      "En heap med høyde h har nivåene 0 til h. Det største er full: 1 + 2 + 4 + … + $2^{h}$ = $2^{h+1}$ − 1.",
      "Det minste er ett element mer enn en full heap av høyde h − 1: $2^{h}$.",
      "Svaret er [[green:$2^{h}$ og $2^{h+1}$ − 1]]."
    ],
    thinking: ["Hva er det minste treet med høyde h, og hva er det største?"],
    traps: [{ t: "h og $2^{h}$", why: "Høyden er ikke antall elementer. Høyden gir en eksponentiell øvre grense på antall noder." }],
    answer: "[[green:$2^{h}$ og $2^{h+1}$ − 1]]. Den minste heapen har én løvnode på nivå h, og den største er full."
  },
  {
    id: "e23a-13", lecture: 5, theme: 5, year: 2023, term: "10. august 2023", oppg: 13,
    title: "Heapsort: første iterasjon", source: SRC_23A_O,
    text: ["Tabellen A = ⟨9, 8, 5, 7, 1, 3, 2, 4, 6⟩ representerer en haug. Hvordan ser tabellen ut etter første iterasjon av Heapsort?", "Du skal altså utføre den første av n − 1 iterasjoner. Svar ved å liste opp elementene i tabellen. Oppgi hele tabellen, inkludert deler som ikke lenger er en del av haugen."],
    ownOptions: true,
    options: [{ t: "⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩", ok: true }, { t: "⟨6, 8, 5, 7, 1, 3, 2, 4, 9⟩", ok: false }, { t: "⟨8, 6, 5, 7, 1, 3, 2, 4, 9⟩", ok: false }, { t: "⟨9, 8, 5, 7, 1, 3, 2, 4, 6⟩", ok: false }],
    steps: [
      "Den første iterasjonen bytter A[1] = 9 med A[9] = 6. Tabellen blir ⟨6, 8, 5, 7, 1, 3, 2, 4, 9⟩, og heapen er nå 8 elementer.",
      "MAX-HEAPIFY(A, 1): 6 er mindre enn barna 8 og 5. Største er 8, så 6 og 8 bytter: ⟨8, 6, 5, 7, 1, 3, 2, 4, 9⟩.",
      "Så 6 på plass 2 med barna 7 og 1. 7 er størst, så 6 og 7 bytter: ⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩. Barna til 6 (plass 4) er bare 4 på plass 8, og 6 er større. Vi er ferdige.",
      "Svaret er [[green:⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩]]."
    ],
    thinking: ["Hva skjer med A[9] etter byttet? Den er ikke lenger i heapen. Hvordan gjenoppretter MAX-HEAPIFY heapegenskapen fra roten?"],
    traps: [{ t: "⟨6, 8, 5, 7, 1, 3, 2, 4, 9⟩", why: "Det er bare byttet. MAX-HEAPIFY må også kjøres, og den flytter 6 nedover." }],
    answer: "[[green:⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩]]. Bytt A[1] og A[9], og gjenopprett heapegenskapen med MAX-HEAPIFY(A, 1)."
  },
  {
    id: "e23d-1e", lecture: 5, theme: 3, year: 2023, term: "12. desember 2023", oppg: 1,
    title: "Heapegenskapen i en maks-haug", source: SRC_23D_O,
    text: ["I en maks-haug (max-heap) ligger verdien x i en foreldrenode, mens verdiene y og z ligger i henholdsvis venstre og høyre barnenode. Hvilke krav stilles til forholdet mellom verdiene?", "Her er det altså snakk om verdier, ikke f.eks. indekser."],
    ownOptions: true,
    options: [{ t: "y ≤ x og z ≤ x", ok: true }, { t: "x ≤ y og x ≤ z", ok: false }, { t: "y ≤ x ≤ z", ok: false }, { t: "x = y + z", ok: false }],
    steps: [
      "I en maks-haug er hvert barn mindre enn eller lik forelderen. Det er haugegenskapen.",
      "Foreldren x er derfor minst like stor som y og z. Her er y og z barna, og x er forelderen.",
      "Svaret er [[green:y, z ≤ x]]."
    ],
    thinking: ["I en maks-haug, hvem er størst: forelderen eller barnet?"],
    traps: [{ t: "x ≤ y og x ≤ z", why: "Det er min-heap-egenskapen. I en maks-haug er forelderen den største." }],
    answer: "[[green:y ≤ x og z ≤ x]]. Foreldren er minst like stor som barna, som er haugegenskapen i en maks-haug."
  },
  {
    id: "e24d-4", lecture: 5, theme: 2, year: 2024, term: "9. desember 2024", oppg: 4,
    title: "Hva finner prosedyren?", source: SRC_24D,
    text: ["Hvilket problem løser denne prosedyren?", "1 while x.left ≠ nil", "2 x = x.left", "3 return x", "Dette er altså en prosedyre fra pensum. Vi er ute etter funksjonaliteten, altså hva den brukes til, og ikke bare hvordan den oppfører seg."],
    ownOptions: true,
    options: [{ t: "Den finner minimum (noden med minst nøkkel) i et binært søketre.", ok: true }, { t: "Den finner maksimum i et binært søketre.", ok: false }, { t: "Den søker etter nøkkelen k.", ok: false }, { t: "Den finner neste node etter x.", ok: false }],
    steps: [
      "Løkken går alltid til venstre barn, så lenge det finnes ett.",
      "I et binært søketre inneholder venstre deltre de minste nøklene. Den lengst til venstre noden har derfor minst nøkkel.",
      "Prosedyren er [[green:Tree-Minimum]]. Den finner minimum."
    ],
    thinking: ["Hvilke noder er i venstre deltre i et binært søketre?"],
    traps: [{ t: "Maksimum", why: "Maksimum ligger lengst til høyre, så det ville være x.right." }],
    answer: "[[green:Tree-Minimum]]: den finner noden med minst nøkkel i et binært søketre, fordi den går lengst til venstre."
  },
  {
    id: "e24d-5", lecture: 5, theme: 4, year: 2024, term: "9. desember 2024", oppg: 5,
    title: "Stakk med en maks-haug", source: SRC_24D,
    text: ["Hvordan kan du gjenskape funksjonaliteten til en stakk (stack) ved hjelp av en makshaug (max-heap)?", "Baser deg på vanlige haugoperasjoner, uten å tenke på hvordan haugen faktisk er implementert. Fokuser på hvordan prioritetene/nøklene skal velges."],
    ownOptions: true,
    options: [{ t: "Gi hvert nytt element en prioritet som er én høyere enn den nåværende maksimum.", ok: true }, { t: "Gi hvert nytt element en lavere prioritet enn den nåværende minimum.", ok: false }, { t: "Bruk alltid nøkkelen 0 for alle elementene.", ok: false }, { t: "Bruk HEAP-EXTRACT-MAX i stedet for innsetting.", ok: false }],
    steps: [
      "En stakk tar ut det sist innsatte elementet. En maks-heap tar ut det største elementet.",
      "Hvis hvert nytt element får høyere prioritet enn alle andre, er det det største, og det blir hentet ut først.",
      "LIFO betyr «sist inn, først ut». Da må hvert nytt element komme først ut: [[green:gi det en prioritet som er én høyere enn nåværende maksimum]]."
    ],
    thinking: ["Hvilket element skal komme ut først fra en stakk?"],
    traps: [{ t: "Lavere prioritet", why: "Da kommer det eldste elementet ut først. Det er kø-oppførsel, ikke stakk." }],
    answer: "[[green:Gi hvert nytt element en høyere prioritet enn alle andre]], for eksempel én over nåværende maksimum. Da kommer det sist innsatte ut først."
  },
  {
    id: "e25d-1", lecture: 5, theme: 4, year: 2025, term: "15. desember 2025", oppg: 1,
    title: "Kjøretiden til Build-Max-Heap", source: SRC_25D,
    text: ["Hva er kjøretiden til prosedyren for å bygge en maks-haug, Build-Max-Heap?"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: true }, { t: "$\\Theta(n \\lg n)$", ok: false }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(\\lg n)$", ok: false }],
    steps: [
      "Build-Max-Heap kaller MAX-HEAPIFY ca. n/2 ganger, én gang på hver forelder.",
      "De fleste foreldrene står nær bunnen, der MAX-HEAPIFY bare kan gå kort nedover. Summen blir lineær.",
      "Kjøretiden er [[green:$\\Theta(n)$]]. Det er ikke det samme som n gjentatte innsettinger, som i verste tilfelle kan gi $\\Theta(n \\lg n)$."
    ],
    thinking: ["Hvor langt må MAX-HEAPIFY gå på en forelder på nivå d, og hvor mange foreldre er det på nivå d?"],
    traps: [{ t: "$\\Theta(n \\lg n)$", why: "Det er kostnaden i verste tilfelle for å sette inn n elementer én og én. Build-Max-Heap er raskere." }],
    answer: "[[green:$\\Theta(n)$]]. Summen av arbeidet over alle forelderne er lineær, selv om det er n/2 kall."
  },
  {
    id: "e26a-15", lecture: 5, theme: 3, year: 2026, term: "3. august 2026", oppg: 15,
    title: "Min-heap til maks-heap i O(n)", source: SRC_26A,
    text: ["Din venn Gløgsund påstår at hun har konstruert en metode som tar inn en min-haug (min-heap) av lengde n og gjør den om til en maks-haug (max-heap) med de samme elementene, med kjøretid O(n). Kan hun ha rett? Forklar kort."],
    ownOptions: true,
    options: [{ t: "Ja: Build-Max-Heap gjør det i $\\mathcal{O}(n)$.", ok: true }, { t: "Nei: det er umulig å gjøre en min-heap om til en maks-heap.", ok: false }, { t: "Ja, men bare hvis elementene er sortert.", ok: false }, { t: "Nei: det tar $\\Theta(n \\lg n)$.", ok: false }],
    steps: [
      "En min-heap har minste element på toppen. En maks-heap har største element på toppen.",
      "Vi kan ikke bare bytte rekkefølgen, men vi kan bygge en maks-heap på nytt av de samme elementene.",
      "Build-Max-Heap gjør det i $\\mathcal{O}(n)$, så Gløgsund har rett: [[green:Ja. Bruk Build-Max-Heap.]]"
    ],
    thinking: ["Hva må være sant om elementene for at en heap skal være en maks-heap? Kan du bygge den på nytt?"],
    traps: [{ t: "$\\Theta(n \\lg n)$", why: "Det ville være kostnaden for n innsettinger. Build-Max-Heap er lineær." }],
    answer: "[[green:Ja. Build-Max-Heap bygger en maks-heap av de samme n elementene i $\\mathcal{O}(n)$.]]"
  },
  {
    id: "o5-6", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 6, year: 2026, term: "øving 5", support: false,
    title: "Binærhaug kontra binært søketre", source: SRC_O5,
    text: ["Anta at du bygger binære hauger og søketrær over minst tre elementer, alle unike. Hvilket utsagn er da korrekt?"],
    options: [{ t: "Noen binære hauger er binære søketrær.", ok: false }, { t: "Alle binære hauger er binære søketrær.", ok: false }, { t: "Ingen binære hauger er binære søketrær.", ok: true }, { t: "Alle binære søketrær er binære hauger.", ok: false }, { t: "Noen binære søketrær er binære hauger.", ok: false }],
    steps: [
      "I et binært søketre er venstre barn mindre og høyre barn større enn noden.",
      "I en heap er begge barna mindre enn forelderen. Rotnoden i en heap med minst tre noder har to barn, og de er begge mindre enn roten. Det kan ikke være et søketre.",
      "Derfor er det riktig at [[green:ingen binære hauger er binære søketrær]]."
    ],
    thinking: ["Hva må være sant om venstre og høyre barn i et binært søketre? Og i en heap?"],
    traps: [{ t: "Noen binære hauger er binære søketrær", why: "Rotnoden i en heap med minst tre noder har to barn som begge er mindre enn roten. Det bryter søketre-egenskapen." }],
    answer: "[[green:Ingen binære hauger er binære søketrær]]. Haugegenskapen og søketre-egenskapen krever ulike ting av barna."
  },
  {
    id: "o5-7", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 7, year: 2026, term: "øving 5", support: false,
    title: "De største elementene i en min-haug", source: SRC_O5,
    text: ["I en komplett binær min-haug med n elementer, ligger de ⌈n/2⌉ største elementene i løvnodene?"],
    options: [{ t: "Nei, ikke generelt.", ok: true }, { t: "Nei, aldri.", ok: false }, { t: "Ja, alltid.", ok: false }],
    steps: [
      "Et eksempel: ⟨1, 2, 7, 3, 4, 8, 9⟩ er en min-haug der 7 er intern, mens 3 og 4 er løvnoder.",
      "Men ⟨1, 2, 3⟩ har de to største elementene i løvnodene.",
      "Så det er [[green:ikke generelt]]. Det finnes eksempler i begge retninger."
    ],
    thinking: ["Prøv et konkret eksempel. Er det alltid slik?"],
    traps: [{ t: "Ja, alltid", why: "Små eksempler kan se slik ut, men et enkelt motstykke viser at det ikke gjelder generelt." }],
    answer: "[[green:Nei, ikke generelt]]. Store elementer kan være interne noder."
  },
  {
    id: "o5-8", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 8, year: 2026, term: "øving 5", support: false,
    title: "Sortert tabell som heap", source: SRC_O5,
    text: ["Representerer en sortert tabell med tall en binærhaug?"],
    options: [{ t: "Nei, aldri.", ok: false }, { t: "Ja, alltid.", ok: true }, { t: "Nei, ikke generelt.", ok: false }],
    steps: [
      "Barna til plass i står på plass 2i og 2i + 1, altså lenger til høyre i tabellen enn forelderen.",
      "I en stigende sortert tabell er hvert barn minst like stort som forelderen, altså en min-heap. I en synkende tabell er det motsatt, altså en maks-heap.",
      "Derfor er svaret [[green:ja, alltid]]."
    ],
    thinking: ["Hvor ligger barnene til node i i tabellen, i forhold til i?"],
    traps: [{ t: "Nei, aldri", why: "Barna har alltid høyere indeks, så de er alltid sortert etter forelderen." }],
    answer: "[[green:Ja, alltid]]. En sortert tabell er en heap, i stigende eller synkende rekkefølge."
  },
  {
    id: "o5-10", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 10, year: 2026, term: "øving 5", support: false,
    title: "Hva er sant om Heapsort?", source: SRC_O5,
    text: ["Hva er sant om HEAPSORT?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [{ t: "Algoritmen er in-place.", ok: true }, { t: "Det er en stabil sorteringsalgoritme.", ok: false }, { t: "Algoritmen har kjøretid $\\mathcal{O}(n)$ om alle elementene har samme verdi.", ok: true }],
    steps: [
      "Heapsort sorterer i tabellen selv, og lagrer ikke elementer utenfor den. Den er in-place.",
      "Den er ikke stabil. Bytter av elementer kan endre rekkefølgen av like verdier. Prøv med ⟨(1,2), (1,3)⟩.",
      "Om alle verdiene er like, gjør MAX-HEAPIFY ingen rekursive kall, så hvert kall tar $\\mathcal{O}(1)$. Da blir totalen $\\mathcal{O}(n)$."
    ],
    thinking: ["Hva gjør MAX-HEAPIFY når forelderen allerede er størst?"],
    traps: [{ t: "Det er en stabil sorteringsalgoritme", why: "Heapsort bytter elementer på tvers av tabellen, og det bryter rekkefølgen av like verdier." }],
    answer: "[[green:Algoritmen er in-place]] og [[green:har kjøretid $\\mathcal{O}(n)$ om alle verdiene er like]]. Den er ikke stabil."
  },
  {
    id: "o5-11", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 11, year: 2026, term: "øving 5", support: false,
    title: "Operasjoner på min-prioritetskø", source: SRC_O5,
    text: ["Hvilke operasjoner er støttet av en min-prioritetskø?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "INCREASE-KEY: øker verdien til et element.", ok: false },
      { t: "SEARCH: søker etter og returnerer et spesifikt element.", ok: false },
      { t: "DECREASE-KEY: senker verdien til et element.", ok: true },
      { t: "MAXIMUM: returnerer det største elementet.", ok: false },
      { t: "EXTRACT-MIN: returnerer og sletter det minste elementet.", ok: true },
      { t: "INSERT: legger til et element.", ok: true },
      { t: "MINIMUM: returnerer det minste elementet.", ok: true },
      { t: "EXTRACT-MAX: returnerer og sletter det største elementet.", ok: false }
    ],
    steps: [
      "En min-prioritetskø støtter det som er naturlig for en min-heap: INSERT, MINIMUM, EXTRACT-MIN og DECREASE-KEY.",
      "Den støtter ikke MAXIMUM eller EXTRACT-MAX, siden det største elementet ikke ligger lett tilgjengelig.",
      "SEARCH er ikke en prioritetskøoperasjon. INCREASE-KEY hører til maks-prioritetskøen, og er ikke en del av min-prioritetskøen."
    ],
    thinking: ["Hvilket element ligger på toppen av en min-heap?"],
    traps: [{ t: "MAXIMUM", why: "Det største elementet ligger ikke på toppen av en min-heap." }],
    answer: "[[green:INSERT]], [[green:MINIMUM]], [[green:EXTRACT-MIN]] og [[green:DECREASE-KEY]] er støttet."
  },
  {
    id: "o5-12", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 12, year: 2026, term: "øving 5", support: false,
    title: "Hvilke rekkefølger gir dette treet?", source: SRC_O5,
    text: ["Du setter tallene i en tabell A inn i et binært søketre T i den rekkefølgen tallene står i A. Hvis du setter inn tallene ved hjelp av TREE-INSERT, og T ser ut som på figuren under, hvilke av disse alternativene kunne ha vært A?"],
    note: "Treet: 6 er roten. Venstre barn er 4, med barna 3 (som har barnet 2) og 4. Høyre barn er 9, med barnet 7. Flere alternativer kan være riktige.",
    options: [
      { t: "⟨6, 9, 4, 3, 2, 7, 4⟩", ok: true },
      { t: "⟨6, 4, 4, 9, 2, 3, 7⟩", ok: false },
      { t: "⟨6, 4, 4, 3, 7, 9, 2⟩", ok: false },
      { t: "⟨6, 4, 3, 9, 2, 7, 4⟩", ok: true },
      { t: "⟨6, 9, 3, 7, 2, 4, 4⟩", ok: false },
      { t: "⟨6, 4, 9, 3, 4, 7, 2⟩", ok: true }
    ],
    steps: [
      "Roten må settes inn først, og den er 6 i alle alternativene.",
      "Forelderen til hver node må settes inn før nodene under den. Det fjerner de alternativene der et barn kommer før forelderen.",
      "De tre riktige rekkefølgene gir alle samme tre, så de er alle mulige svar."
    ],
    thinking: ["Hvilke noder må være satt inn før andre? Prøv å sette inn i hver rekkefølge."],
    traps: [{ t: "⟨6, 4, 4, 9, 2, 3, 7⟩", why: "Her havner 2 under 4, og 3 havner under 2. I treet ligger 3 under 4, og 2 under 3." }],
    answer: "[[green:⟨6, 9, 4, 3, 2, 7, 4⟩]], [[green:⟨6, 4, 3, 9, 2, 7, 4⟩]] og [[green:⟨6, 4, 9, 3, 4, 7, 2⟩]] kan ha gitt treet."
  },
  {
    id: "o5-19", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 19, year: 2026, term: "øving 5", support: false,
    title: "Høyden til et binærtre", source: SRC_O5,
    text: ["Hvilke beskrivelser kan vi gi av høyden til et binært søketre med n noder, uten å vite noe mer om det?"],
    note: "Flere svar kan være riktige.",
    options: [
      { t: "$\\Theta(\\lg n)$", ok: false },
      { t: "$\\mathcal{O}(\\lg n)$", ok: false },
      { t: "$\\Omega(n)$", ok: false },
      { t: "$\\mathcal{O}(n)$", ok: true },
      { t: "$\\Omega(\\lg n)$", ok: true },
      { t: "$\\Theta(n)$", ok: false }
    ],
    steps: [
      "Et tre med n noder har høyde minst $\\lg n$, fordi en høyde h gir høyst $2^{h+1} - 1$ noder. Derfor $\\Omega(\\lg n)$.",
      "Høyden er høyst n − 1, fordi treet kan være en kjede. Derfor $\\mathcal{O}(n)$.",
      "$\\Theta(\\lg n)$ og $\\Theta(n)$ gjelder bare for spesielle trær, så vi kan ikke si det uten å vite mer."
    ],
    thinking: ["Hva er den minste og største mulige høyden for et binært tre med n noder?"],
    traps: [{ t: "$\\Theta(\\lg n)$", why: "Det gjelder bare for balanserte trær. Uten å vite mer kan treet være en kjede." }],
    answer: "[[green:$\\Omega(\\lg n)$]] og [[green:$\\mathcal{O}(n)$]] er de beskrivelsene vi kan gi uten å vite mer."
  }
];

export const OVING_KORT_FOR_F5 = [
  {
    id: "o5-2", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 2, year: 2026, term: "øving 5", support: false,
    title: "Indeksen til foreldrenoden", source: SRC_O5,
    text: ["I en binærhaug har du en node med indeks 9. Hva er indeksen til foreldrenoden?"],
    options: [{ t: "2", ok: false }, { t: "4", ok: true }, { t: "3", ok: false }, { t: "6", ok: false }, { t: "5", ok: false }],
    steps: [
      "Forelderen til plass i ligger på plass ⌊i/2⌋.",
      "Her er i = 9, og ⌊9/2⌋ = 4.",
      "Svaret er [[green:4]]."
    ],
    thinking: ["Går du opp eller ned i tabellen når du finner forelderen?"],
    traps: [{ t: "5", why: "Det er ⌈9/2⌉. Forelderen finner du ved å runde ned, ikke opp." }],
    answer: "[[green:4]]. Forelderen til plass i er ⌊i/2⌋."
  },
  {
    id: "o5-3", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 3, year: 2026, term: "øving 5", support: false,
    title: "Indeksene til barnenodene", source: SRC_O5,
    text: ["I en binærhaug har du en node med indeks 10. Hva er indeksen til de to barnenodene?"],
    options: [{ t: "11 og 12", ok: false }, { t: "11 og 13", ok: false }, { t: "20 og 22", ok: false }, { t: "20 og 21", ok: true }],
    steps: [
      "Venstre barn til plass i ligger på plass 2i, og høyre barn på plass 2i + 1.",
      "For i = 10 blir det 2 · 10 = 20 og 2 · 10 + 1 = 21.",
      "Svaret er [[green:20 og 21]]."
    ],
    thinking: ["Hva er 2i + 1 når i = 10?"],
    traps: [{ t: "20 og 22", why: "Høyre barn er 2i + 1, ikke 2i + 2." }],
    answer: "[[green:20 og 21]]. Barna til plass i ligger på 2i og 2i + 1."
  },
  {
    id: "o5-9", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 9, year: 2026, term: "øving 5", support: false,
    title: "Tabellen som representerer en heap", source: SRC_O5,
    text: ["Hvilken av tabellene representerer denne binærhaugen? Treet har 5 øverst, med barna 6 (venstre) og 9 (høyre). 6 har barna 11 (venstre) og 8 (høyre). 9 har ett barn, 11, til venstre."],
    options: [{ t: "⟨5, 6, 9, 11, 8, 11⟩", ok: true }, { t: "⟨5, 6, 8, 9, 11, 11⟩", ok: false }, { t: "⟨5, 6, 11, 8, 9, 11⟩", ok: false }, { t: "⟨11, 6, 8, 5, 9, 11⟩", ok: false }],
    steps: [
      "Les treet nivå for nivå, fra venstre til høyre. Plass 1 er 5, plass 2 og 3 er 6 og 9.",
      "Plassene 4 og 5 er barna til 6, altså 11 og 8. Plass 6 er barnet til 9, altså 11.",
      "Det gir [[green:⟨5, 6, 9, 11, 8, 11⟩]]."
    ],
    thinking: ["Hvilken plass har barnet til 9 i tabellen?"],
    traps: [{ t: "⟨5, 6, 8, 9, 11, 11⟩", why: "Her ligger 8 på plass 3, som er barn av 5. Men 8 er barn av 6 i treet." }],
    answer: "[[green:⟨5, 6, 9, 11, 8, 11⟩]]. Les treet nivå for nivå, fra venstre mot høyre."
  },
  {
    id: "o5-13", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 13, year: 2026, term: "øving 5", support: false,
    title: "Finn nodeverdiene i et binært søketre", source: SRC_O5,
    text: ["Treet er et binært søketre der noen nøkler er erstattet med «?». Roten har venstre barn «?» og høyre barn 9. Det venstre barnet har to barn «?». Det venstre av dem har barnet 3. Under 9 er det ett «?» til venstre.", "Hvis du fyller inn tall slik at det fortsatt er et gyldig binært søketre, hva er den minste og største mulige summen av nøklene?"],
    note: "Søketre-egenskapen i CLRS bruker ⩽ og ⩾, så like verdier er tillatt.",
    options: [{ t: "Minste er 38 og største er 48", ok: false }, { t: "Minste og største er begge 42", ok: false }, { t: "Minste er 31 og største er 51", ok: false }, { t: "Minste er 27 og største er 57", ok: true }],
    steps: [
      "Det er fem «?» og to kjente nøkler, 9 og 3. Summen er 9 + 3 + summen av de fem «?».",
      "Minste: sett alle fem «?» lik 3. Det går, fordi like verdier er tillatt. Summen blir 9 + 3 + 5 · 3 = 27.",
      "Største: sett alle fem «?» lik 9. Det går også, og summen blir 9 + 3 + 5 · 9 = 57.",
      "Svaret er [[green:minste 27 og største 57]]."
    ],
    thinking: ["Hvilke verdier kan et «?» ha, når det ligger i venstre deltre til 9 og i høyre deltre til roten?"],
    traps: [{ t: "Minste er 38 og største er 48", why: "Med alle «?» like får du summene 27 og 57. Testen er om hele treet fortsatt er et søketre." }],
    answer: "[[green:Minste er 27 og største er 57]]. Sett alle «?» lik 3 for minste, og lik 9 for største."
  },
  {
    id: "o5-14", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 14, year: 2026, term: "øving 5", support: false,
    title: "Sortering med binært søketre: kjøretid", source: SRC_O5,
    text: ["Betrakt følgende sorteringsalgoritme: Først setter du alle tallene inn i et binært søketre T med algoritmene i pensum, og deretter kjører du INORDER-TREE-WALK(T.root). Hva blir kjøretiden i beste tilfelle, verste tilfelle og gjennomsnittlig?"],
    options: [
      { t: "Kjøretiden til algoritmen er $\\Theta(n^2)$ i alle tilfeller.", ok: false },
      { t: "Kjøretiden er $\\Theta(n \\lg n)$ i beste tilfelle, men både gjennomsnittlig og verste tilfelle er $\\Theta(n^2)$.", ok: false },
      { t: "Kjøretiden er $\\Theta(n \\lg n)$ i alle tilfeller.", ok: false },
      { t: "Kjøretiden er $\\Theta(n)$ i beste tilfelle, gjennomsnittlig $\\Theta(n \\lg n)$, og $\\Theta(n^2)$ i verste tilfelle.", ok: false },
      { t: "Både beste tilfelle og gjennomsnittlig kjøretid er $\\Theta(n \\lg n)$, mens verste tilfelle er $\\Theta(n^2)$.", ok: true }
    ],
    steps: [
      "INORDER-TREE-WALK er $\\Theta(n)$ uansett hvordan treet ser ut. Det er innsettingen som avgjør.",
      "Ved tilfeldig rekkefølge har treet høyde $\\Theta(\\lg n)$ i forventning, så innsettingen tar $\\Theta(n \\lg n)$.",
      "Ved sortert innsetting blir treet en kjede med høyde $n - 1$, og innsettingen tar $\\Theta(n^2)$."
    ],
    thinking: ["Hva blir høyden på treet hvis tallene settes inn i stigende rekkefølge?"],
    traps: [{ t: "Θ(n lg n) i alle tilfeller", why: "Det gjelder ikke verste tilfelle, der treet blir en kjede." }],
    answer: "[[green:Beste tilfelle og gjennomsnittlig er $\\Theta(n \\lg n)$, verste tilfelle er $\\Theta(n^2)$]]."
  },
  {
    id: "o5-15", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 15, year: 2026, term: "øving 5", support: false,
    title: "Stabilitet og optimalitet for sortering med søketre", source: SRC_O5,
    text: ["Hva er sant om sorteringsalgoritmen i forrige oppgave (sett inn i et binært søketre, og skriv ut med Inorder-Tree-Walk)?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Hvis alle elementene er like, vil algoritmen ha kjøretid $\\mathcal{O}(n)$, siden tabellen allerede er sortert.", ok: false },
      { t: "Sorteringsalgoritmen er stabil, dersom du setter inn tallene i samme rekkefølge som de var i den opprinnelige tabellen.", ok: true },
      { t: "Sorteringsalgoritmen er asymptotisk optimal i verste tilfelle for sammenligningsbasert sortering.", ok: false }
    ],
    steps: [
      "Like verdier legges alltid i høyre deltre, så de kommer ut i samme rekkefølge som de ble satt inn. Det gjør algoritmen stabil.",
      "Er alle verdiene like, blir treet en kjede, og innsettingen tar $\\Theta(n^2)$, ikke $\\mathcal{O}(n)$.",
      "Verste tilfelle er $\\Theta(n^2)$. En optimal sammenligningsbasert sortering må være $\\Theta(n \\lg n)$ i verste tilfelle, så denne er ikke optimal."
    ],
    thinking: ["Hvor havner en node med samme verdi som en tidligere node?"],
    traps: [{ t: "O(n) når alle er like", why: "Tabellen er ikke et søketre før vi har satt inn elementene. Med like verdier blir treet en kjede." }],
    answer: "[[green:Sorteringsalgoritmen er stabil dersom du setter inn tallene i samme rekkefølge som de var i den opprinnelige tabellen]]."
  },
  {
    id: "o5-21", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 21, year: 2026, term: "øving 5", support: false,
    title: "Forhold i binærtrær", source: SRC_O5,
    text: ["Hvilke av følgende påstander stemmer for alle binærtrær med n noder?"],
    note: "Flere svar kan være riktige. Oppgaven er vanskelig.",
    options: [
      { t: "Et komplett binærtre har høyde $\\Theta(\\lg n)$.", ok: true },
      { t: "Hvis det er flere løvnoder enn det er interne noder i et binærtre, er høyden på treet $\\Theta(\\lg n)$.", ok: false },
      { t: "Hvis antall interne noder med to barn er $k$ og antall løvnoder er $\\ell$, så er $k + 1 = \\ell$.", ok: true },
      { t: "Hvis antall løvnoder er $\\mathcal{O}(1)$, er høyden på treet $\\Theta(n)$.", ok: true },
      { t: "Et komplett binærtre har $\\lfloor n/2 \\rfloor$ interne noder.", ok: true },
      { t: "Et komplett binærtre (alle interne noder har to barn, og alle løvnoder er på samme nivå) har $\\lfloor n/2 \\rfloor$ løvnoder.", ok: false },
      { t: "Hvis antall interne noder med kun ett barn er $\\Theta(n)$, er høyden på treet $\\Theta(n)$.", ok: false }
    ],
    steps: [
      "Induksjon: en ny node settes enten på en løvnode, eller på en intern node med ett barn. I begge tilfeller holder $k + 1 = \\ell$.",
      "Et komplett binærtre har høyde $\\Theta(\\lg n)$. Hvis det bare er $\\mathcal{O}(1)$ løvnoder, må treet bestå av lange kjeder, og høyden blir $\\Theta(n)$.",
      "I et komplett binærtre har alle interne noder to barn. Med $k + 1 = \\ell$ og $k + \\ell = n$ får vi $k = \\lfloor n/2 \\rfloor$. Løvnodene blir da $\\lfloor n/2 \\rfloor + 1$, så påstanden om $\\lfloor n/2 \\rfloor$ løvnoder er feil."
    ],
    thinking: ["Hva er et motsteksempel? Prøv et lite tre med mange løvnoder, eller et komplett tre med ett ekstra barn under hver løv."],
    traps: [{ t: "Hvis det er flere løvnoder enn interne noder, er høyden Θ(lg n)", why: "Motsteksempel: noder med to barn i en kjede, og en løvnode knyttet til hver. Høyden blir Θ(n)." }],
    answer: "[[green:Komplett høyde Θ(lg n); k + 1 = ℓ; O(1) løvnoder gir høyde Θ(n); komplett med ⌊n/2⌋ interne noder]]."
  },
  {
    id: "o5-22", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 22, year: 2026, term: "øving 5", support: false,
    title: "Høyde når nodene har mange barn", source: SRC_O5,
    text: ["Du synes høyden på binære trær er for stor, så du ser om du kan minske høyden ved å la noder ha flere enn to barnenoder. Hva er den minste høyden som er mulig på et rotfast tre med n ≫ 1 noder der hver node kan ha opptil 2048 barnenoder?"],
    options: [{ t: "$\\Theta(\\lg n)$", ok: true }, { t: "$\\Theta(\\lg \\lg n)$", ok: false }, { t: "$\\Theta(1)$", ok: false }],
    steps: [
      "Hvert nivå kan ha opptil 2048 ganger så mange noder som nivået over. Med høyde h er $n \\le 2048^0 + 2048^1 + \\cdots + 2048^h$.",
      "Summen blir $(2048^{h+1} - 1)/2047$, så $h = \\log_{2048}(2047n + 1) - 1 = \\Theta(\\lg n)$.",
      "Svaret er [[green:$\\Theta(\\lg n)$]]. Et større grunntall gir bare en mindre konstant, ikke en annen vekst."
    ],
    thinking: ["Hvor mange noder kan et tre med høyde h ha, når hver node kan ha 2048 barn?"],
    traps: [{ t: "Θ(lg lg n)", why: "Det gjelder bare når antall barn avhenger av antall etterkommere, som i neste oppgave." }],
    answer: "[[green:$\\Theta(\\lg n)$]]. Med et fast maksimalt antall barn er høyden fortsatt logaritmisk."
  },
  {
    id: "o4-21", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "4", oppg: 21, year: 2026, term: "øving 4", support: false,
    title: "Datastruktur for innsetting, maksimum og fjerning", source: SRC_O4,
    text: ["Med Select-prosedyren kan man finne det k-ende største elementet i lineær tid. Men ofte trenger man bare maksimum. Vi ønsker en datastruktur med tre operasjoner: sette inn en ny verdi, hente ut maksimumsverdien og fjerne maksimumsverdien. Klarer du å lage en datastruktur der to av disse tre operasjonene er sublineære, $o(n)$? Hva med alle tre?"],
    note: "Flere svar kan være riktige. Alternativene er laget for denne siden, etter løsningsforslaget lf-04.",
    ownOptions: true,
    options: [
      { t: "Med en sortert tabell er to av operasjonene sublineære: maksimum og fjerning av maksimum er $\\mathcal{O}(1)$. Innsetting tar $\\Theta(n)$.", ok: true },
      { t: "Med en maks-heap er alle tre operasjonene sublineære: innsetting og fjerning av maksimum tar $\\mathcal{O}(\\lg n)$, og maksimum tar $\\mathcal{O}(1)$.", ok: true },
      { t: "Det er umulig å få to sublineære operasjoner.", ok: false },
      { t: "Med en usortert tabell er innsetting og fjerning av maksimum begge sublineære.", ok: false }
    ],
    steps: [
      "Sortert tabell: det største elementet ligger bakerst, så maksimum og fjerning er $\\mathcal{O}(1)$. Innsetting må finne plassen og flytte elementer, så den er $\\Theta(n)$.",
      "Maks-heap: innsetting og fjerning av maksimum er $\\mathcal{O}(\\lg n)$, og maksimum ligger på toppen, $\\mathcal{O}(1)$.",
      "Svaret er [[green:to av tre med sortert tabell, og alle tre med maks-heap]]."
    ],
    thinking: ["Hvor ligger det største elementet i en heap, og hva må gjøres når det fjernes?"],
    traps: [{ t: "Umulig å få to sublineære", why: "En sortert tabell gir to, og en maks-heap gir alle tre." }],
    answer: "[[green:Sortert tabell gir to sublineære operasjoner. Maks-heap gir alle tre, med O(lg n) for innsetting og fjerning.]]"
  },
  {
    id: "o4-22", lecture: 5, theme: 6, practice: true, ovNo: "4", oppg: 22, year: 2026, term: "øving 4", support: false,
    title: "Kan alle tre operasjonene være O(1)?", source: SRC_O4,
    text: ["Er det mulig å finne en datastruktur som den i forrige oppgave, der alle tre operasjonene har kjøretid $\\mathcal{O}(1)$ i verste tilfelle? Hvorfor eller hvorfor ikke?"],
    note: "Alternativene er laget for denne siden, etter løsningsforslaget lf-04.",
    ownOptions: true,
    options: [
      { t: "Ja, en maks-heap har $\\mathcal{O}(1)$ for alle tre operasjonene.", ok: false },
      { t: "Ja, en sortert tabell har $\\mathcal{O}(1)$ for alle tre operasjonene.", ok: false },
      { t: "Nei: da kunne vi sortert n tall i $\\mathcal{O}(n)$ tid, og det er umulig for sammenligningsbasert sortering.", ok: true }
    ],
    steps: [
      "Anta at vi har en slik datastruktur. Vi setter inn alle n elementene, og det koster $\\mathcal{O}(n)$.",
      "Så henter vi ut det største elementet n ganger og skriver dem inn bakfra i tabellen. Hver operasjon koster $\\mathcal{O}(1)$, så det blir $\\mathcal{O}(n)$ totalt.",
      "Det ville gitt sortering i $\\mathcal{O}(n)$ for vilkårlige tall. Men sammenligningsbasert sortering har nedre grense $\\Omega(n \\lg n)$, så det er umulig."
    ],
    thinking: ["Hva kan du gjøre med en slik datastruktur for å sortere?"],
    traps: [{ t: "Ja, en maks-heap", why: "Innsetting og fjerning av maksimum i en maks-heap er O(lg n), ikke O(1)." }],
    answer: "[[green:Nei. Da kunne vi sortert vilkårlige tall i O(n), og det er umulig for sammenligningsbasert sortering.]]"
  }
];
