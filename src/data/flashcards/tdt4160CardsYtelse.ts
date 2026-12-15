// TDT4160: kort om ytelse, datamaskintyper, de sju store idéene og hva som ligger under overflaten.
// Kildene er forelesning F1, læringsmålene for 2026, læreboka (kap. 1) og eksamensoppgavene.
import type { TdtCard } from "./tdt4160Cards.ts";

const CPU = { topic: "Introduksjon og ytelse", subtopic: "CPU-tid og speedup" } as const;
const TYPER = { topic: "Introduksjon og ytelse", subtopic: "Datamaskintyper og de 7 store ideene" } as const;
const OVER = { topic: "Introduksjon og ytelse", subtopic: "Under overflaten" } as const;
const PARA = { topic: "Introduksjon og ytelse", subtopic: "Parallelle datamaskiner og ytelse" } as const;

export const tdt4160CardsYtelse: TdtCard[] = [
  // ---- CPU-tid og speedup ------------------------------------------------------------------------------
  {
    slug: "tdt4160-cpu-tid-formel", ...CPU,
    question: "Hva er formelen for CPU-tid, og hva betyr hver faktor?",
    answer:
      "$\\text{CPU-tid} = \\text{IC} \\cdot \\text{CPI} \\cdot T_{\\text{klokke}}$\n" +
      "- IC: antall instruksjoner som kjøres\n" +
      "- CPI: gjennomsnittlig antall klokkesykluser per instruksjon\n" +
      "- $T_{\\text{klokke}}$: lengden på én klokkesyklus, $T = 1/f$",
    explanation:
      "Programmet kjører IC instruksjoner. Hver instruksjon bruker CPI sykluser i snitt, og hver syklus varer $T_{\\text{klokke}}$. " +
      "Formelen er den eneste man trenger for å sammenligne to maskiner på samme program.",
  },
  {
    slug: "tdt4160-cpi-definisjon", ...CPU,
    question: "Hva betyr CPI, og hvorfor brukes et gjennomsnitt?",
    answer: "CPI er gjennomsnittlig antall klokkesykluser per instruksjon (clock cycles per instruction).",
    explanation:
      "Ulike instruksjoner tar ulikt antall sykluser. En lw i en flersykelprosessor tar flere sykluser enn en add, så CPI er et vektet gjennomsnitt over instruksjonsmiksen.",
    distractors: [
      "Antall instruksjoner som fullføres per sekund.",
      "Den høyeste klokkefrekvensen prosessoren kan kjøre på.",
      "Tiden det tar å hente én instruksjon fra minnet.",
    ],
  },
  {
    slug: "tdt4160-cpi-gjennomsnitt", ...CPU,
    question: "Hvordan regnes gjennomsnittlig CPI ut fra instruksjonsmiksen?",
    answer:
      "$\\text{CPI} = \\sum_i f_i \\cdot \\text{CPI}_i$\n" +
      "- $f_i$: andelen av instruksjonstype $i$ i programmet (summen av $f_i$ er 1)\n" +
      "- $\\text{CPI}_i$: antall sykluser som instruksjonstype $i$ bruker",
    explanation:
      "Samme formel brukes for flersykel- og samlebåndsprosessorer. For et samlebånd er ideell CPI 1, og faktisk CPI øker med stall og flush.",
  },
  {
    slug: "tdt4160-klokkeperiode-frekvens", ...CPU,
    question: "En prosessor har klokkefrekvens $f$. Hva er klokkeperioden $T$?",
    answer: "$T = 1/f$",
    explanation: "Frekvens er antall sykluser per sekund. Én syklus varer derfor $1/f$ sekunder.",
    distractors: ["$T = f$", "$T = f^2$", "$T = 2\\pi f$"],
  },
  {
    slug: "tdt4160-cpu-tid-faktorer", ...CPU,
    question: "Hvilke tre faktorer bestemmer CPU-tiden, og hva påvirker hver av dem?",
    answer:
      "- IC (antall instruksjoner): programmet, kompilatoren og instruksjonssettet\n" +
      "- CPI (sykluser per instruksjon): arkitekturen og mikroarkitekturen, for eksempel samlebånd, hurtigbuffer og forgreningsprediksjon\n" +
      "- Klokkeperiode: teknologien og kretsdesignet",
    explanation:
      "Arkitekturvalg påvirker ofte flere faktorer samtidig. Et samlebånd kan øke klokkefrekvensen, men gir flere farer som øker CPI.",
  },
  {
    slug: "tdt4160-cpu-tid-hoy-frekvens", ...CPU,
    question: "Maskin A har høyere klokkefrekvens enn maskin B, men begge kjører samme program. Hvorfor kan B fortsatt være raskere?",
    answer:
      "CPU-tiden er $\\text{IC} \\cdot \\text{CPI} \\cdot T_{\\text{klokke}}$. B kan ha lavere CPI eller færre instruksjoner, " +
      "og da blir produktet mindre selv om klokkeperioden er lengre.",
    explanation:
      "Klokkefrekvens er bare én av tre faktorer. Høy frekvens med høy CPI kan gi lengre CPU-tid enn lav frekvens med lav CPI.",
  },
  {
    slug: "tdt4160-speedup-definisjon", ...CPU,
    question: "Hva er speedup, og hvordan regnes den ut?",
    answer:
      "$\\text{Speedup} = T_{\\text{gammel}} / T_{\\text{ny}}$\n" +
      "Speedup større enn 1 betyr at den nye løsningen er raskere.",
    explanation: "Speedup måler forholdet mellom utførelsestid før og etter en forbedring, for det samme programmet.",
  },
  {
    slug: "tdt4160-kjoretid-gjennomstromning", ...CPU,
    question: "Hva er forskjellen mellom kjøretid og gjennomstrømning (throughput)?",
    answer:
      "- Kjøretid: hvor lang tid én jobb tar fra start til slutt\n" +
      "- Gjennomstrømning: hvor mange jobber som fullføres per tidsenhet",
    explanation:
      "Et samlebånd øker gjennomstrømningen, men gjør ikke den enkelte instruksjonen raskere. Den går fortsatt gjennom alle stegene.",
  },
  {
    slug: "tdt4160-ytelse-effekt-energi", ...CPU,
    question: "Hvordan henger ytelse, effekt og energi sammen?",
    answer:
      "Energi = effekt · tid, og effekt er energi per tidsenhet.\n" +
      "Høyere ytelse krever ofte høyere effekt. Effekt og varme begrenser hvor mye en prosessor kan gjøre, så effekt er like viktig som ytelse.",
    explanation: "Brikken blir varm av effekten, og kjøling setter en øvre grense for klokkefrekvens og ytelse.",
  },
  {
    slug: "tdt4160-prefiks-desimal-binaer", ...CPU,
    question: "Hva er forskjellen mellom desimale og binære prefikser? Gi ett eksempel på hver.",
    answer:
      "- Desimale prefikser er 10-potenser: k = $10^3$, M = $10^6$, G = $10^9$. Eksempel: 1 kB = 1000 byte.\n" +
      "- Binære prefikser er 2-potenser: Ki = $2^{10}$, Mi = $2^{20}$, Gi = $2^{30}$. Eksempel: 1 KiB = 1024 byte.",
    explanation:
      "Minnekapasitet oppgis ofte med binære prefikser (GiB), mens harddisker og nettverk ofte bruker desimale prefikser. Forskjellen blir stor ved GiB.",
  },

  // ---- Datamaskintyper og de 7 store idéene -----------------------------------------------------------
  {
    slug: "tdt4160-datamaskintyper-spekter", ...TYPER,
    question: "Hvilke datamaskintyper nevnes i forelesningen, og hvordan endrer effektforbruket seg mellom dem?",
    answer:
      "Fra venstre mot høyre i spekteret:\n" +
      "- Ultralav effekt: liten brikke med batteri\n" +
      "- Innvevde systemer: for eksempel styringen i en vaskemaskin\n" +
      "- Mobiltelefoner\n" +
      "- Bærbare datamaskiner\n" +
      "- Stasjonære datamaskiner\n" +
      "- Servere\n" +
      "- Datasentre og superdatamaskiner\n" +
      "Effektforbruket øker fra venstre mot høyre.",
    explanation:
      "Alle typene bygges med de samme sju store idéene. Forskjellen ligger i hvilke krav som vektlegges: energi, pris eller ytelse.",
  },
  {
    slug: "tdt4160-sju-store-ideene", ...TYPER,
    question: "Nevn de sju store idéene i datamaskinarkitektur.",
    answer:
      "1. Abstraksjon\n" +
      "2. Gjør det vanlige tilfellet raskt\n" +
      "3. Ytelse gjennom parallellitet\n" +
      "4. Ytelse gjennom samlebånd (pipelining)\n" +
      "5. Ytelse gjennom prediksjon\n" +
      "6. Hierarki av minneenheter\n" +
      "7. Pålitelighet gjennom redundans",
    explanation: "Idéene går igjen i hele kurset: de sju idéene er grunnlaget for alle arkitekturene vi ser på.",
  },
  {
    slug: "tdt4160-gjor-vanlig-raskt", ...TYPER,
    question: "Hva innebærer prinsippet «gjør det vanlige tilfellet raskt», og hvorfor brukes det?",
    answer:
      "Ressurser brukes først på å optimalisere operasjonene som skjer oftest, fordi de bidrar mest til total tid. " +
      "En optimalisering av en sjelden operasjon gir liten samlet gevinst.",
    explanation:
      "Amdahls lov viser hvorfor: hvor mye hele programmet blir raskere, avhenger av hvor stor andel av tiden den forbedrede delen står for.",
  },
  {
    slug: "tdt4160-abstraksjon", ...TYPER,
    question: "Hva er abstraksjon i datamaskinarkitektur, og gi ett eksempel.",
    answer:
      "Abstraksjon skjuler detaljer i et lavere lag, slik at laget over kan brukes uten å kjenne implementasjonen. " +
      "Instruksjonssettet skjuler hvordan mikroarkitekturen er bygd, og operativsystemet skjuler detaljene i maskinvaren.",
    explanation: "Abstraksjon gjør det mulig å utvikle programvare og maskinvare uavhengig av hverandre.",
  },

  // ---- Under overflaten ---------------------------------------------------------------------------------
  {
    slug: "tdt4160-kompilering", ...OVER,
    question: "Beskriv kompilasjonsprosessen fra kildekode til maskinkode.",
    answer:
      "- Høynivåspråk (kildekode) → kompilator → assembly-kode\n" +
      "- Assembler → objektkode (binær maskinkode for hver fil)\n" +
      "- Linker → kobler objektfilene og bibliotekene sammen til ett program\n" +
      "- Loader → legger programmet i minnet før det kjøres",
    explanation: "Assembly er et menneskelesbart språk som er nært instruksjonssettet. Maskinkode er det CPU-en faktisk utfører.",
  },
  {
    slug: "tdt4160-lagret-program", ...OVER,
    question: "Hva er lagret-program-prinsippet, og hvorfor er det viktig?",
    answer:
      "Instruksjoner og data lagres i det samme minnet. CPU-en henter instruksjoner fra minnet og utfører dem i rekkefølge, styrt av programtelleren.",
    explanation: "Programmer kan endres og kjøres på samme maskinvare uten at maskinvaren må bygges om.",
  },
  {
    slug: "tdt4160-fem-hovedkomponenter", ...OVER,
    question: "List de fem hovedkomponentene i en datamaskin og deres funksjon.",
    answer:
      "- Inndata: tar inn data fra omverdenen\n" +
      "- Utdata: sender data til omverdenen\n" +
      "- Minne: lagrer instruksjoner og data\n" +
      "- Kontrollenhet: styrer hva som skal utføres og i hvilken rekkefølge\n" +
      "- Datamaskin (datapath): utfører operasjonene, med ALU og registre",
  },
  {
    slug: "tdt4160-transistor", ...OVER,
    question: "Hva er en transistor, og hvilken rolle spiller den i en integrert krets?",
    answer:
      "En transistor er en spenningsstyrt bryter som slipper strøm gjennom eller stanser den. " +
      "Transistorer kombineres til logiske porter, og de danner både logikk og minneceller i en integrert krets.",
    explanation: "En integrert krets (IC) er mange transistorer og forbindelser på én brikke. Alle datamaskinens kretser bygges av dem.",
  },
  {
    slug: "tdt4160-ic-produksjon", ...OVER,
    question: "Oppsummer de viktigste stegene i produksjonen av en integrert krets.",
    answer:
      "- Silisiumbarre (ingot) kuttes i tynne skiver (wafers)\n" +
      "- Skivene får 20–40 prosesseringssteg som former transistorer og forbindelser i lag\n" +
      "- Hver brikke (die) testes på skiven\n" +
      "- Skiven deles opp i enkeltbrikker (dicing)\n" +
      "- Brikken festes i en pakke, og den ferdige pakken testes",
    explanation: "Andelen brikker som fungerer etter produksjonen kalles utbytte (yield).",
  },
  {
    slug: "tdt4160-operativsystem-oppgaver", ...OVER,
    question: "Hvilke hovedoppgaver har operativsystemet i en datamaskin?",
    answer:
      "- Håndterer I/O-enheter\n" +
      "- Allokerer og frigjør minne, og gir hvert program sitt eget virtuelle adresserom\n" +
      "- Beskytter programmer mot hverandre\n" +
      "- Gir grunnleggende tjenester, som filer og prosesser, til programmene",
  },
  // ---- Parallelle datamaskiner og ytelse ----------------------------------------------------------------
  {
    slug: "tdt4160-benchmark-suites", ...PARA,
    question: "Hva er en testprogramsamling (benchmark suite), og hvorfor brukes den?",
    answer:
      "En samling testprogrammer som skal være representativ for den typiske arbeidslasten til systemet.\n" +
      "Kjøretiden til programmene er det fundamentale ytelsesmålet. Kjente samlinger er SPEC CPU, TPC og MLPerf.",
    explanation: "For å gjøre det vanlige tilfellet raskt må man vite hva det vanlige tilfellet er. Derfor må testprogrammene speile den faktiske bruken.",
  },
  {
    slug: "tdt4160-spenning-frekvens-effekt", ...PARA,
    question: "Hvordan påvirker klokkefrekvens og spenning effektforbruket i en brikke?",
    answer:
      "Dynamisk effektforbruk øker med klokkefrekvensen og med kvadratet av spenningen, altså proporsjonalt med $V^2 \\cdot f$.\n" +
      "Høyere frekvens krever ofte høyere spenning, og da stiger effekten raskt.",
    explanation: "Derfor kan ikke klokkefrekvensen økes fritt. Varmen fra effekten setter en grense for hva brikken tåler.",
  },
  {
    slug: "tdt4160-flerkjerne-arsak", ...PARA,
    question: "Hvorfor har nesten alle datamaskiner i dag mer enn én prosessorkjerne?",
    answer:
      "Ytelsen til én prosessor øker mindre per generasjon, og det er vanskelig å øke klokkefrekvensen mer uten at effekt og varme blir for store.\n" +
      "Flere kjerner gir mer ytelse per effektenhet, så lenge programmet kan parallelliseres.",
    explanation: "Amdahls lov begrenser gevinsten: en stor seriell del av programmet gjør at flere kjerner gir liten effekt.",
  },
  {
    slug: "tdt4160-uavhengige-program", ...PARA,
    question: "Hvorfor er det enklere å utnytte parallellitet mellom uavhengige programmer enn innad i ett program?",
    answer:
      "Uavhengige programmer kan kjøres samtidig på hver sin kjerne, uten at de må synkroniseres eller dele data.\n" +
      "Parallellitet innad i ett program krever at programmereren deler opp arbeidet, og at delene samarbeider og synkroniseres.",
  },
  {
    slug: "tdt4160-sterk-svak-skalering", ...PARA,
    question: "Hva er forskjellen mellom sterk og svak skalering?",
    answer:
      "- Sterk skalering: problemstørrelsen holdes lik, og antall prosessorer økes. Det er dette Amdahls lov beskriver.\n" +
      "- Svak skalering: problemstørrelsen vokser i takt med antall prosessorer.",
    explanation: "Hvilket mønster som passer, avhenger av situasjonen programmet brukes i.",
  },
];
