// Migrert fra TDT4120-artifacten (08-ekstra-eksamenskort.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { SRC_22D, SRC_23A, SRC_23D, SRC_24A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";

// Ekstra eksamenskort fra løsningsforslagene 2022 des., 2024 aug., 2025 des. og 2026 aug.
// Oppgavetekst og fasit er hentet fra Drive. Svaralternativene er laget for kortet (ikke fra eksamen).
// Oppgaver som krever en figur som ikke finnes i teksten, er utelatt.

export const EXAM_CARDS_PART_9 = [
  {
    id: "e22d-12", lecture: 12, theme: 3, year: 2022, term: "19. desember 2022", oppg: 12,
    title: "Heltallsteoremet", source: SRC_22D,
    text: ["Hva sier heltallsteoremet (the integrality theorem)? Forklar kort med egne ord."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Med heltallskapasiteter finnes en maks-flyt der alle flytverdiene er heltall.", ok: true },
      { t: "Med heltallskapasiteter er alle flytverdiene i enhver flyt heltall.", ok: false },
      { t: "Maks-flyten er alltid mindre enn summen av kapasitetene.", ok: false },
      { t: "Maks-flyten er alltid lik den minste kapasiteten i nettet.", ok: false }
    ],
    steps: [
      "Heltallsteoremet: med heltallskapasiteter er maks-flyten funnet av Ford-Fulkerson heltallig, og [[green:alle flytverdiene og |f| er heltall]].",
      "Grunnen er at hver forøkende sti har en flaskehals som er et heltall, og vi øker med heltall hver gang."
    ],
    thinking: ["Hva er det minste steget vi kan øke flyten med i en forøkende sti?"],
    traps: [
      { t: "Alle flyter i enhver flyt", why: "Teoremet gjelder for maks-flyten som Ford-Fulkerson finner, ikke for enhver flyt. Det finnes ikke-heltallige flyter med samme verdi." }
    ],
    answer: "[[green:Med heltallskapasiteter er flyten Ford-Fulkerson finner heltallig: f(u, v) er heltall på hver kant, og |f| er heltall.]]"
  },
  {
    id: "e22d-13", lecture: 12, theme: 2, year: 2022, term: "19. desember 2022", oppg: 13,
    title: "Restkapasitet", source: SRC_22D,
    text: ["Hva er restkapasitet (residual capacity), og hvordan regner man den ut? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "cf(u, v) = c(u, v) − f(u, v), og cf(v, u) = f(u, v).", ok: true },
      { t: "cf(u, v) = c(u, v) + f(u, v) for alle kanter.", ok: false },
      { t: "cf(u, v) = f(u, v) for alle kanter.", ok: false },
      { t: "cf(u, v) = c(u, v) for alle kanter, uavhengig av flyten.", ok: false }
    ],
    steps: [
      "For en kant (u, v) er [[green:cf(u, v) = c(u, v) − f(u, v)]] hvor mye vi fortsatt kan sende framover.",
      "cf(v, u) = f(u, v) er hvor mye vi kan oppheve, ved å sende flyten tilbake fra u til v.",
      "Restnettet er grafen med disse restkapasitetene."
    ],
    thinking: ["Hvor mye flyt går allerede fra u til v, og hvor mye er det mulig å øke?"],
    traps: [
      { t: "cf(u, v) = c(u, v)", why: "Det tar ikke hensyn til flyten som allerede er sendt, så vi kan ikke sende mer enn kapasiteten minus flyten." }
    ],
    answer: "[[green:cf(u, v) = c(u, v) − f(u, v), og cf(v, u) = f(u, v).]]"
  },
  {
    id: "e25d-8", lecture: 12, theme: 2, year: 2025, term: "15. desember 2025", oppg: 8,
    title: "Restkapasitet: hva mangler i definisjonen?", source: SRC_25D,
    text: ["Dette er definisjonen av restkapasiteten cf(u, v) i et flytnett med flyt f: cf(u, v) = c(u, v) − f(u, v) hvis (u, v) ∈ E, f(v, u) hvis (v, u) ∈ E, og 0 ellers.", "Hva er det som mangler? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "En forklaring av de to tilfellene: vi kan øke flyten på (u, v) opp til c(u, v), eller oppheve flyten f(v, u) ved å sende den tilbake.", ok: true },
      { t: "Grunntilfellet, der cf(u, v) = ∞ når det ikke finnes noen kant.", ok: false },
      { t: "At restkapasiteten alltid må være større enn null.", ok: false },
      { t: "En tredje case der cf(u, v) = c(u, v).", ok: false }
    ],
    steps: [
      "Første tilfelle: vi kan øke flyten fra f(u, v) til c(u, v) langs kanten (u, v).",
      "Andre tilfelle: vi kan oppheve flyten f(v, u) ved å sende den tilbake fra u til v.",
      "Det er disse to mulighetene definisjonen beskriver. [[green:Det som mangler, er forklaringen av hvorfor vi kan gjøre begge deler.]]"
    ],
    thinking: ["Hva betyr det at det går flyt i kanten (v, u), og hva kan vi gjøre med den?"],
    traps: [
      { t: "Grunntilfellet", why: "Grunntilfellet står allerede, med 0 når det ikke finnes noen kant. Det som mangler, er forklaringen av de to tilfellene." }
    ],
    answer: "[[green:Forklaringen av de to tilfellene: vi kan øke flyten langs (u, v), eller oppheve flyten f(v, u).]]"
  },
  {
    id: "e22d-17", lecture: 12, theme: 4, year: 2022, term: "19. desember 2022", oppg: 17,
    title: "Ford-Fulkerson med Dijkstra eller Transitive-Closure", source: SRC_22D,
    text: ["Din venn Gløgsund har laget to versjoner av Ford-Fulkerson-metoden, der hun bruker henholdsvis Dijkstra og Transitive-Closure til å finne forøkende stier. Hvilke av disse to metodene vil garantert finne maks-flyt i polynomisk tid? Forklar kort. Anta at w(u, v) = 1 for alle kanter i restnettet, og at hun vedlikeholder en Π-tabell for å finne de faktiske stiene."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Dijkstra. Den finner korteste forøkende sti, så antall iterasjoner blir polynomisk, som i Edmonds-Karp.", ok: true },
      { t: "Transitive-Closure, fordi den finner alle stier.", ok: false },
      { t: "Begge, fordi restnettet alltid har polynomisk størrelse.", ok: false },
      { t: "Ingen av dem, fordi Ford-Fulkerson alltid er eksponentiell.", ok: false }
    ],
    steps: [
      "Dijkstra finner korteste forøkende sti. Da gir argumentet for Edmonds-Karp et polynomisk antall iterasjoner.",
      "Transitive-Closure finner ikke nødvendigvis korteste stier. Derfor kan vi ende med et eksponentielt antall iterasjoner.",
      "Argumentet for polynomisk tid i Edmonds-Karp bryter sammen for Transitive-Closure, så [[green:bare Dijkstra-versjonen er garantert polynomisk]]."
    ],
    thinking: ["Hvilken egenskap ved den forøkende stien er det som gir det polynomiske antallet iterasjoner?"],
    traps: [
      { t: "Transitive-Closure", why: "Den finner om det finnes en sti, men ikke den korteste. Det er den korteste stien som gir polynomisk antall iterasjoner." }
    ],
    answer: "[[green:Dijkstra-versjonen.]] Den finner korteste forøkende sti, og da gjelder argumentet fra Edmonds-Karp."
  },
  {
    id: "e22d-20", lecture: 12, theme: 5, year: 2022, term: "19. desember 2022", oppg: 20,
    title: "Kongens mur med minimalt snitt", source: SRC_22D,
    text: ["Et kongerike består av flere regioner. Kongen vil bygge en mur som går rundt én eller flere av regionene, inkludert den som inneholder det kongelige slottet. Byggekostnadene varierer med terrenget, og kongen vil ha den billigste løsningen. Hvordan vil du gå frem? Du kan anta at muren følger regiongrenser."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Lag en graf der hver region og utlandet er en node, og hver grense er en kant med kapasitet lik byggekostnaden. Finn minimalt snitt mellom slottet og utlandet med Edmonds-Karp.", ok: true },
      { t: "Finn den billigste sykelen i regiongrafen, uten å bry seg om hvor slottet er.", ok: false },
      { t: "Sorter grensene etter kostnad, og bygg muren med de billigste først.", ok: false },
      { t: "Bruk Prim på regiongrafen.", ok: false }
    ],
    steps: [
      "Lag en graf der hver region, og også utlandet, er en node. Hver grense er en kant, med kapasitet lik kostnaden for å bygge langs grensen.",
      "Et snitt mellom slottet og utlandet svarer til en mur rundt slottet. Kapasiteten til snittet er kostnaden for muren.",
      "Hvis muren skal omslutte flere regioner, legg til en superkilde med kanter av uendelig kapasitet til disse regionene, slik at de havner på kilde-siden av snittet.",
      "Finn minimalt snitt med maks-flyt, for eksempel Edmonds-Karp. [[green:Det minimale snittet gir den billigste muren.]]"
    ],
    thinking: ["Hva svarer et snitt mellom slottet og utlandet til, i kongerikene?"],
    traps: [
      { t: "Billigste sykel", why: "Sykelen må også omslutte slottet. Den billigste sykelen uten hensyn til slottet kan ligge et annet sted." }
    ],
    answer: "[[green:Lag en graf med regioner som noder og grenser som kanter. Finn minimalt snitt mellom slottet og utlandet med maks-flyt.]]"
  },
  {
    id: "e22d-10", lecture: 10, theme: 5, year: 2022, term: "19. desember 2022", oppg: 10,
    title: "Bellman-Ford med tidlig stopp", source: SRC_22D,
    text: ["Anta at du legger inn en sjekk i Bellman-Ford som avslutter algoritmen dersom ingen avstandsestimater endrer seg i løpet av en iterasjon. Hva blir den totale kjøretiden i beste tilfelle, om du antar at det finnes stier fra startnoden til alle andre? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Θ(E). To iterasjoner er nok i beste tilfelle: den første setter avstandene, og den andre finner ingen endring. Da blir kjøretiden Θ(V + E), som er Θ(E) når alle nodene kan nås.", ok: true },
      { t: "Θ(VE), som i den vanlige versjonen.", ok: false },
      { t: "Θ(V), fordi det er én iterasjon per node.", ok: false },
      { t: "Θ(E lg V), som for Dijkstra.", ok: false }
    ],
    steps: [
      "Hver iterasjon relaxer alle kantene én gang, så én iterasjon koster Θ(E).",
      "Første iterasjon setter avstandene riktig. Andre iterasjon endrer ingenting, og da stopper algoritmen. Det blir to iterasjoner, og det er fortsatt Θ(E).",
      "Initialiseringen koster Θ(V), så totalt blir det Θ(V + E). [[green:Siden alle nodene kan nås, er E ≥ V − 1, så det blir Θ(E).]]"
    ],
    thinking: ["Hvor mange iterasjoner trenger vi i beste tilfelle, og hvor mye koster én iterasjon?"],
    traps: [
      { t: "Θ(VE)", why: "Det er verste tilfelle uten tidlig stopp, med |V| − 1 iterasjoner. I beste tilfelle er det to iterasjoner." }
    ],
    answer: "[[green:Θ(E).]] I beste tilfelle er to iterasjoner nok, og det blir Θ(V + E), som er Θ(E) når alle nodene kan nås."
  },
  {
    id: "e25d-7", lecture: 9, theme: 1, year: 2025, term: "15. desember 2025", oppg: 7,
    title: "Path compression i disjunkte mengder", source: SRC_25D,
    text: ["I skog-implementasjonen av disjunkte mengder (disjoint-set forests), som brukt blant annet i Kruskal, hva skjer med foreldrepekerne når man bruker Find-Set?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Alle foreldrepekerne langs stien opp til roten peker direkte på roten etterpå (path compression).", ok: true },
      { t: "Ingen pekere endres. Bare rangen øker.", ok: false },
      { t: "Roten peker på den nye noden.", ok: false },
      { t: "Alle nodene i mengden får rang 0.", ok: false }
    ],
    steps: [
      "Find-Set går oppover fra noden til roten.",
      "Alle nodene på stien får [[green:forelderpekeren sin endret til roten]]. Det er path compression.",
      "Neste søk på en av disse nodene blir da kortere."
    ],
    thinking: ["Hva skjer med nodene på veien opp, og hvorfor blir neste søk raskere?"],
    traps: [
      { t: "Bare rangen øker", why: "Rang endres ved union, ikke ved find. Find-Set endrer pekerne på stien." }
    ],
    answer: "[[green:Alle foreldrepekerne langs stien opp til roten flyttes til å peke direkte på roten.]]"
  },
  {
    id: "e26a-16", lecture: 9, theme: 4, year: 2026, term: "3. august 2026", oppg: 16,
    title: "Prim med key + w i stedet for w", source: SRC_26A,
    text: ["Visdal vil finne spenntrær i en sammenhengende, urettet graf med positive kantvekter. Han prøver å implementere Prims algoritme (MST-Prim), men der algoritmen sammenligner eller tilordner w(u, v), skriver han u.key + w(u, v) i stedet. Beskriv hva denne modifiserte algoritmen produserer. Utgjør mengden av kanter på formen (v, v.π) fortsatt et spenntre? Er det i så fall alltid et minimalt spenntre? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Det blir Dijkstra. Kantene (v, v.π) danner et spenntre, men ikke nødvendigvis et minimalt spenntre.", ok: true },
      { t: "Det blir et minimalt spenntre, fordi key + w er det samme som w.", ok: false },
      { t: "Det blir ikke et spenntre, fordi kantene danner en sykel.", ok: false },
      { t: "Det blir Kruskal.", ok: false }
    ],
    steps: [
      "Når vi bytter w(u, v) med u.key + w(u, v), får vi en prioritet som er summen av avstanden til treet og kanten. Det er [[green:Dijkstra]].",
      "Kantene (v, v.π) danner et spenntre, fordi hver node får én forelder i treet og ingen sykler oppstår.",
      "Men Dijkstra minimerer avstanden fra startnoden, ikke vekten av kantene. Treet er derfor [[green:ikke nødvendigvis et minimalt spenntre]]."
    ],
    thinking: ["Minimerer Prim summen av kantene, eller noe annet? Hva minimerer Dijkstra?"],
    traps: [
      { t: "Minimalt spenntre", why: "key + w er ikke det samme som w. Summen av avstander er ikke det samme som summen av kantevekter." }
    ],
    answer: "[[green:Det blir Dijkstra.]] Kantene (v, v.π) gir et spenntre, men ikke nødvendigvis et minimalt spenntre."
  },
  {
    id: "e24a-15", lecture: 11, theme: 5, year: 2024, term: "5. august 2024", oppg: 15,
    title: "Transitiv lukking som teller stier", source: SRC_24A,
    text: ["I Transitive-Closure angir tij om det finnes en sti fra i til j. Anta nå at den rettede grafen er asyklisk. Hvordan kan du endre algoritmen slik at tij blir antall stier fra i til j? Du kan eventuelt beskrive løsningen som en endring av Floyd-Warshall."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "I iterasjon k: t[i][j] = t[i][j] + t[i][k] · t[k][j]. Stiene som går via k blir tik · tkj.", ok: true },
      { t: "Bruk Floyd-Warshall med min og +, som gir antall stier.", ok: false },
      { t: "Bytt ∨ med ∧ og ∧ med ∨, så teller den stiene.", ok: false },
      { t: "Det går ikke å telle stier med transitiv lukking.", ok: false }
    ],
    steps: [
      "Når vi får lov til å gå via k, teller vi først alle stier som ikke går via k: det er t[i][j].",
      "Deretter teller vi alle stier som går via k: én sti fra i til k og én fra k til j. Det gir t[i][k] · t[k][j].",
      "Siden grafen er asyklisk, deler disse stiene ingen noder, så antallet kombinasjoner blir [[green:t[i][k] · t[k][j] kombinasjoner]]."
    ],
    thinking: ["Hvor mange kombinasjoner av en sti fra i til k og en sti fra k til j finnes?"],
    traps: [
      { t: "Floyd-Warshall med min", why: "min og + gir korteste vei, ikke antall stier." }
    ],
    answer: "[[green:Oppdater t[i][j] til t[i][j] + t[i][k] · t[k][j] i hver iterasjon.]] Grafen er asyklisk, så stiene via k er disjunkte."
  },
  {
    id: "e26a-11", lecture: 12, theme: 3, year: 2026, term: "3. august 2026", oppg: 11,
    title: "Heltall i flyt og maks-flyt", source: SRC_26A,
    text: ["Gløgsund, Klokland og Flinckenhagen diskuterer flyt. De er enige om at i et flytnett med heltallskapasiteter vil den største mulige flytverdien være et heltall. Men Gløgsund mener også at flyten i alle kantene da må være heltall. Klokland mener at det stemmer for løsninger funnet med Ford-Fulkerson, men at det kan finnes andre optimale løsninger der noen av kantene ikke har heltallsflyt. Flinckenhagen mener også at det kan finnes optimale løsninger med ikke-heltallige kanter, men at Ford-Fulkerson også kan ende opp med noen av disse. Hvem har rett? Gi en kort, intuitiv forklaring."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Klokland har rett: Ford-Fulkerson gir heltallige kanter, men det kan finnes andre optimale løsninger der noen kanter ikke er heltallige.", ok: true },
      { t: "Gløgsund har rett: alle kanter må ha heltallsflyt i enhver optimal løsning.", ok: false },
      { t: "Flinckenhagen har rett: Ford-Fulkerson kan gi ikke-heltallige kanter.", ok: false },
      { t: "Ingen av dem har rett.", ok: false }
    ],
    steps: [
      "Heltallsteoremet sier at Ford-Fulkerson gir en heltallig flyt, så Ford-Fulkerson gir heltallige kanter.",
      "Men det finnes flere optimale flyter, og noen av dem kan ha ikke-heltallige kanter. [[green:Klokland har rett.]]",
      "Gløgsund tar feil, siden kravet bare gjelder for løsningen Ford-Fulkerson finner. Flinckenhagen tar feil om Ford-Fulkerson."
    ],
    thinking: ["Hva sier heltallsteoremet om løsningene som Ford-Fulkerson finner?"],
    traps: [
      { t: "Gløgsund", why: "Heltallighet for alle optimale løsninger følger ikke av teoremet. Det gjelder bare for løsningen Ford-Fulkerson finner." }
    ],
    answer: "[[green:Klokland har rett.]] Ford-Fulkerson gir heltallige kanter, men andre optimale flyter kan ha ikke-heltallige kanter."
  },
  {
    id: "e26a-12", lecture: 13, theme: 7, year: 2026, term: "3. august 2026", oppg: 12,
    title: "NP-hard og NP-komplett", source: SRC_26A,
    text: ["Hva er forskjellen mellom NP-hardhet og NP-kompletthet? Forklar kort. Du kan anta at det her bare er snakk om beslutningsproblemer."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "NP-komplette problemer er også i NP. NP-harde problemer trenger ikke å være det.", ok: true },
      { t: "NP-harde problemer er alltid i NP, men NP-komplette problemer er ikke det.", ok: false },
      { t: "Det er ingen forskjell for beslutningsproblemer.", ok: false },
      { t: "NP-komplette problemer kan løses i polynomisk tid, men NP-harde ikke.", ok: false }
    ],
    steps: [
      "NP-hard: alle problemer i NP kan reduseres til problemet i polynomisk tid.",
      "NP-komplett: NP-hard, og [[green:problemet er i NP selv]].",
      "Så forskjellen er at NP-komplette problemer også må være i NP. Det trenger ikke NP-harde problemer å være."
    ],
    thinking: ["Hva må et NP-hardt problem ha i tillegg, for å være NP-komplett?"],
    traps: [
      { t: "NP-harde i NP", why: "Det er omvendt. NP-harde problemer trenger ikke å ligge i NP. NP-komplette må være der." }
    ],
    answer: "[[green:NP-komplette problemer er også i NP. NP-harde problemer trenger ikke være det.]]"
  },
  {
    id: "e24a-9", lecture: 13, theme: 3, year: 2024, term: "5. august 2024", oppg: 9,
    title: "Binær ryggsekk er ikke polynomisk", source: SRC_24A,
    text: ["Løsningen på det binære ryggsekkproblemet (0-1 knapsack) har kjøretid Θ(nW), der n er antall gjenstander og W er kapasiteten til ryggsekken. Er dette en polynomisk algoritme? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Nei: W kan være eksponentielt stor i forhold til antall bits i input.", ok: true },
      { t: "Ja: n · W er polynomisk i n og W, så det er polynomisk.", ok: false },
      { t: "Ja, fordi det er dynamisk programmering.", ok: false },
      { t: "Nei, fordi n kan være stor.", ok: false }
    ],
    steps: [
      "Kjøretiden er polynomisk i n og i tallet W.",
      "Men input-størrelsen måles i antall bits. W trenger bare lg W bits, så W kan vokse eksponentielt i forhold til input.",
      "Derfor er [[green:nei, algoritmen er ikke polynomisk]]. Den er pseudopolynomisk."
    ],
    thinking: ["Hvor mange bits trenger vi for å skrive ned tallet W?"],
    traps: [
      { t: "Ja, n · W", why: "Polynomisk i tallverdiene er ikke det samme som polynomisk i input-størrelsen, som er antall bits." }
    ],
    answer: "[[green:Nei.]] W kan være eksponentielt stor i forhold til antall bits, så algoritmen er pseudopolynomisk, ikke polynomisk."
  }
];

// Forelesning 12: nye eksamenskort fra eksamen 5. august 2024 og 10. august 2023 (oppgavetekst og løsningsforslag fra Drive).
// Svaralternativene er laget for kortet (ikke hentet fra eksamen), derfor står note på hvert kort.
export const EXAM_CARDS_PART_10 = [
  {
    id: "e24a-12", lecture: 12, theme: 1, year: 2024, term: "5. august 2024", oppg: 12,
    title: "Antiparallelle kanter", source: SRC_24A,
    text: ["I pensumdefinisjonen av flytnett (flow networks) tillates ikke antiparallelle kanter, altså at vi har en kant både fra v1 til v2 og fra v2 til v1. Dersom vi likevel har slike kanter, hvordan kan vi håndtere det?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Vi setter inn en ny node v′ på én av kantene: (v1, v′) og (v′, v2) får samme kapasitet som (v1, v2).", ok: true },
      { t: "Vi sletter begge kantene, fordi flytnettet ikke kan ha antiparallelle kanter.", ok: false },
      { t: "Vi slår sammen de to kantene til én med kapasitet lik summen av de to kapasitetene.", ok: false },
      { t: "Vi legger til en kant med kapasitet 0 mellom v1 og v2 for å gjøre grafen symmetrisk.", ok: false }
    ],
    steps: [
      "Pensum tillater ikke to kanter som går begge veier. Men vi kan fjerne problemet uten å endre svaret.",
      "Vi splitter den ene kanten med en ny node v′. De to nye kantene (v1, v′) og (v′, v2) får samme kapasitet som den gamle kanten.",
      "[[green:Det gir et ekvivalent nettverk uten antiparallelle kanter.]]"
    ],
    thinking: ["Hvordan kan du sette en ny node inn på en kant, uten å endre hvor mye flyt som kan gå?"],
    traps: [
      { t: "Slå sammen kantene", why: "Da kan vi sende mer enn nettverket tillater. Med to kanter på 1 enhet hver, begge veier, er maks-flyten 1. Slått sammen blir den 2." }
    ],
    answer: "[[green:Sett inn en ny node på én av kantene, med samme kapasitet på de to nye kantene.]]"
  },
  {
    id: "e23a-14", lecture: 12, theme: 1, year: 2023, term: "10. august 2023", oppg: 14,
    title: "Hvor stor begrensning er antiparallelle kanter?", source: SRC_23A,
    text: ["Flytnett (flow networks) kan defineres på litt forskjellige vis, men i versjonen i pensum tillates ikke antiparallelle kanter (dvs., at man både har en kant fra u til v og en kant fra v til u). Hvor stor begrensning er dette? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Ingen egentlig begrensning: vi kan splitte én av kantene i hvert par med en ny node, og få et ekvivalent nettverk.", ok: true },
      { t: "Stor begrensning: maks-flyten blir alltid mindre uten antiparallelle kanter.", ok: false },
      { t: "Stor begrensning: restnettet kan ikke defineres uten antiparallelle kanter.", ok: false },
      { t: "Begrensningen gjelder bare når kapasitetene er heltall.", ok: false }
    ],
    steps: [
      "Har vi et par antiparallelle kanter, kan vi splitte den ene med en ny node.",
      "Den nye noden gir to kanter med samme kapasitet som den gamle, og flyten kan bli den samme.",
      "[[green:Det er ingen egentlig begrensning.]]"
    ],
    thinking: ["Kan vi alltid få samme flyt etter å ha satt inn en ny node?"],
    traps: [
      { t: "Stor begrensning", why: "Vi kan alltid splitte kantene, så maks-flyten endres ikke. Begrensningen er liten." }
    ],
    answer: "[[green:Ingen egentlig begrensning: splitt én av kantene i hvert par med en ny node.]]"
  },
  {
    id: "e23a-17", lecture: 12, theme: 6, year: 2023, term: "10. august 2023", oppg: 17,
    title: "Fordele ansatte på prosjekter som flyt", source: SRC_23A,
    text: ["Et byggefirma har flere store oppdrag og skal fordele sine ansatte på disse. Hvert prosjekt har et sett med roller (tømrer, elektriker, rørlegger, etc.) og et antall som trengs av hver av disse. Hver ansatt er kompetent til å fylle én eller flere slike roller, men kan maksimalt delta i ett prosjekt, og fyller da nøyaktig én rolle. For å holde reiseavstandene nede kan hver ansatt bare bli tilordnet et prosjekt innenfor en gitt avstand fra hjemstedet.", "Hvordan ville du ha funnet en gyldig fordeling?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Lag et flytnett: kilde til hver ansatt (kapasitet 1), ansatt til rolle i prosjekt der vedkommende kan delta (kapasitet 1), rolle til prosjekt (kapasitet lik antall som trengs), prosjekt til sluk (ubegrenset). Løs maks-flyt.", ok: true },
      { t: "Sorter de ansatte etter avstand, og gi hver ansatt det nærmeste ledige prosjektet.", ok: false },
      { t: "Bruk Bellman-Ford fra hver ansatt for å finne korteste vei til prosjektene.", ok: false },
      { t: "Gjør en tilfeldig tildeling, og test alle kombinasjoner.", ok: false }
    ],
    steps: [
      "Dette er et flytproblem: ansatte, roller i prosjektene og prosjektene er noder.",
      "Kilden får kant til hver ansatt med kapasitet 1, fordi hver ansatt bare kan fylle én rolle.",
      "Ansatt til rolle i prosjekt har kapasitet 1 når den ansatte er kompetent og innenfor avstanden. Rolle til prosjekt har kapasitet lik antall som trengs, og prosjekt til sluk har ubegrenset kapasitet.",
      "[[green:Maks-flyt gir fordelingen. Heltallsteoremet gir at hver ansatt får 0 eller 1 enhet.]]"
    ],
    thinking: ["Hvilke kapasiteter må være 1, og hvilke må være lik antall som trengs?"],
    traps: [
      { t: "Grådig tildeling", why: "Den nærmeste ledige jobben kan ta en ansatt som trengs et annet sted. Da kan et prosjekt bli stående uten nok folk, selv om en gyldig fordeling finnes." }
    ],
    answer: "[[green:Løs som maks-flyt: ansatte, roller og prosjekter som noder, med kapasitet 1 på ansatte, antall som trengs på roller, og ubegrenset til sluk.]]"
  },
  {
    id: "e23d-6", lecture: 12, theme: 4, year: 2023, term: "12. desember 2023", oppg: 6,
    title: "Edmonds-Karp på et nett med gitt flyt", source: SRC_23D,
    text: ["Hvilke forøkende stier vil Edmonds-Karp finne i flytnettet i figur 2? Utfør Edmonds-Karp uten å starte fra null flyt, altså fra flyten som er gitt i figuren. Oppgi stiene som sekvenser av noder, én sti per linje, i den rekkefølgen de finnes.", "Kilden er 4 og sluket er 6. Flyt/kapasitet per kant: 4→1 7/7, 4→5 1/3, 4→7 2/5, 4→8 3/3, 1→2 5/9, 1→5 2/8, 2→3 5/5, 3→5 2/9, 3→6 3/6, 5→6 5/5, 7→8 2/4, 8→6 2/2, 8→9 3/5, 9→6 3/7."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "4, 5, 3, 6 og deretter 4, 7, 8, 9, 6.", ok: true },
      { t: "4, 5, 6 og deretter 4, 7, 8, 9, 6.", ok: false },
      { t: "4, 1, 2, 3, 6 og deretter 4, 7, 8, 9, 6.", ok: false },
      { t: "Bare 4, 7, 8, 9, 6, fordi den er den eneste som ikke bruker en baklengs kant.", ok: false }
    ],
    steps: [
      "Runde 1: den korteste stien i restnettet er 4 → 5 → 3 → 6. Kanten 4→5 har restkapasitet 3 − 1 = 2. Kanten 5→3 er baklengs på 3→5, som har flyt 2, så restkapasiteten er 2. Kanten 3→6 har restkapasitet 6 − 3 = 3. [[green:Flaskehalsen er 2.]]",
      "Etter runde 1 har 4→5 flyt 3, 3→5 har flyt 0 og 3→6 har flyt 5.",
      "Runde 2: stien 4 → 7 → 8 → 9 → 6 har restkapasiteter 3, 2, 2 og 4. [[green:Flaskehalsen er 2.]] Etter runde 2 finnes ingen forøkende sti til."
    ],
    thinking: ["Hvilken sti er kortest i antall kanter i restnettet, og må stien bruke en baklengs kant?"],
    traps: [
      { t: "Bare den siste stien", why: "Første sti bruker den baklengs kanten 5→3, som opphever flyten 3→5. Den må med, ellers mangler første runde." },
      { t: "Stien 4, 5, 6", why: "Kanten 5→6 er full (5/5), så den har ingen restkapasitet." }
    ],
    answer: "[[green:4, 5, 3, 6 og deretter 4, 7, 8, 9, 6.]] Den første stien har flaskehals 2, og den andre også."
  },
  {
    id: "e25d-17", lecture: 12, theme: 4, year: 2025, term: "15. desember 2025", oppg: 17,
    title: "Én iterasjon av Edmonds-Karp", source: SRC_25D,
    text: ["Figur 2 viser et flytnett med flyt. Utfør én iterasjon av Edmonds-Karp for å finne en forøkende sti. Oppgi nodene i den resulterende stien, i rekkefølge. Forklar kort.", "Flyt/kapasitet i figuren (det som trengs for svaret): s→1 2/2, s→2 0/2, s→3 1/1, s→4 1/1, 1→5 2/2, 5→2 1/1, 2→6 1/3, 6→3 0/2, 3→7 1/3, 4→8 1/3, 5→t 1/2, 6→t 1/1, 7→t 1/2, 8→t 1/3. Kantene som ikke er nevnt, påvirker ikke svaret."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "s, 2, 5, t", ok: true },
      { t: "s, 1, 5, t", ok: false },
      { t: "s, 3, 7, t", ok: false },
      { t: "s, 2, 6, 3, 7, t", ok: false }
    ],
    steps: [
      "Edmonds-Karp bruker den korteste stien i antall kanter i restnettet. Kantene s→1, s→3 og s→4 er mettet (2/2, 1/1, 1/1), så de kan ikke brukes.",
      "Stien s → 2 → 5 → t har lengde 3. Kanten s→2 har restkapasitet 2 (0/2). Kanten 2→5 er baklengs på 5→2, som har flyt 1, så restkapasiteten er 1. Kanten 5→t har restkapasitet 1 (1/2).",
      "[[green:Stien er s, 2, 5, t, med flaskehals 1.]] Stien s, 2, 6, 3, 7, t er også mulig, men den er lengre."
    ],
    thinking: ["Hvilke kanter fra s har restkapasitet, og hvilken av dem fører raskest til t?"],
    traps: [
      { t: "Glemt baklengs kant", why: "Kanten 5→2 har flyt, så vi kan gå 2→5 baklengs. Glemmer man den, ender man med lengre stier som s, 2, 6, 3, 7, t." }
    ],
    answer: "[[green:s, 2, 5, t]] Edmonds-Karp velger den korteste stien, og den baklengs kanten 5→2 er med."
  }
];

