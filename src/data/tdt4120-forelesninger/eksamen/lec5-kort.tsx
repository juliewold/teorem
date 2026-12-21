// Se docs/fag/tdt4120-forelesninger.md.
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
      { t: "Beste tilfelle er $\\Theta(1)$, fordi søket kan stoppe ved roten." },
      { t: "Verste tilfelle er $\\Theta(n)$, når treet er en kjede." },
      { t: "Gjennomsnitt er $\\Theta(\\lg n)$, fordi forventet høyde er $\\Theta(\\lg n)$." },
      { t: "Gjennomsnitt er $\\Theta(n)$, fordi halvparten av nodene ligger dypt." }
    ]
  },
  {
    id: "e22d-8", lecture: 5, theme: 2, year: 2022, term: "19. desember 2022", oppg: 8,
    title: "Tree-Insert og Inorder-Tree-Walk", source: SRC_22D_O,
    text: ["Start med et tomt binært søketre, og sett så inn følgende verdier, i rekkefølge, med Tree-Insert: ⟨7, 1, 0, 5, 4, 8, 3, 2, 9, 6⟩", "Utfør deretter Inorder-Tree-Walk på rotnoden i det resulterende treet. Hva skriver algoritmen ut? Du skal her kun svare med output fra algoritmen."],
    ownOptions: true,
    options: [{ t: "0 1 2 3 4 5 6 7 8 9" }, { t: "7 1 0 5 4 8 3 2 9 6" }, { t: "9 8 7 6 5 4 3 2 1 0" }, { t: "7 1 0 2 3 5 4 6 8 9" }]
  },
  {
    id: "e22d-11", lecture: 5, theme: 4, year: 2022, term: "19. desember 2022", oppg: 11,
    title: "Antall elementer i en binærhaug med høyde h", source: SRC_22D_O,
    text: ["Hva er det minste og største antallet elementer i en binærhaug med høyde h?"],
    note: "Alternativene er laget for denne siden. Løsningsforslaget godtar også $2^{h-1}$ og $2^{h} - 1$ hvis høyde telles som antall nivåer.",
    ownOptions: true,
    options: [{ t: "$2^{h}$ og $2^{h+1} - 1$" }, { t: "h og $2^{h}$" }, { t: "$2^{h} - 1$ og $2^{h+1}$" }, { t: "1 og h" }]
  },
  {
    id: "e23a-13", lecture: 5, theme: 5, year: 2023, term: "10. august 2023", oppg: 13,
    title: "Heapsort: første iterasjon", source: SRC_23A_O,
    text: ["Tabellen A = ⟨9, 8, 5, 7, 1, 3, 2, 4, 6⟩ representerer en haug. Hvordan ser tabellen ut etter første iterasjon av Heapsort?", "Du skal altså utføre den første av n − 1 iterasjoner. Svar ved å liste opp elementene i tabellen. Oppgi hele tabellen, inkludert deler som ikke lenger er en del av haugen."],
    ownOptions: true,
    options: [{ t: "⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩" }, { t: "⟨6, 8, 5, 7, 1, 3, 2, 4, 9⟩" }, { t: "⟨8, 6, 5, 7, 1, 3, 2, 4, 9⟩" }, { t: "⟨9, 8, 5, 7, 1, 3, 2, 4, 6⟩" }]
  },
  {
    id: "e23d-1e", lecture: 5, theme: 3, year: 2023, term: "12. desember 2023", oppg: 1,
    title: "Heapegenskapen i en maks-haug", source: SRC_23D_O,
    text: ["I en maks-haug (max-heap) ligger verdien x i en foreldrenode, mens verdiene y og z ligger i henholdsvis venstre og høyre barnenode. Hvilke krav stilles til forholdet mellom verdiene?", "Her er det altså snakk om verdier, ikke f.eks. indekser."],
    ownOptions: true,
    options: [{ t: "y ≤ x og z ≤ x" }, { t: "x ≤ y og x ≤ z" }, { t: "y ≤ x ≤ z" }, { t: "x = y + z" }]
  },
  {
    id: "e24d-4", lecture: 5, theme: 2, year: 2024, term: "9. desember 2024", oppg: 4,
    title: "Hva finner prosedyren?", source: SRC_24D,
    text: ["Hvilket problem løser denne prosedyren?", "1 while x.left ≠ nil", "2 x = x.left", "3 return x", "Dette er altså en prosedyre fra pensum. Vi er ute etter funksjonaliteten, altså hva den brukes til, og ikke bare hvordan den oppfører seg."],
    ownOptions: true,
    options: [{ t: "Den finner minimum (noden med minst nøkkel) i et binært søketre." }, { t: "Den finner maksimum i et binært søketre." }, { t: "Den søker etter nøkkelen k." }, { t: "Den finner neste node etter x." }]
  },
  {
    id: "e24d-5", lecture: 5, theme: 4, year: 2024, term: "9. desember 2024", oppg: 5,
    title: "Stakk med en maks-haug", source: SRC_24D,
    text: ["Hvordan kan du gjenskape funksjonaliteten til en stakk (stack) ved hjelp av en makshaug (max-heap)?", "Baser deg på vanlige haugoperasjoner, uten å tenke på hvordan haugen faktisk er implementert. Fokuser på hvordan prioritetene/nøklene skal velges."],
    ownOptions: true,
    options: [{ t: "Gi hvert nytt element en prioritet som er én høyere enn den nåværende maksimum." }, { t: "Gi hvert nytt element en lavere prioritet enn den nåværende minimum." }, { t: "Bruk alltid nøkkelen 0 for alle elementene." }, { t: "Bruk HEAP-EXTRACT-MAX i stedet for innsetting." }]
  },
  {
    id: "e25d-1", lecture: 5, theme: 4, year: 2025, term: "15. desember 2025", oppg: 1,
    title: "Kjøretiden til Build-Max-Heap", source: SRC_25D,
    text: ["Hva er kjøretiden til prosedyren for å bygge en maks-haug, Build-Max-Heap?"],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n \\lg n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(\\lg n)$" }]
  },
  {
    id: "e26a-15", lecture: 5, theme: 3, year: 2026, term: "3. august 2026", oppg: 15,
    title: "Min-heap til maks-heap i O(n)", source: SRC_26A,
    text: ["Din venn Gløgsund påstår at hun har konstruert en metode som tar inn en min-haug (min-heap) av lengde n og gjør den om til en maks-haug (max-heap) med de samme elementene, med kjøretid O(n). Kan hun ha rett? Forklar kort."],
    ownOptions: true,
    options: [{ t: "Ja: Build-Max-Heap gjør det i $\\mathcal{O}(n)$." }, { t: "Nei: det er umulig å gjøre en min-heap om til en maks-heap." }, { t: "Ja, men bare hvis elementene er sortert." }, { t: "Nei: det tar $\\Theta(n \\lg n)$." }]
  },
  {
    id: "o5-6", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 6, year: 2026, term: "øving 5", support: false,
    title: "Binærhaug kontra binært søketre", source: SRC_O5,
    text: ["Anta at du bygger binære hauger og søketrær over minst tre elementer, alle unike. Hvilket utsagn er da korrekt?"],
    options: [{ t: "Noen binære hauger er binære søketrær." }, { t: "Alle binære hauger er binære søketrær." }, { t: "Ingen binære hauger er binære søketrær." }, { t: "Alle binære søketrær er binære hauger." }, { t: "Noen binære søketrær er binære hauger." }]
  },
  {
    id: "o5-7", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 7, year: 2026, term: "øving 5", support: false,
    title: "De største elementene i en min-haug", source: SRC_O5,
    text: ["I en komplett binær min-haug med n elementer, ligger de ⌈n/2⌉ største elementene i løvnodene?"],
    options: [{ t: "Nei, ikke generelt." }, { t: "Nei, aldri." }, { t: "Ja, alltid." }]
  },
  {
    id: "o5-8", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 8, year: 2026, term: "øving 5", support: false,
    title: "Sortert tabell som heap", source: SRC_O5,
    text: ["Representerer en sortert tabell med tall en binærhaug?"],
    options: [{ t: "Nei, aldri." }, { t: "Ja, alltid." }, { t: "Nei, ikke generelt." }]
  },
  {
    id: "o5-10", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 10, year: 2026, term: "øving 5", support: false,
    title: "Hva er sant om Heapsort?", source: SRC_O5,
    text: ["Hva er sant om HEAPSORT?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [{ t: "Algoritmen er in-place." }, { t: "Det er en stabil sorteringsalgoritme." }, { t: "Algoritmen har kjøretid $\\mathcal{O}(n)$ om alle elementene har samme verdi." }]
  },
  {
    id: "o5-11", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 11, year: 2026, term: "øving 5", support: false,
    title: "Operasjoner på min-prioritetskø", source: SRC_O5,
    text: ["Hvilke operasjoner er støttet av en min-prioritetskø?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "INCREASE-KEY: øker verdien til et element." },
      { t: "SEARCH: søker etter og returnerer et spesifikt element." },
      { t: "DECREASE-KEY: senker verdien til et element." },
      { t: "MAXIMUM: returnerer det største elementet." },
      { t: "EXTRACT-MIN: returnerer og sletter det minste elementet." },
      { t: "INSERT: legger til et element." },
      { t: "MINIMUM: returnerer det minste elementet." },
      { t: "EXTRACT-MAX: returnerer og sletter det største elementet." }
    ]
  },
  {
    id: "o5-12", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 12, year: 2026, term: "øving 5", support: false,
    title: "Hvilke rekkefølger gir dette treet?", source: SRC_O5,
    text: ["Du setter tallene i en tabell A inn i et binært søketre T i den rekkefølgen tallene står i A. Hvis du setter inn tallene ved hjelp av TREE-INSERT, og T ser ut som på figuren under, hvilke av disse alternativene kunne ha vært A?"],
    note: "Treet: 6 er roten. Venstre barn er 4, med barna 3 (som har barnet 2) og 4. Høyre barn er 9, med barnet 7. Flere alternativer kan være riktige.",
    options: [
      { t: "⟨6, 9, 4, 3, 2, 7, 4⟩" },
      { t: "⟨6, 4, 4, 9, 2, 3, 7⟩" },
      { t: "⟨6, 4, 4, 3, 7, 9, 2⟩" },
      { t: "⟨6, 4, 3, 9, 2, 7, 4⟩" },
      { t: "⟨6, 9, 3, 7, 2, 4, 4⟩" },
      { t: "⟨6, 4, 9, 3, 4, 7, 2⟩" }
    ]
  },
  {
    id: "o5-19", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 19, year: 2026, term: "øving 5", support: false,
    title: "Høyden til et binærtre", source: SRC_O5,
    text: ["Hvilke beskrivelser kan vi gi av høyden til et binært søketre med n noder, uten å vite noe mer om det?"],
    note: "Flere svar kan være riktige.",
    options: [
      { t: "$\\Theta(\\lg n)$" },
      { t: "$\\mathcal{O}(\\lg n)$" },
      { t: "$\\Omega(n)$" },
      { t: "$\\mathcal{O}(n)$" },
      { t: "$\\Omega(\\lg n)$" },
      { t: "$\\Theta(n)$" }
    ]
  }
];

export const OVING_KORT_FOR_F5 = [
  {
    id: "o5-2", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 2, year: 2026, term: "øving 5", support: false,
    title: "Indeksen til foreldrenoden", source: SRC_O5,
    text: ["I en binærhaug har du en node med indeks 9. Hva er indeksen til foreldrenoden?"],
    options: [{ t: "2" }, { t: "4" }, { t: "3" }, { t: "6" }, { t: "5" }]
  },
  {
    id: "o5-3", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 3, year: 2026, term: "øving 5", support: false,
    title: "Indeksene til barnenodene", source: SRC_O5,
    text: ["I en binærhaug har du en node med indeks 10. Hva er indeksen til de to barnenodene?"],
    options: [{ t: "11 og 12" }, { t: "11 og 13" }, { t: "20 og 22" }, { t: "20 og 21" }]
  },
  {
    id: "o5-9", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 9, year: 2026, term: "øving 5", support: false,
    title: "Tabellen som representerer en heap", source: SRC_O5,
    text: ["Hvilken av tabellene representerer denne binærhaugen? Treet har 5 øverst, med barna 6 (venstre) og 9 (høyre). 6 har barna 11 (venstre) og 8 (høyre). 9 har ett barn, 11, til venstre."],
    options: [{ t: "⟨5, 6, 9, 11, 8, 11⟩" }, { t: "⟨5, 6, 8, 9, 11, 11⟩" }, { t: "⟨5, 6, 11, 8, 9, 11⟩" }, { t: "⟨11, 6, 8, 5, 9, 11⟩" }]
  },
  {
    id: "o5-13", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 13, year: 2026, term: "øving 5", support: false,
    title: "Finn nodeverdiene i et binært søketre", source: SRC_O5,
    text: ["Treet er et binært søketre der noen nøkler er erstattet med «?». Roten har venstre barn «?» og høyre barn 9. Det venstre barnet har to barn «?». Det venstre av dem har barnet 3. Under 9 er det ett «?» til venstre.", "Hvis du fyller inn tall slik at det fortsatt er et gyldig binært søketre, hva er den minste og største mulige summen av nøklene?"],
    note: "Søketre-egenskapen i CLRS bruker ⩽ og ⩾, så like verdier er tillatt.",
    options: [{ t: "Minste er 38 og største er 48" }, { t: "Minste og største er begge 42" }, { t: "Minste er 31 og største er 51" }, { t: "Minste er 27 og største er 57" }]
  },
  {
    id: "o5-14", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 14, year: 2026, term: "øving 5", support: false,
    title: "Sortering med binært søketre: kjøretid", source: SRC_O5,
    text: ["Betrakt følgende sorteringsalgoritme: Først setter du alle tallene inn i et binært søketre T med algoritmene i pensum, og deretter kjører du INORDER-TREE-WALK(T.root). Hva blir kjøretiden i beste tilfelle, verste tilfelle og gjennomsnittlig?"],
    options: [
      { t: "Kjøretiden til algoritmen er $\\Theta(n^2)$ i alle tilfeller." },
      { t: "Kjøretiden er $\\Theta(n \\lg n)$ i beste tilfelle, men både gjennomsnittlig og verste tilfelle er $\\Theta(n^2)$." },
      { t: "Kjøretiden er $\\Theta(n \\lg n)$ i alle tilfeller." },
      { t: "Kjøretiden er $\\Theta(n)$ i beste tilfelle, gjennomsnittlig $\\Theta(n \\lg n)$, og $\\Theta(n^2)$ i verste tilfelle." },
      { t: "Både beste tilfelle og gjennomsnittlig kjøretid er $\\Theta(n \\lg n)$, mens verste tilfelle er $\\Theta(n^2)$." }
    ]
  },
  {
    id: "o5-15", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 15, year: 2026, term: "øving 5", support: false,
    title: "Stabilitet og optimalitet for sortering med søketre", source: SRC_O5,
    text: ["Hva er sant om sorteringsalgoritmen i forrige oppgave (sett inn i et binært søketre, og skriv ut med Inorder-Tree-Walk)?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Hvis alle elementene er like, vil algoritmen ha kjøretid $\\mathcal{O}(n)$, siden tabellen allerede er sortert." },
      { t: "Sorteringsalgoritmen er stabil, dersom du setter inn tallene i samme rekkefølge som de var i den opprinnelige tabellen." },
      { t: "Sorteringsalgoritmen er asymptotisk optimal i verste tilfelle for sammenligningsbasert sortering." }
    ]
  },
  {
    id: "o5-21", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "5", oppg: 21, year: 2026, term: "øving 5", support: false,
    title: "Forhold i binærtrær", source: SRC_O5,
    text: ["Hvilke av følgende påstander stemmer for alle binærtrær med n noder?"],
    note: "Flere svar kan være riktige. Oppgaven er vanskelig.",
    options: [
      { t: "Et komplett binærtre har høyde $\\Theta(\\lg n)$." },
      { t: "Hvis det er flere løvnoder enn det er interne noder i et binærtre, er høyden på treet $\\Theta(\\lg n)$." },
      { t: "Hvis antall interne noder med to barn er $k$ og antall løvnoder er $\\ell$, så er $k + 1 = \\ell$." },
      { t: "Hvis antall løvnoder er $\\mathcal{O}(1)$, er høyden på treet $\\Theta(n)$." },
      { t: "Et komplett binærtre har $\\lfloor n/2 \\rfloor$ interne noder." },
      { t: "Et komplett binærtre (alle interne noder har to barn, og alle løvnoder er på samme nivå) har $\\lfloor n/2 \\rfloor$ løvnoder." },
      { t: "Hvis antall interne noder med kun ett barn er $\\Theta(n)$, er høyden på treet $\\Theta(n)$." }
    ]
  },
  {
    id: "o5-22", lecture: 5, theme: 6, practice: true, ovNo: "5", oppg: 22, year: 2026, term: "øving 5", support: false,
    title: "Høyde når nodene har mange barn", source: SRC_O5,
    text: ["Du synes høyden på binære trær er for stor, så du ser om du kan minske høyden ved å la noder ha flere enn to barnenoder. Hva er den minste høyden som er mulig på et rotfast tre med n ≫ 1 noder der hver node kan ha opptil 2048 barnenoder?"],
    options: [{ t: "$\\Theta(\\lg n)$" }, { t: "$\\Theta(\\lg \\lg n)$" }, { t: "$\\Theta(1)$" }]
  },
  {
    id: "o4-21", lecture: 5, theme: 6, practice: true, multi: true, ovNo: "4", oppg: 21, year: 2026, term: "øving 4", support: false,
    title: "Datastruktur for innsetting, maksimum og fjerning", source: SRC_O4,
    text: ["Med Select-prosedyren kan man finne det k-ende største elementet i lineær tid. Men ofte trenger man bare maksimum. Vi ønsker en datastruktur med tre operasjoner: sette inn en ny verdi, hente ut maksimumsverdien og fjerne maksimumsverdien. Klarer du å lage en datastruktur der to av disse tre operasjonene er sublineære, $o(n)$? Hva med alle tre?"],
    note: "Flere svar kan være riktige. Alternativene er laget for denne siden, etter løsningsforslaget lf-04.",
    ownOptions: true,
    options: [
      { t: "Med en sortert tabell er to av operasjonene sublineære: maksimum og fjerning av maksimum er $\\mathcal{O}(1)$. Innsetting tar $\\Theta(n)$." },
      { t: "Med en maks-heap er alle tre operasjonene sublineære: innsetting og fjerning av maksimum tar $\\mathcal{O}(\\lg n)$, og maksimum tar $\\mathcal{O}(1)$." },
      { t: "Det er umulig å få to sublineære operasjoner." },
      { t: "Med en usortert tabell er innsetting og fjerning av maksimum begge sublineære." }
    ]
  },
  {
    id: "o4-22", lecture: 5, theme: 6, practice: true, ovNo: "4", oppg: 22, year: 2026, term: "øving 4", support: false,
    title: "Kan alle tre operasjonene være O(1)?", source: SRC_O4,
    text: ["Er det mulig å finne en datastruktur som den i forrige oppgave, der alle tre operasjonene har kjøretid $\\mathcal{O}(1)$ i verste tilfelle? Hvorfor eller hvorfor ikke?"],
    note: "Alternativene er laget for denne siden, etter løsningsforslaget lf-04.",
    ownOptions: true,
    options: [
      { t: "Ja, en maks-heap har $\\mathcal{O}(1)$ for alle tre operasjonene." },
      { t: "Ja, en sortert tabell har $\\mathcal{O}(1)$ for alle tre operasjonene." },
      { t: "Nei: da kunne vi sortert n tall i $\\mathcal{O}(n)$ tid, og det er umulig for sammenligningsbasert sortering." }
    ]
  }
];
