// Flashcards for TDT4160 (Datamaskiner). Kildene er læringsmålene for 2026, forelesningene F1–F12 (E1 og E2 der de støtter F4–F8),
// læreboken og tidligere eksamensoppgaver med løsningsforslag. Kortene lagres i databasen med scripts/tdt4160-flashcard-seed.mjs,
// som lager database/migrations/20261211_tdt4160_flashcards.sql. De 19 kortene som allerede finnes, blir ikke endret.
//
// Feltene:
//   topic / subtopic  navnene på tema og undertema i databasen. Manglende undertemaer opprettes av migrasjonen.
//   distractors       tre feil svar. Gir flervalg i øvingen når kortet har dem.
//   figureKey         nøkkel i figurregistryet (FlashcardPlot). Figuren vises på spørsmålssiden.
//
// Skriv matematikk med $…$ og en linje for hvert mellomsteg i explanation.

import { tdt4160CardsBegreper } from "./tdt4160CardsBegreper.ts";
import { tdt4160CardsBeregning } from "./tdt4160CardsBeregning.ts";
import { tdt4160CardsFigur } from "./tdt4160CardsFigur.ts";

export type TdtCard = {
  slug: string;
  topic: string;
  subtopic: string;
  question: string;
  answer: string;
  explanation?: string;
  distractors?: string[];
  figureKey?: string;
};

const CPU = { topic: "Introduksjon og ytelse", subtopic: "CPU-tid og speedup" } as const;
const RISC = { topic: "Instruksjonssett", subtopic: "RISC-V og maskinkode" } as const;
const BIN = { topic: "Instruksjonssett", subtopic: "Binære tall og 2-komplement" } as const;
const FLOW = { topic: "Instruksjonssett", subtopic: "Kontrollflyt og funksjonskall" } as const;
const LOGIKK = { topic: "Enkeltsykelprosessor", subtopic: "Logiske kretser" } as const;
const REG = { topic: "Enkeltsykelprosessor", subtopic: "Registre og klokke" } as const;
const ESD = { topic: "Enkeltsykelprosessor", subtopic: "Enkeltsykelprosessorens datasti" } as const;
const KONTROLL = { topic: "Enkeltsykelprosessor", subtopic: "Kontrollsignaler" } as const;
const ALU = { topic: "Flersykelprosessor", subtopic: "ALU og flyttall" } as const;
const FSD = { topic: "Flersykelprosessor", subtopic: "Flersykelprosessorens datasti" } as const;
const PIPE = { topic: "Samlebåndsprosessorer", subtopic: "Samlebåndets datasti og tidsdiagram" } as const;
const FARE = { topic: "Samlebåndsprosessorer", subtopic: "Farer og forwarding" } as const;
const KFARE = { topic: "Samlebåndsprosessorer", subtopic: "Kontrollfarer og unntak" } as const;
const HOY = { topic: "Samlebåndsprosessorer", subtopic: "Høytytelsesprosessorer" } as const;
const MHIER = { topic: "Minnesystemet", subtopic: "Minnehierarki og minneteknologi" } as const;
const CACHE = { topic: "Minnesystemet", subtopic: "Hurtigbuffer" } as const;
const VM = { topic: "Minnesystemet", subtopic: "Virtuelt minne og TLB" } as const;
const FLYNN = { topic: "Parallelle datamaskiner", subtopic: "Flynn og Amdahls lov" } as const;
const ROOF = { topic: "Parallelle datamaskiner", subtopic: "Roofline" } as const;
const KOH = { topic: "Parallelle datamaskiner", subtopic: "Multiprosessorer og cachekoherens" } as const;
const GPU = { topic: "Parallelle datamaskiner", subtopic: "GPU og akseleratorer" } as const;

const grunnkort: TdtCard[] = [
  // ---- Introduksjon og ytelse: CPU-tid og speedup -----------------------------------------------------------
  {
    slug: "tdt4160-cpu-tid-formel", ...CPU,
    question: "Hva er formelen for CPU-tid?",
    answer: "$\\text{CPU-tid} = \\text{IC} \\cdot \\text{CPI} \\cdot \\text{klokkeperiode}$",
    explanation: "Antall instruksjoner (IC) ganger gjennomsnittlig antall sykluser per instruksjon (CPI) ganger lengden på én syklus.",
    distractors: [
      "$\\text{CPU-tid} = \\text{IC} + \\text{CPI} + \\text{klokkeperiode}$",
      "$\\text{CPU-tid} = \\text{IC} / \\text{CPI}$",
      "$\\text{CPU-tid} = \\text{CPI} \\cdot \\text{klokkefrekvens}$",
    ],
  },
  {
    slug: "tdt4160-cpi-definisjon", ...CPU,
    question: "Hva betyr CPI?",
    answer: "Gjennomsnittlig antall klokkesykluser per instruksjon.",
    explanation: "CPI står for clock cycles per instruction. Den varierer mellom instruksjonstyper, så man bruker et gjennomsnitt.",
    distractors: [
      "Antall instruksjoner som fullføres per sekund.",
      "Den høyeste klokkefrekvensen prosessoren kan kjøre på.",
      "Tiden det tar å hente én instruksjon fra minnet.",
    ],
  },
  {
    slug: "tdt4160-klokkeperiode-frekvens", ...CPU,
    question: "En prosessor har klokkefrekvens $f$. Hva er klokkeperioden?",
    answer: "$1/f$",
    explanation: "Frekvens er antall sykluser per sekund, og perioden er tiden for én syklus. Derfor er perioden $1/f$.",
    distractors: ["$f$", "$f^2$", "$2\\pi f$"],
  },
  {
    slug: "tdt4160-cpu-tid-hoy-frekvens", ...CPU,
    question: "Maskin A har høyere klokkefrekvens enn maskin B, men begge kjører samme program. Hvorfor kan B fortsatt være raskere?",
    answer: "B kan bruke færre sykluser per instruksjon (lavere CPI) eller færre instruksjoner, slik at produktet IC · CPI · klokkeperiode blir mindre.",
    explanation: "Klokkefrekvensen er bare én av de tre faktorene i CPU-tid. Høy frekvens med høy CPI kan gi lengre CPU-tid enn lav frekvens med lav CPI.",
  },
  {
    slug: "tdt4160-cpu-tid-beregning", ...CPU,
    question: "Et program kjører $2 \\cdot 10^9$ instruksjoner med CPI $1{,}5$ på en prosessor med klokkefrekvens $2\\text{ GHz}$. Hva er CPU-tiden?",
    answer: "$1{,}5\\text{ s}$",
    explanation: "Antall sykluser: $2 \\cdot 10^9 \\cdot 1{,}5 = 3 \\cdot 10^9$.\nTid: $3 \\cdot 10^9 / 2 \\cdot 10^9\\text{ Hz} = 1{,}5\\text{ s}$.",
    distractors: ["$0{,}75\\text{ s}$", "$3\\text{ s}$", "$1{,}33\\text{ s}$"],
  },
  {
    slug: "tdt4160-speedup-definisjon", ...CPU,
    question: "Hvordan regnes speedup ut når et program blir raskere etter en forbedring?",
    answer: "$\\text{Speedup} = T_{\\text{gammel}} / T_{\\text{ny}}$",
    explanation: "Speedup er forholdet mellom gammel og ny utførelsestid. Verdien større enn 1 betyr at den nye maskinen er raskere.",
  },
  {
    slug: "tdt4160-speedup-beregning", ...CPU,
    question: "En forbedring gjør et program fra $10\\text{ s}$ til $4\\text{ s}$. Hva er speedup?",
    answer: "$2{,}5$",
    explanation: "$10 / 4 = 2{,}5$.",
    distractors: ["$0{,}4$", "$6$", "$1{,}5$"],
  },

  // ---- Instruksjonssett: RISC-V og maskinkode --------------------------------------------------------------
  {
    slug: "tdt4160-riscv-registre", ...RISC,
    question: "Hvor mange registre har RISC-V, og hva er spesielt med x0?",
    answer: "32 registre, x0 til x31. x0 er alltid 0, og skriving til x0 har ingen effekt.",
    distractors: [
      "16 registre, og x0 er programtelleren.",
      "32 registre, og x0 er stakkpekeren.",
      "64 registre, og x0 kan ikke leses.",
    ],
  },
  {
    slug: "tdt4160-lw-betydning", ...RISC,
    question: "Hva gjør instruksjonen $\\texttt{lw x5, 8(x2)}$?",
    answer: "Leser et 32-bit ord fra adressen $x2 + 8$ og legger det i $x5$.",
    explanation: "I $\\texttt{lw rd, offset(rs1)}$ er adressen $\\text{rs1} + \\text{offset}$. Verdien i minnet skrives til $\\text{rd}$.",
    distractors: [
      "Skriver verdien i $x5$ til adressen $x2 + 8$.",
      "Legger $x2 + 8$ i $x5$ uten å lese minnet.",
      "Hopper til adressen $x2 + 8$ og lagrer returadressen i $x5$.",
    ],
  },
  {
    slug: "tdt4160-sw-betydning", ...RISC,
    question: "Hva gjør instruksjonen $\\texttt{sw x6, 12(x3)}$?",
    answer: "Skriver verdien i $x6$ til minneadressen $x3 + 12$.",
    explanation: "Ved $\\texttt{sw}$ er det kildeverdien i rs2 som skrives, og adressen er $\\text{rs1} + \\text{offset}$.",
    distractors: [
      "Leser minneadressen $x3 + 12$ og legger verdien i $x6$.",
      "Legger $x6$ og $x3$ sammen og skriver resultatet i $x12$.",
      "Skriver verdien i $x3$ til adressen $x6 + 12$.",
    ],
  },
  {
    slug: "tdt4160-beq-pc", ...RISC,
    question: "Hva skjer med programtelleren når $\\texttt{beq x1, x2, mål}$ er tatt?",
    answer: "PC settes til målet, som er PC pluss forskyvningen.",
    explanation: "Når betingelsen er oppfylt, erstattes PC + 4 av adressen til målet. Er betingelsen ikke oppfylt, fortsetter PC på PC + 4.",
  },
  {
    slug: "tdt4160-rd-felt", ...RISC,
    question: "Hva er rd-feltet i en RISC-V-instruksjon?",
    answer: "Destinasjonsregisteret, der resultatet av instruksjonen skrives.",
    distractors: [
      "Første kildeoperand.",
      "Feltet som velger operasjonen innen instruksjonsgruppen.",
      "Antall bit som er signed i en konstant.",
    ],
  },
  {
    slug: "tdt4160-opcode-vs-funct3", ...RISC,
    question: "Hva er forskjellen mellom opcode og funct3?",
    answer: "Opcode bestemmer instruksjonsgruppen og formatet. Funct3 og funct7 velger operasjonen innen gruppen.",
    explanation: "Opcode skiller for eksempel R-typen fra lw og beq. Innen R-typen velger funct3 og funct7 om det er add, sub, and eller or.",
  },
  {
    slug: "tdt4160-riscv-formater-uten-rd", ...RISC,
    question: "Hvilke av RISC-Vs formater har ikke et rd-felt?",
    answer: "S-format og B-format.",
    explanation: "Lagring (S) skriver til minnet, og betingede hopp (B) endrer bare PC. Ingen av dem skriver et register.",
    distractors: ["R-format og I-format.", "U-format og J-format.", "Alle formatene har rd."],
  },
  {
    slug: "tdt4160-riscv-s-format", ...RISC, figureKey: "t4160-riscv:quiz-S",
    question: "Hvilket instruksjonsformat er vist, og hvorfor finnes det ikke et rd-felt?",
    answer: "S-format (lagring). Lagring skriver til minnet og har ingen destinasjonsregister, så rd-feltet er ikke med. Immediate er delt i to felt.",
    explanation: "Feltene er $imm[11:5]$, rs2, rs1, funct3, $imm[4:0]$ og opcode. Immediate er delt slik at rs1 og rs2 står på samme plass i alle formatene.",
    distractors: ["I-format (aritmetikk med konstant).", "B-format (betinget hopp).", "U-format (store konstanter)."],
  },
  {
    slug: "tdt4160-riscv-b-format", ...RISC, figureKey: "t4160-riscv:quiz-B",
    question: "Hvilket instruksjonsformat er vist?",
    answer: "B-format (betinget hopp). Immediate er delt slik at hoppavstanden er et partall, og det finnes ikke rd.",
    explanation: "Bit 0 i hoppavstanden er alltid 0, så den lagres ikke. Det gir plass til en lengre hoppavstand i samme antall bit.",
    distractors: ["S-format (lagring).", "J-format (langt hopp).", "I-format (aritmetikk med konstant)."],
  },
  {
    slug: "tdt4160-riscv-rd-posisjon", ...RISC, figureKey: "t4160-riscv:alle",
    question: "Hvilke formater i figuren har rd-feltet på bit 11–7?",
    answer: "R-, I-, U- og J-format.",
    explanation: "S- og B-format har ingen rd, fordi de ikke skriver et register. Feltene i bit 11–7 er rd i de fire andre formatene.",
    distractors: ["Bare R-format.", "Bare S- og B-format.", "Alle seks formatene."],
  },
  {
    slug: "tdt4160-immediate-sign", ...BIN,
    question: "Hva er sign extension?",
    answer: "Utvidelse av et tall til flere bit ved å kopiere fortegnsbiten til de nye posisjonene.",
    explanation: "Et 12-bit immediate utvides til 32 bit ved å kopiere bit 11 til bit 31 til 12. Verdien er uendret.",
    distractors: [
      "Å sette alle de nye bitene til 0.",
      "Å snu alle bitene i tallet.",
      "Å lagre tallet i et eget register for fortegn.",
    ],
  },
  {
    slug: "tdt4160-2komplement-negativ", ...BIN,
    question: "Hvordan finner man den negative verdien av et tall i 2-komplement?",
    answer: "Inverter alle bitene og legg til 1.",
    explanation: "For eksempel: $0000\\,0101$ er 5. Inverterer vi, får vi $1111\\,1010$, og pluss 1 gir $1111\\,1011$, som er $-5$.",
    distractors: [
      "Inverter bare fortegnsbiten.",
      "Snu bitene og trekk fra 1.",
      "Sett fortegnsbiten til 1 og behold de andre bitene.",
    ],
  },
  {
    slug: "tdt4160-2komplement-omrade", ...BIN,
    question: "Hvilket område kan et 8-bit 2-komplement-tall representere?",
    answer: "Fra $-128$ til $127$.",
    explanation: "Med 8 bit er det $2^8 = 256$ verdier. Fortegnsbiten gir $-2^7$ til $2^7 - 1$.",
    distractors: ["Fra $-127$ til $127$.", "Fra $0$ til $255$.", "Fra $-255$ til $255$."],
  },
  {
    slug: "tdt4160-2komplement-verdi", ...BIN,
    question: "Hva er den 8-bit 2-komplement-verdien $1111\\,1011$?",
    answer: "$-5$",
    explanation: "Fortegnsbiten er 1, så tallet er negativt. Verdien er $1111\\,1011 - 2^8 = 251 - 256 = -5$.",
    distractors: ["$-4$", "$251$", "$-251$"],
  },
  {
    slug: "tdt4160-2komplement-overflyt", ...BIN,
    question: "Hva er $127 + 1$ i 8-bit 2-komplement, og hva skjer?",
    answer: "$-128$, med overflyt.",
    explanation: "$0111\\,1111 + 0000\\,0001 = 1000\\,0000$. To positive tall ga et negativt resultat, og det er overflyt.",
    distractors: ["$128$, uten overflyt.", "$0$, med overflyt.", "$-127$, uten overflyt."],
  },
  {
    slug: "tdt4160-jal-betydning", ...FLOW,
    question: "Hva gjør instruksjonen JAL, og hvor lagres returadressen?",
    answer: "JAL hopper til målet og lagrer PC + 4 i destinasjonsregisteret, som normalt er $x1$ (ra).",
    explanation: "Returadressen er adressen til instruksjonen etter JAL. Funksjonen kan senere hoppe tilbake med JALR fra x1.",
    distractors: [
      "JAL lagrer målet i x1 og hopper ikke.",
      "JAL skriver PC uendret i minnet.",
      "JAL hopper bare hvis rd er 0.",
    ],
  },
  {
    slug: "tdt4160-returregister", ...FLOW,
    question: "Hvorfor trenger et funksjonskall et returregister?",
    answer: "For å vite hvor programmet skal fortsette når funksjonen er ferdig.",
    explanation: "Uten returadressen ville funksjonen ikke kunne gå tilbake til kallstedet. Returadressen lagres ved kallet og brukes ved retur.",
  },

  // ---- Enkeltsykelprosessor: logiske kretser og registre ------------------------------------------------
  {
    slug: "tdt4160-mux-funksjon", ...LOGIKK,
    question: "Hva gjør en multiplekser?",
    answer: "Den velger én av flere innganger og sender den til utgangen, styrt av velgesignalet.",
    distractors: [
      "Den legger sammen alle inngangene.",
      "Den gjør om en binærkode til ett av mange aktive utganger.",
      "Den lagrer verdien til neste klokkekant.",
    ],
  },
  {
    slug: "tdt4160-mux-verdi", ...LOGIKK, figureKey: "t4160-logikk:mux",
    question: "I figuren er $I_0 = 0$, $I_1 = 1$ og $S = 1$. Hva er verdien på $Y$?",
    answer: "$Y = 1$, fordi $S = 1$ velger $I_1$.",
    explanation: "Velgesignalet S velger hvilken inngang som går til utgangen. Med S = 0 ville Y vært $I_0 = 0$.",
    distractors: ["$Y = 0$", "$Y$ er ukjent", "$Y = 2$"],
  },
  {
    slug: "tdt4160-mux-navn", ...LOGIKK, figureKey: "t4160-logikk:mux-quiz",
    question: "Hva heter kretsen som er markert med ?, og hva velger den?",
    answer: "En 2:1-multiplekser. Den velger mellom to innganger, styrt av ett velgesignal.",
    distractors: ["En dekoder.", "En halvadder.", "En D-vippe."],
  },
  {
    slug: "tdt4160-dekoder", ...LOGIKK,
    question: "Hva gjør en dekoder?",
    answer: "Den gjør om en n-bit kode til ett av $2^n$ utganger, der bare den utgangen som svarer til koden er aktiv.",
    distractors: [
      "Den lagrer n bit i et register.",
      "Den velger én av flere innganger.",
      "Den legger sammen to n-bit tall.",
    ],
  },
  {
    slug: "tdt4160-halvadder-verdi", ...LOGIKK, figureKey: "t4160-logikk:halvadder",
    question: "Hva er S og C når A = 1 og B = 1 i halvadderen?",
    answer: "S = 0 og C = 1.",
    explanation: "S er XOR av A og B: $1 \\oplus 1 = 0$. C er AND av A og B: $1 \\cdot 1 = 1$.",
    distractors: ["S = 1 og C = 0", "S = 1 og C = 1", "S = 0 og C = 0"],
  },
  {
    slug: "tdt4160-halvadder-xor", ...LOGIKK, figureKey: "t4160-logikk:halvadder-quiz",
    question: "Hva heter porten markert med ?, og hva gir den ut?",
    answer: "XOR. Utgangen er 1 når inngangene er ulike, og den gir summen S i halvadderen.",
    distractors: ["AND. Utgangen er 1 når begge inngangene er 1.", "OR. Utgangen er 1 når en av inngangene er 1.", "NOT. Den inverterer inngangen."],
  },
  {
    slug: "tdt4160-halvadder-fulladder", ...LOGIKK,
    question: "Hva er forskjellen mellom en halvadder og en fulladder?",
    answer: "En halvadder har to innganger og ingen mente inn. En fulladder tar også inn en mente fra forrige bit.",
  },
  {
    slug: "tdt4160-fulladder-figur", ...LOGIKK, figureKey: "t4160-logikk:fulladder",
    question: "Hvor mange innganger og utganger har fulladderen i figuren?",
    answer: "Tre innganger (a, b og c_inn) og to utganger (S og C_ut).",
    explanation: "Den består av to halvadderer og en OR-port. Mente fra begge halvadderne går inn i OR-porten.",
  },
  {
    slug: "tdt4160-d-laas-vs-vippe", ...REG,
    question: "Hva er forskjellen mellom en D-lås og en D-vippe?",
    answer: "En D-lås følger inngangen mens klokken er høy. En D-vippe oppdaterer utgangen bare på en klokkekant.",
    explanation: "En D-vippe er bygget av to låser, der den ene er aktiv når klokken er lav. Derfor kan utgangen bare endres ved én klokkekant.",
  },
  {
    slug: "tdt4160-registerfil-porter", ...REG,
    question: "Hva kan en registerfil gjøre i én klokkesyklus?",
    answer: "Lese to registre og skrive ett register.",
    explanation: "Registerfilen har to leseporter (rs1 og rs2) og én skriveport (rd). Skrivingen skjer ved klokkekanten.",
    distractors: ["Lese ett register og skrive to.", "Lese bare ett register.", "Lese og skrive hundre registre."],
  },
  {
    slug: "tdt4160-klokke-kritisk-sti", ...REG,
    question: "Hvorfor blir klokkeperioden lang i enkeltsykelprosessoren?",
    answer: "Hver instruksjon må fullføres i én syklus, så klokkeperioden må være lang nok for den tregeste instruksjonen.",
    explanation: "Den lengste veien gjennom datastien bestemmer klokkeperioden. Det er en av grunnene til at flersykel og samlebånd ble brukt.",
    distractors: [
      "Klokken går sakte for å spare energi.",
      "Hver instruksjon bruker bare én del av datastien.",
      "Registerfilen må oppdateres før klokken kan gå.",
    ],
  },

  // ---- Enkeltsykelprosessor: datasti og kontrollsignaler ------------------------------------------------
  {
    slug: "tdt4160-esd-alu-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-alu",
    question: "Hva heter blokken markert med ?, og hva gjør den?",
    answer: "ALU. Den utfører aritmetiske og logiske operasjoner på to innganger og gir resultatet. Nullutgangen brukes til betinget hopp.",
    explanation: "ALU-en regner ut adressen til lw og sw, legger sammen eller trekker fra for beq, og gir Zero-signalet når resultatet er 0.",
  },
  {
    slug: "tdt4160-esd-regfil-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-regfil",
    question: "Hva heter blokken markert med ?, og hva gjør den?",
    answer: "Registerfilen. Den har to leseporter (rs1 og rs2) og én skriveport (rd).",
    distractors: ["Datminnet.", "Instruksjonsminnet.", "ALU-en."],
  },
  {
    slug: "tdt4160-esd-datminne-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-dmem",
    question: "Hva heter blokken markert med ?, og hva går inn i den?",
    answer: "Datminnet. Adressen kommer fra ALU-en, og skrivedata kommer fra rs2. MemRead og MemWrite styrer operasjonen.",
  },
  {
    slug: "tdt4160-esd-imem-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-imem",
    question: "Hva heter blokken markert med ?, og hvilken adresse får den?",
    answer: "Instruksjonsminnet. Det får adressen fra PC og gir ut instruksjonen som skal utføres.",
  },
  {
    slug: "tdt4160-esd-pc-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-pc",
    question: "Hva heter blokken markert med ?, og hva lagrer den?",
    answer: "PC (programtelleren). Den lagrer adressen til instruksjonen som skal hentes neste.",
  },
  {
    slug: "tdt4160-esd-signext-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-signext",
    question: "Hva heter blokken markert med ?, og hva gjør den?",
    answer: "Signforlengelse. Den lager et 32-bit immediate fra de 12 bitene i instruksjonen, ved å kopiere fortegnsbiten.",
  },
  {
    slug: "tdt4160-esd-mux-alu-quiz", ...ESD, figureKey: "t4160-enkeltsykel:quiz-mux_alu",
    question: "Hva velger multiplekseren markert med ? før ALU-en?",
    answer: "ALU-kilde: enten verdien fra rs2 eller immediate fra signforlengelsen, styrt av ALUSrc.",
    explanation: "For add velges rs2. For lw og sw velges immediate, slik at ALU-en kan regne ut adressen.",
  },
  {
    slug: "tdt4160-esd-lw-vei", ...ESD, figureKey: "t4160-enkeltsykel",
    question: "Beskriv veien dataene går gjennom enkeltsykelprosessoren i en lw-instruksjon. Bruk figuren som kart.",
    answer: "PC → instruksjonsminne → registerfil (rs1) og signforlengelse → ALU (adresse) → datminne → multiplekser → registerfil (rd).",
    explanation: "Adressen i ALU-en er rs1 pluss immediate. Verdien som leses fra datminnet, skrives tilbake til rd.",
  },
  {
    slug: "tdt4160-esd-add-vei", ...ESD, figureKey: "t4160-enkeltsykel",
    question: "Beskriv veien dataene går gjennom enkeltsykelprosessoren i add x3, x1, x2. Bruk figuren som kart.",
    answer: "Registerfilen leser rs1 og rs2 → ALU → skrive-tilbake-multiplekseren → registerfilen (rd). Datminnet brukes ikke.",
  },
  {
    slug: "tdt4160-esd-hva-mangler-memwrite", ...KONTROLL, figureKey: "t4160-enkeltsykel",
    question: "Hvilket kontrollsignal må være 1 for at sw skal skrive til minnet?",
    answer: "MemWrite.",
    explanation: "MemWrite = 1 gjør at datminnet skriver verdien fra rs2 til adressen fra ALU-en. RegWrite skal være 0, fordi sw ikke skriver et register.",
    distractors: ["MemRead", "RegWrite", "Branch"],
  },
  {
    slug: "tdt4160-kontroll-alusrc", ...KONTROLL,
    question: "Hva bestemmer signalet ALUSrc?",
    answer: "Om ALU-en skal få andre verdi fra registerfilen (rs2) eller immediate fra signforlengelsen.",
  },
  {
    slug: "tdt4160-kontroll-memtoreg", ...KONTROLL,
    question: "Hva bestemmer signalet MemtoReg?",
    answer: "Om verdien som skrives til registerfilen kommer fra ALU-en eller fra datminnet.",
    distractors: [
      "Om datminnet skal lese eller skrive.",
      "Om PC skal hoppe.",
      "Om registerfilen skal skrive ved neste klokkekant.",
    ],
  },
  {
    slug: "tdt4160-kontroll-regwrite", ...KONTROLL,
    question: "Hva gjør RegWrite = 1 i enkeltsykelprosessoren?",
    answer: "Registerfilen skriver verdien fra skrivedataporten til rd ved neste klokkekant.",
  },
  {
    slug: "tdt4160-kontroll-beq-zero", ...KONTROLL,
    question: "Hvordan brukes Zero-utgangen fra ALU-en ved beq?",
    answer: "Hvis Branch og Zero er 1, velges PC + forskyvningen som neste PC.",
    explanation: "Zero er 1 når ALU-resultatet er 0, og for beq betyr det at registrene er like.",
    distractors: [
      "Zero styrer om datminnet skal skrive.",
      "Zero setter PC til 0 for å starte programmet på nytt.",
      "Zero gjør at ALU-en stopper.",
    ],
  },
  {
    slug: "tdt4160-enkeltsykel-vs-flersykel", ...KONTROLL,
    question: "Hva er hovedforskjellen mellom enkeltsykel og flersykel?",
    answer: "Flersykel deler instruksjonen i flere sykluser, bruker en kortere klokkeperiode og gjenbruker enheter mellom syklusene.",
    explanation: "I enkeltsykel fullføres hele instruksjonen i én lang syklus. I flersykel må enhetene kunne brukes flere ganger per instruksjon.",
  },

  // ---- Flersykelprosessor: ALU og flyttall ---------------------------------------------------------------
  {
    slug: "tdt4160-alu-kontroll", ...ALU,
    question: "Hva bestemmer ALU control?",
    answer: "Operasjonen ALU-en skal utføre, bestemt av ALUOp og funct3/funct7 fra instruksjonen.",
    distractors: [
      "Hvilket register som skal skrives.",
      "Om PC skal oppdateres.",
      "Hvor lenge datminnet skal lese.",
    ],
  },
  {
    slug: "tdt4160-alu-overflyt-regel", ...ALU,
    question: "Når oppstår overflyt ved 2-komplement addisjon?",
    answer: "Når to tall med samme fortegn gir et resultat med motsatt fortegn.",
    explanation: "Positive tall som gir negativt resultat, eller negative tall som gir positivt resultat, betyr at resultatet ikke får plass i antall bit.",
    distractors: [
      "Når to tall har ulikt fortegn.",
      "Når resultatet er 0.",
      "Når ett av tallene er større enn 1000.",
    ],
  },
  {
    slug: "tdt4160-ieee-format", ...ALU,
    question: "Hvordan er et 32-bit flyttall i IEEE 754 delt opp?",
    answer: "1 fortegnsbit, 8 eksponentbit og 23 mantissebit.",
    distractors: ["1 fortegnsbit, 11 eksponentbit og 20 mantissebit.", "1 fortegnsbit, 7 eksponentbit og 24 mantissebit.", "2 fortegnsbit, 8 eksponentbit og 22 mantissebit."],
  },
  {
    slug: "tdt4160-ieee-bias", ...ALU,
    question: "Hva er bias for eksponenten i et 32-bit IEEE 754-flyttall?",
    answer: "127.",
    explanation: "Den lagrede eksponenten er den faktiske eksponenten pluss 127. Derfor betyr lagret eksponent 127 at $2^0$.",
    distractors: ["128", "255", "63"],
  },
  {
    slug: "tdt4160-ieee-verdi", ...ALU,
    question: "Hva er verdien til et 32-bit flyttall med fortegn 0, eksponent 127 og mantisse 0?",
    answer: "$1{,}0$",
    explanation: "Verdien er $(-1)^0 \\cdot 2^{127 - 127} \\cdot 1{,}0 = 1{,}0$.",
    distractors: ["$127{,}0$", "$0{,}5$", "$2{,}0$"],
  },
  {
    slug: "tdt4160-flyttall-avrunding", ...ALU,
    question: "Hvorfor kan flyttall gi avrundingsfeil?",
    answer: "Mantissen har et begrenset antall bit, så mange desimaltall kan ikke representeres nøyaktig.",
    explanation: "For eksempel kan 0,1 ikke skrives som en endelig sum av potenser av 2. Det blir derfor avrundet.",
  },
  {
    slug: "tdt4160-flersykel-ir", ...FSD,
    question: "Hva lagres i instruksjonsregisteret (IR) i flersykelprosessoren?",
    answer: "Instruksjonen som er hentet, slik at den kan brukes i senere sykluser.",
    explanation: "Siden den samme enheten brukes i flere sykluser, må instruksjonen lagres mellom syklusene.",
  },
  {
    slug: "tdt4160-flersykel-tilstand", ...FSD,
    question: "Hva viser et tilstandsdiagram for flersykelprosessoren?",
    answer: "Hvilke kontrollsignaler som er aktive i hver tilstand, og hvilken tilstand som kommer neste.",
    distractors: [
      "Hvilke registre som er i bruk i programmet.",
      "Hvor mange instruksjoner per sekund som fullføres.",
      "Den fysiske plasseringen av enhetene på brikken.",
    ],
  },
  {
    slug: "tdt4160-flersykel-gjenbruk", ...FSD,
    question: "Hvorfor kan flersykelprosessoren bruke én ALU flere ganger per instruksjon?",
    answer: "Fordi hver instruksjon går gjennom flere sykluser, og enheter kan gjenbrukes i ulike sykluser.",
    explanation: "Det sparer maskinvare, fordi samme ALU kan regne ut både adresser, sammenligninger og resultater i ulike steg.",
  },
  {
    slug: "tdt4160-flersykel-cpi-tid", ...FSD,
    question: "Hvorfor er ikke flersykel nødvendigvis raskere enn enkeltsykel?",
    answer: "Flersykel har kortere klokkeperiode, men flere sykluser per instruksjon. CPU-tiden avhenger av begge.",
    explanation: "CPU-tid = IC · CPI · klokkeperiode. Kortere klokkeperiode hjelper bare hvis CPI ikke øker mer enn det.",
  },

  // ---- Samlebåndsprosessorer: datasti og tidsdiagram ----------------------------------------------------
  {
    slug: "tdt4160-pipeline-fem-steg", ...PIPE,
    question: "Hva er de fem stegene i samlebåndsprosessoren?",
    answer: "IF (hent), ID (dekode og les registre), EX (utfør), MEM (minne) og WB (skriv tilbake).",
  },
  {
    slug: "tdt4160-pipeline-registre", ...PIPE,
    question: "Hva er oppgaven til samlebåndsregistrene mellom stegene?",
    answer: "De lagrer resultatet og kontrollsignalene fra ett steg til neste, slik at flere instruksjoner kan være i gang samtidig.",
    distractors: [
      "De lagrer bare instruksjonene som er fullført.",
      "De gjør om instruksjonene til RISC-V-format.",
      "De lagrer verdien for hele programmet.",
    ],
  },
  {
    slug: "tdt4160-pipeline-gjennomstromning", ...PIPE,
    question: "Hvorfor øker samlebånd gjennomstrømningen?",
    answer: "Flere instruksjoner jobber samtidig i ulike steg, så i ideell drift fullføres én instruksjon per syklus.",
    explanation: "Samlebånd reduserer ikke tiden én instruksjon bruker. Det øker antallet instruksjoner som fullføres per tidsenhet.",
  },
  {
    slug: "tdt4160-pipeline-latens", ...PIPE,
    question: "Hvorfor blir ikke tiden for én instruksjon kortere i et samlebånd?",
    answer: "Hver instruksjon går fortsatt gjennom alle fem stegene, og hvert steg tar én klokkeperiode.",
    distractors: [
      "Instruksjonene må vente på hverandre i minnet.",
      "Samlebånd bruker tregere klokke.",
      "Instruksjonene må hoppe over ett steg.",
    ],
  },
  {
    slug: "tdt4160-samleband-stall-tall", ...PIPE, figureKey: "t4160-samleband:stall-quiz",
    question: "Tidsdiagrammet har én syklus der add venter. Hvorfor venter add, og hvor mange sykluser varer ventingen?",
    answer: "Én. lw gir verdien først etter MEM i syklus 4, og add trenger den i EX.",
    explanation: "Verdien kan ikke sendes videre før den er lest fra minnet. Derfor settes én boble inn før add i EX.",
  },
  {
    slug: "tdt4160-samleband-forward-vei", ...PIPE, figureKey: "t4160-samleband:forward-quiz",
    question: "Tegn inn forwarding-banen fra add til sub i tidsdiagrammet. Fra hvilket steg til hvilket steg går den?",
    answer: "Fra EX-steget til add til EX-steget til sub. Det kalles forwarding, og ingen stall trengs.",
    explanation: "Resultatet fra add er klart på slutten av EX i syklus 3, og sub trenger det i EX i syklus 4.",
  },
  {
    slug: "tdt4160-samleband-flush-vei", ...KFARE, figureKey: "t4160-samleband:flush-quiz",
    question: "Hva skjer med instruksjonene som er hentet etter beq når forgreningen er tatt?",
    answer: "De tømmes (flush), og prosessoren henter målinstruksjonen.",
    explanation: "Instruksjonene som ble hentet etter beq, er på feil vei. De fjernes fra samlebåndet før de skriver noe.",
  },

  // ---- Samlebåndsprosessorer: farer og forwarding -------------------------------------------------------
  {
    slug: "tdt4160-farer-typer", ...FARE,
    question: "Hva er de tre typene farer i samlebånd?",
    answer: "Datafarer, kontrollfarer og strukturelle farer.",
    distractors: ["Minnefarer, lesefarer og skrivefarer.", "Klokkefarer, spenningsfarer og varmefarer.", "Syntaksfarer, typefarer og kjørefarer."],
  },
  {
    slug: "tdt4160-lastbruk-fare", ...FARE,
    question: "Hva er en lastbruk-fare (load-use), og hvordan løses den?",
    answer: "Neste instruksjon bruker verdien fra lw rett etter. Den løses med ett stall, fordi verdien først er klar etter MEM.",
  },
  {
    slug: "tdt4160-forwarding-vs-stall", ...FARE,
    question: "Når er forwarding nok, og når trengs stall?",
    answer: "Forwarding er nok når verdien finnes før den brukes. Ved lastbruk trengs stall, fordi verdien først kommer etter MEM.",
  },
  {
    slug: "tdt4160-forwarding-enhet", ...FARE,
    question: "Hva gjør forwarding unit?",
    answer: "Den velger riktig kilde til ALU-inngangene ved å sammenligne rs1 og rs2 med rd i de senere stegene.",
    distractors: [
      "Den sender instruksjonen til et annet samlebånd.",
      "Den teller antall stall i programmet.",
      "Den skriver resultatet til minnet.",
    ],
  },
  {
    slug: "tdt4160-hazard-enhet", ...FARE,
    question: "Hva gjør hazard detection-enheten?",
    answer: "Den oppdager lastbruk-farer og setter stall: PC og IF/ID holdes, og en boble settes inn i ID/EX.",
  },

  // ---- Samlebåndsprosessorer: kontrollfarer, unntak og høytytelse ---------------------------------------
  {
    slug: "tdt4160-kontrollfare", ...KFARE,
    question: "Hva er en kontrollfare?",
    answer: "Utfallet av en forgrening er ikke kjent før etter at andre instruksjoner er hentet inn i samlebåndet.",
  },
  {
    slug: "tdt4160-branch-prediction", ...KFARE,
    question: "Hva er branch prediction?",
    answer: "Prosessoren gjetter utfallet av en forgrening tidlig og henter instruksjoner ut fra gjetningen. Feil gjetning gir flush.",
    distractors: [
      "Prosessoren venter alltid til forgreningen er avgjort.",
      "Prosessoren kjører begge veiene parallelt i minnet.",
      "Prosessoren endrer forgreningen i programmet.",
    ],
  },
  {
    slug: "tdt4160-unntak-vs-avbrudd", ...KFARE,
    question: "Hva er forskjellen mellom unntak og avbrudd?",
    answer: "Unntak skyldes instruksjonen selv, for eksempel ulovlig instruksjon eller overflyt. Avbrudd kommer fra en ekstern enhet.",
  },
  {
    slug: "tdt4160-presist-unntak", ...KFARE,
    question: "Hva betyr et presist unntak?",
    answer: "Alle instruksjoner før den feilede er fullført, og ingen instruksjon etter den har skrevet resultat.",
  },
  {
    slug: "tdt4160-superskalar-vs-samleband", ...HOY,
    question: "Hva er forskjellen mellom superskalar og samlebånd?",
    answer: "Samlebånd har én instruksjon per steg. En superskalar prosessor starter flere instruksjoner i samme syklus.",
    distractors: [
      "Superskalar bruker ikke klokke.",
      "Samlebånd kan bare kjøre ett program om gangen.",
      "Superskalar har ingen registre.",
    ],
  },
  {
    slug: "tdt4160-rob", ...HOY,
    question: "Hva er en ROB (reorder buffer), og hva gjør den?",
    answer: "En buffer som lagrer instruksjonene i programrekkefølge og sørger for at resultatene skrives i riktig rekkefølge.",
  },
  {
    slug: "tdt4160-register-renaming", ...HOY,
    question: "Hvorfor trengs register renaming?",
    answer: "For å fjerne falske avhengigheter (WAR og WAW) ved å gi hver skriving et eget fysisk register.",
    explanation: "Falske avhengigheter skyldes at to instruksjoner bruker samme navn, selv om de ikke bruker samme verdi.",
  },

  // ---- Minnesystemet: minnehierarki og minneteknologi --------------------------------------------------
  {
    slug: "tdt4160-minnehierarki-grunn", ...MHIER,
    question: "Hvorfor finnes det et minnehierarki?",
    answer: "Raskt minne er dyrt og lite, og stort minne er billig og tregt. Hierarkiet gir stor kapasitet med rask tilgang, fordi programmer har lokalitet.",
  },
  {
    slug: "tdt4160-lokalitet", ...MHIER,
    question: "Hva er temporal og romlig lokalitet?",
    answer: "Temporal lokalitet: data som er brukt nå, brukes snart igjen. Romlig lokalitet: data nær adresser som er brukt, brukes snart.",
    distractors: [
      "Temporal lokalitet: data lagres i tilfeldig rekkefølge. Romlig lokalitet: data lagres i ett register.",
      "Temporal lokalitet: data brukes bare én gang. Romlig lokalitet: data brukes i alle sykluser.",
      "Begge betyr at minnet er delt mellom kjerner.",
    ],
  },
  {
    slug: "tdt4160-sram-dram", ...MHIER,
    question: "Hva er forskjellen mellom SRAM og DRAM?",
    answer: "SRAM bruker flere transistorer per celle og er raskt. DRAM bruker én transistor og en kondensator, må oppfriskes, og er billigere og tettere.",
  },
  {
    slug: "tdt4160-dram-oppfriskning", ...MHIER,
    question: "Hvorfor må DRAM oppfriskes med jevne mellomrom?",
    answer: "Ladningen i kondensatoren lekker bort, så verdien må skrives på nytt for å bevares.",
  },

  // ---- Minnesystemet: hurtigbuffer -----------------------------------------------------------------------
  {
    slug: "tdt4160-cache-indeks-quiz", ...CACHE, figureKey: "t4160-adresse:cache-quiz",
    question: "Hva heter feltet markert med ?, og hva velger det?",
    answer: "Indeks. Det velger hvilken rad i cachen adressen skal inn i.",
    explanation: "Her er indeksen 8 bit, og det gir $2^8 = 256$ rader.",
  },
  {
    slug: "tdt4160-cache-felt-figur", ...CACHE, figureKey: "t4160-adresse:cache-navn",
    question: "Hvilke tre felt deles en 32-bit adresse inn i for en direkte avbildet cache, og hva brukes hvert felt til?",
    answer: "Tag: sjekker om riktig blokk ligger i raden. Indeks: velger raden. Offset: velger byten i blokken. Tag er 19 bit, indeks 8 bit og offset 5 bit.",
    explanation: "Adressen er 32 bit: $19 + 8 + 5 = 32$.",
  },
  {
    slug: "tdt4160-cache-tag", ...CACHE,
    question: "Hva brukes tag-feltet til i cachen?",
    answer: "Til å sjekke om blokken i cachen er den vi leter etter.",
    distractors: [
      "Til å velge byten i blokken.",
      "Til å velge hvilken prosessor som eier blokken.",
      "Til å telle hvor mange ganger blokken er brukt.",
    ],
  },
  {
    slug: "tdt4160-cache-offset", ...CACHE,
    question: "Hva brukes blokkforskyvningen (offset) til?",
    answer: "Den velger hvilken byte i blokken som skal leses eller skrives.",
  },
  {
    slug: "tdt4160-cache-bits-beregning", ...CACHE,
    question: "En 8 KB direkte avbildet cache har 32-byte blokker og 32-bit adresser. Hvor mange bit er tag?",
    answer: "19 bit.",
    explanation: "Antall blokker: $8192 / 32 = 256$, altså indeks på 8 bit. Offset: $\\log_2 32 = 5$ bit. Tag: $32 - 8 - 5 = 19$ bit.",
    distractors: ["21 bit", "8 bit", "13 bit"],
  },
  {
    slug: "tdt4160-amat-formel", ...CACHE,
    question: "Hva er AMAT (average memory access time)?",
    answer: "$\\text{AMAT} = \\text{trefftid} + \\text{feilrate} \\cdot \\text{straffetid}$",
    distractors: [
      "$\\text{AMAT} = \\text{trefftid} \\cdot \\text{feilrate}$",
      "$\\text{AMAT} = \\text{trefftid} + \\text{straffetid}$",
      "$\\text{AMAT} = \\text{straffetid} / \\text{feilrate}$",
    ],
  },
  {
    slug: "tdt4160-amat-beregning", ...CACHE,
    question: "Trefftiden er $1\\text{ ns}$, feilraten er $5\\,\\%$ og straffetiden er $100\\text{ ns}$. Hva er AMAT?",
    answer: "$6\\text{ ns}$",
    explanation: "$1 + 0{,}05 \\cdot 100 = 1 + 5 = 6\\text{ ns}$.",
    distractors: ["$2\\text{ ns}$", "$5\\text{ ns}$", "$100{,}95\\text{ ns}$"],
  },
  {
    slug: "tdt4160-cache-tilordning", ...CACHE,
    question: "Hva er forskjellen mellom direkte avbildet, fullt assosiativ og n-veis assosiativ cache?",
    answer: "Direkte avbildet: hver blokk har én fast plass. Fullt assosiativ: blokken kan ligge hvor som helst. N-veis: blokken kan ligge på n plasser i et sett.",
  },
  {
    slug: "tdt4160-skrivestrategi", ...CACHE,
    question: "Hva er forskjellen mellom write-through og write-back?",
    answer: "Write-through skriver til minnet med én gang. Write-back skriver først når blokken fjernes, og bare hvis den er endret (dirty bit).",
  },
  {
    slug: "tdt4160-tre-c-misser", ...CACHE,
    question: "Hva er de tre C-ene for cache-misser?",
    answer: "Obligatoriske (compulsory), kapasitets- (capacity) og konfliktmisser (conflict).",
    explanation: "Obligatoriske misser skjer første gang en blokk brukes. Kapasitetsmisser skyldes at cachen er for liten. Konfliktmisser skyldes at flere blokker konkurrerer om samme plass.",
  },

  // ---- Minnesystemet: virtuelt minne og TLB ------------------------------------------------------------
  {
    slug: "tdt4160-virtuelt-minne-formal", ...VM,
    question: "Hvorfor trengs virtuelt minne?",
    answer: "For å isolere programmer fra hverandre, og for at programmer kan bruke mer minne enn det som finnes fysisk.",
    distractors: [
      "For å gjøre minnet raskere.",
      "For å kunne kjøre programmer uten operativsystem.",
      "For å slette data automatisk når programmet avslutter.",
    ],
  },
  {
    slug: "tdt4160-sidetabell", ...VM,
    question: "Hva er en sidetabell?",
    answer: "En tabell som oversetter virtuelle sidenummer (VPN) til fysiske sidenumre (PPN).",
  },
  {
    slug: "tdt4160-tlb", ...VM,
    question: "Hva er en TLB, og hvorfor finnes den?",
    answer: "En TLB er et lite hurtigbuffer for oversettelser. De fleste oversettelser blir da gjort uten å gå til sidetabellen i minnet.",
  },
  {
    slug: "tdt4160-virtuell-adresse-figur", ...VM, figureKey: "t4160-adresse:virtuell-navn",
    question: "Hvor mange bit er sideforskyvningen når sidene er 4 KB?",
    answer: "12 bit, fordi $2^{12} = 4096$.",
    explanation: "Sideforskyvningen er den samme i den virtuelle og den fysiske adressen. Bare VPN oversettes til PPN.",
  },
  {
    slug: "tdt4160-sidefeil", ...VM,
    question: "Hva er en sidefeil (page fault)?",
    answer: "Den virtuelle siden er ikke i fysisk minne, så operativsystemet må hente den fra disk.",
  },
  {
    slug: "tdt4160-antall-sider", ...VM,
    question: "Hvor mange sider finnes i et 32-bit adresserom når sidene er 4 KB?",
    answer: "$2^{20} = 1\\,048\\,576$ sider.",
    explanation: "Med 4 KB sider er sideforskyvningen 12 bit, så VPN har $32 - 12 = 20$ bit.",
    distractors: ["$2^{12} = 4096$ sider", "$2^{32}$ sider", "$2^{16} = 65\\,536$ sider"],
  },

  // ---- Parallelle datamaskiner: Flynn og Amdahl ---------------------------------------------------------
  {
    slug: "tdt4160-amdahl-formel", ...FLYNN,
    question: "Hva er Amdahls lov?",
    answer: "$\\text{Speedup} = \\frac{1}{(1 - p) + p/s}$, der $p$ er den parallelliserbare andelen og $s$ er speedup for den delen.",
    distractors: [
      "$\\text{Speedup} = p \\cdot s$",
      "$\\text{Speedup} = (1 - p) \\cdot s$",
      "$\\text{Speedup} = s / p$",
    ],
  },
  {
    slug: "tdt4160-amdahl-beregning", ...FLYNN,
    question: "95 % av et program kan parallelliseres, og vi har 8 prosessorer. Hva er speedup?",
    answer: "$\\approx 5{,}9$",
    explanation: "$p = 0{,}95$ og $s = 8$. Speedup $= 1 / (0{,}05 + 0{,}95/8) = 1 / 0{,}16875 \\approx 5{,}9$.",
    distractors: ["$8$", "$7{,}6$", "$20$"],
  },
  {
    slug: "tdt4160-amdahl-grense", ...FLYNN,
    question: "Hva er den største speedupen Amdahls lov gir når antall prosessorer går mot uendelig?",
    answer: "$\\frac{1}{1 - p}$, der $p$ er den parallelle andelen.",
    explanation: "Når $s$ går mot uendelig, går $p/s$ mot 0. Den serielle delen $(1 - p)$ står igjen og bestemmer grensen.",
  },
  {
    slug: "tdt4160-flynn-klasser", ...FLYNN,
    question: "Hva er de fire klassene i Flynns taksonomi?",
    answer: "SISD, SIMD, MISD og MIMD.",
    distractors: ["SISD, SIMT, MIMT og SIMD.", "SMP, NUMA, UMA og MPP.", "RISC, CISC, VLIW og EPIC."],
  },
  {
    slug: "tdt4160-flynn-simd", ...FLYNN,
    question: "Hvilken Flynn-klasse passer best til en vektorenhet der én instruksjon virker på mange dataelementer?",
    answer: "SIMD (én instruksjonsstrøm, mange datastrømmer).",
    distractors: ["SISD", "MISD", "MIMD"],
  },
  {
    slug: "tdt4160-flynn-mimd", ...FLYNN,
    question: "Hvilken Flynn-klasse passer en flerkjerneprosessor som kjører ulike programmer samtidig?",
    answer: "MIMD (mange instruksjonsstrømmer og mange datastrømmer).",
    distractors: ["SISD", "SIMD", "MISD"],
  },

  // ---- Parallelle datamaskiner: Roofline -----------------------------------------------------------------
  {
    slug: "tdt4160-roofline-formel", ...ROOF,
    question: "Hva er den oppnåelige ytelsen i Roofline-modellen?",
    answer: "Minste av toppytelsen og operasjonsintensiteten ganger minnebåndbredden: $\\min(P_{\\text{topp}}, I \\cdot B)$.",
  },
  {
    slug: "tdt4160-operasjonsintensitet", ...ROOF,
    question: "Hva er operasjonsintensitet?",
    answer: "Antall flyttallsoperasjoner per byte som hentes fra minnet.",
    distractors: ["Antall klokkesykluser per instruksjon.", "Antall tråder per prosessor.", "Antall byte som skrives per sekund."],
  },
  {
    slug: "tdt4160-roofline-beregning", ...ROOF,
    question: "Toppytelsen er $100\\text{ GFLOP/s}$, minnebåndbredden er $20\\text{ GB/s}$ og operasjonsintensiteten er $2\\text{ FLOP/byte}$. Hva er oppnåelig ytelse?",
    answer: "$40\\text{ GFLOP/s}$, fordi programmet er minneavgrenset.",
    explanation: "$I \\cdot B = 2 \\cdot 20 = 40\\text{ GFLOP/s}$, og det er lavere enn toppen på $100\\text{ GFLOP/s}$.",
    distractors: ["$100\\text{ GFLOP/s}$", "$20\\text{ GFLOP/s}$", "$10\\text{ GFLOP/s}$"],
  },

  // ---- Parallelle datamaskiner: cachekoherens og MSI ---------------------------------------------------
  {
    slug: "tdt4160-koherensproblem", ...KOH,
    question: "Hva er cachekoherensproblemet?",
    answer: "Flere kjerner kan ha ulike kopier av samme minneadresse, og en kopi kan være utdatert.",
  },
  {
    slug: "tdt4160-msi-tilstander", ...KOH,
    question: "Hva er de tre tilstandene i MSI-protokollen?",
    answer: "Modified (M), Shared (S) og Invalid (I).",
    distractors: ["Modified, Exclusive og Invalid.", "Read, Write og Idle.", "Shared, Owned og Forward."],
  },
  {
    slug: "tdt4160-msi-skriv-s", ...KOH,
    question: "Hva skjer i MSI når en kjerne skriver til en blokk som er i tilstand S?",
    answer: "Blokken går til M, og de andre kopiene invalideres på bussen.",
  },
  {
    slug: "tdt4160-msi-lesmiss-i", ...KOH,
    question: "Hva skjer i MSI ved en lesemiss i tilstand I?",
    answer: "Blokken hentes, og tilstanden settes til S.",
  },
  {
    slug: "tdt4160-msi-buss-les-m", ...KOH,
    question: "Hva skjer i MSI når en annen kjerne leser en blokk som er i tilstand M?",
    answer: "Blokken skrives tilbake til minnet, og tilstanden endres til S.",
  },
  {
    slug: "tdt4160-msi-buss-skriv-m", ...KOH,
    question: "Hva skjer i MSI når en annen kjerne skriver til en blokk som er i tilstand M?",
    answer: "Blokken skrives tilbake, og den lokale kopien går til I.",
  },
  {
    slug: "tdt4160-flerkjerne-cache", ...KOH,
    question: "Hvilke cachenivåer er private per kjerne i en typisk flerkjerneprosessor?",
    answer: "L1 og L2 er private. Det siste nivået (LLC) er delt mellom kjernene.",
  },

  // ---- Parallelle datamaskiner: GPU og akseleratorer ---------------------------------------------------
  {
    slug: "tdt4160-simt", ...GPU,
    question: "Hva er SIMT?",
    answer: "Single Instruction, Multiple Threads: mange tråder kjører samme instruksjon, men har egne registre og egne dataelementer.",
  },
  {
    slug: "tdt4160-warp-divergens", ...GPU,
    question: "Hva skjer ved grenskjøring (divergens) i en warp?",
    answer: "Trådene som tar ulike veier, kjøres etter hverandre, og de som ikke er aktive står stille.",
    distractors: [
      "Hele warpen hopper til den første grenen og ignorerer resten.",
      "Trådene starter på nytt fra begynnelsen av programmet.",
      "Warpen deles i to prosessorer som kjører parallelt.",
    ],
  },
  {
    slug: "tdt4160-address-coalescing", ...GPU,
    question: "Hva er address coalescing?",
    answer: "At minneforespørsler fra tråder i en warp samles til færrest mulig minnetransaksjoner når adressene ligger nær hverandre.",
  },
  {
    slug: "tdt4160-akselerator", ...GPU,
    question: "Hva er en akselerator?",
    answer: "Spesialisert maskinvare som gjør én type oppgave mer effektivt enn en generell prosessor, for eksempel en GPU.",
    distractors: [
      "En enhet som bare kan lese data fra disk.",
      "En prosessor som kjører operativsystemet.",
      "En kjerne som er slått av for å spare energi.",
    ],
  },
  {
    slug: "tdt4160-uma-numa", ...KOH,
    question: "Hva er forskjellen mellom UMA og NUMA?",
    answer: "UMA har lik tilgangstid til alt minnet. NUMA har tilgangstid som avhenger av hvilken minnedel det er.",
  },
  {
    slug: "tdt4160-laas-synk", ...KOH,
    question: "Hvorfor trenger flere kjerner låser?",
    answer: "For å sikre at bare én kjerne oppdaterer en delt variabel om gangen.",
  },
];

/** Alle TDT4160-kort: de 19 eksisterende, grunnkortene og de nye figur-, begrep- og beregningskortene. */
export const tdt4160Cards: TdtCard[] = [
  ...grunnkort,
  ...tdt4160CardsFigur,
  ...tdt4160CardsBegreper,
  ...tdt4160CardsBeregning,
];
