// TDT4160: kort om instruksjonssettet (RISC-V), binære tall og 2-komplement, og kontrollflyt.
// Kildene er forelesning F2–F3, RISC-V-referansekortet, læreboka (kap. 2) og eksamensoppgavene om instruksjonskoding.
// Ingen kort her regner ut bitmønstre for konkrete instruksjoner: det hører hjemme i oppgavebanken.
import type { TdtCard } from "./tdt4160Cards.ts";

const RISC = { topic: "Instruksjonssett", subtopic: "RISC-V og maskinkode" } as const;
const BIN = { topic: "Instruksjonssett", subtopic: "Binære tall og 2-komplement" } as const;
const FLOW = { topic: "Instruksjonssett", subtopic: "Kontrollflyt og funksjonskall" } as const;
const MINNEKART = { topic: "Instruksjonssett", subtopic: "Minnekart og oppstart av programmer" } as const;

export const tdt4160CardsInstruksjonssett: TdtCard[] = [
  // ---- Binære tall og 2-komplement --------------------------------------------------------------------
  {
    slug: "tdt4160-2komplement-omrade", ...BIN,
    question: "Hvilket verdiområde kan et n-bit 2-komplement-tall representere?",
    answer: "Fra $-2^{n-1}$ til $2^{n-1} - 1$. For 8 bit er det fra $-128$ til $127$.",
    explanation: "Fortegnsbiten (mest signifikante bit) har verdi $-2^{n-1}$. De øvrige bitene gir vanlige positive verdier.",
    distractors: ["Fra $-2^{n}$ til $2^{n}$.", "Fra $0$ til $2^{n} - 1$.", "Fra $-2^{n-1} + 1$ til $2^{n-1}$."],
  },
  {
    slug: "tdt4160-2komplement-negativ", ...BIN,
    question: "Hvordan finner man den negative verdien av et tall i 2-komplement?",
    answer:
      "Inverter alle bitene, og legg til 1.\n" +
      "Eksempel: $+5 = 0000\\,0101$ gir $-5 = 1111\\,1011$.",
    explanation:
      "Dette gir $-x$ fordi $x + \\bar{x} = 2^n - 1$, og $\\bar{x} + 1 = 2^n - x$. Den samme regelen gjelder begge veier.",
    distractors: ["Inverter bare fortegnsbiten.", "Bruk vanlig binær representasjon og sett fortegnsbiten til 1.", "Trekk fra 1 og inverter alle bitene."],
  },
  {
    slug: "tdt4160-2komplement-overflyt", ...BIN,
    question: "Hvilken regel avgjør om en 2-komplement-addisjon gir overflyt?",
    answer:
      "Overflyt oppstår når to tall med samme fortegn gir et resultat med motsatt fortegn.\n" +
      "Addisjon av tall med ulikt fortegn kan aldri gi overflyt.",
    explanation:
      "Resultatet kan ikke representeres med det antall bit som er tilgjengelig. Da blir fortegnsbiten feil, og verdien pakkes om.",
    distractors: [
      "Overflyt oppstår når resultatet er negativt.",
      "Overflyt oppstår alltid når bærebiten ut er 1.",
      "Overflyt oppstår bare ved subtraksjon.",
    ],
  },
  {
    slug: "tdt4160-fortegnsutvidelse", ...BIN,
    question: "Hva er fortegnsutvidelse (sign extension), og hvorfor trengs den?",
    answer:
      "Fortegnsutvidelse utvider et tall til flere bit ved å kopiere fortegnsbiten til alle de nye posisjonene.\n" +
      "Den trengs når en 12-bit immediate skal brukes som 32-bit verdi i ALU-en.",
    explanation:
      "Kopiering av fortegnsbiten beholder verdien. Med nullutvidelse ville et negativt tall blitt et stort positivt tall.",
    distractors: [
      "Nullutvidelse: nye bit settes til 0.",
      "Forskyvning av bitene én posisjon til venstre.",
      "Endring av fortegnsbiten til 0.",
    ],
  },
  {
    slug: "tdt4160-nullutvidelse-vs-fortegnsutvidelse", ...BIN,
    question: "Hva er forskjellen mellom nullutvidelse og fortegnsutvidelse?",
    answer:
      "- Nullutvidelse: de nye bitene settes til 0. Brukes for tall uten fortegn.\n" +
      "- Fortegnsutvidelse: de nye bitene får verdien til fortegnsbiten. Brukes for 2-komplement-tall.",
  },
  {
    slug: "tdt4160-ubundet-maks", ...BIN,
    question: "Hvilken verdi har det største n-bit tallet uten fortegn?",
    answer: "$2^{n} - 1$. For 8 bit er det $255$, altså $1111\\,1111_2$.",
    explanation: "Alle n bitene er 1, og verdien er summen av $2^0$ til $2^{n-1}$.",
  },
  {
    slug: "tdt4160-hex-binaer", ...BIN,
    question: "Hvor mange bit representerer ett heksadesimalt siffer, og hvorfor er heksadesimal nyttig?",
    answer:
      "Ett heksadesimalt siffer representerer 4 bit.\n" +
      "Heksadesimal gjør lange binære mønstre kortere, og hvert siffer kan konverteres direkte uten regning.",
  },
  {
    slug: "tdt4160-bytes-halvord-ord", ...BIN,
    question: "Hvor mange bit er et byte, et halvord og et ord i RISC-V?",
    answer:
      "- Byte: 8 bit\n" +
      "- Halvord: 16 bit\n" +
      "- Ord (word): 32 bit\n" +
      "- Dobbelt ord (doubleword): 64 bit",
    explanation: "Instruksjonene lw og sw leser og skriver et 32-bit ord. Byte- og halvordinstruksjoner finnes også.",
  },
  {
    slug: "tdt4160-logisk-vs-aritmetisk-skift", ...BIN,
    question: "Hva er forskjellen mellom logisk og aritmetisk høyreskift?",
    answer:
      "- Logisk høyreskift (srl): de nye bitene til venstre settes til 0.\n" +
      "- Aritmetisk høyreskift (sra): de nye bitene settes til fortegnsbiten, slik at negative tall beholder fortegnet.",
    explanation: "Logisk skift er riktig for tall uten fortegn. Aritmetisk skift er riktig for 2-komplement.",
  },

  // ---- RISC-V og maskinkode ----------------------------------------------------------------------------
  {
    slug: "tdt4160-riscv-registre", ...RISC,
    question: "Hvor mange registre har RISC-V, og hva er spesielt med x0?",
    answer:
      "RISC-V (RV32) har 32 registre, x0 til x31, og hvert register er 32 bit.\n" +
      "x0 har alltid verdien 0, og skriving til x0 har ingen effekt.",
    distractors: [
      "16 registre, og x0 er programtelleren.",
      "32 registre, og x0 er stakkpekeren.",
      "64 registre, og x0 kan ikke leses.",
    ],
  },
  {
    slug: "tdt4160-riscv-formater", ...RISC,
    question: "Hvilke instruksjonsformater har RISC-V, og hvilke felt har de?",
    answer:
      "- R-format: opcode, rd, funct3, rs1, rs2, funct7 (register–register)\n" +
      "- I-format: opcode, rd, funct3, rs1, immediate (12 bit)\n" +
      "- S-format: opcode, funct3, rs1, rs2, immediate (delt i to felt)\n" +
      "- B-format: opcode, funct3, rs1, rs2, immediate (delt i flere felt, for hopp)\n" +
      "- U-format: opcode, rd, immediate (20 bit øverst)\n" +
      "- J-format: opcode, rd, immediate (for jal)",
    explanation:
      "Alle formatene er 32 bit. Opcode står alltid i de laveste 7 bitene. Feltene rs1, rs2 og rd står på samme bitposisjon i de formatene de finnes i.",
  },
  {
    slug: "tdt4160-riscv-format-uten-rd", ...RISC,
    question: "Hvilke av RISC-V-formatene har ikke et rd-felt?",
    answer: "S-format og B-format. Lagring og grenhopp skriver ikke til et destinasjonsregister.",
    explanation: "R-, I-, U- og J-format har rd. Instruksjoner som jal og jalr skriver returadressen til rd.",
  },
  {
    slug: "tdt4160-riscv-s-format-immediate", ...RISC,
    question: "Hvorfor er immediate-feltet delt i to i S-format?",
    answer:
      "Lagring har ingen rd, så plassen der rd står i andre formater brukes til de nedre 5 bitene av immediate. " +
      "De øvre 7 bitene av immediate legges i funct7-plassen.",
    explanation:
      "rs1, rs2 og funct3 står på samme bitposisjon i alle formatene. Maskinvaren kan dermed lese dem uten å vite hvilket format instruksjonen har.",
  },
  {
    slug: "tdt4160-riscv-bit-register", ...RISC,
    question: "Hvilke bit inneholder rs1, rs2 og rd i et R-format-ord?",
    answer:
      "- rs1: bit 19 til 15\n" +
      "- rs2: bit 24 til 20\n" +
      "- rd: bit 11 til 7\n" +
      "- opcode: bit 6 til 0\n" +
      "- funct3: bit 14 til 12, funct7: bit 31 til 25",
  },
  {
    slug: "tdt4160-opcode-funct", ...RISC,
    question: "Hva er forskjellen mellom opcode og funct3/funct7?",
    answer:
      "Opcode bestemmer instruksjonsgruppen og formatet, for eksempel R-type eller lw. " +
      "Funct3 og funct7 velger den konkrete operasjonen innen gruppen, for eksempel add eller sub.",
    explanation: "Samme opcode kan brukes av flere R-type-instruksjoner. Det er funct3 og funct7 som skiller dem.",
  },
  {
    slug: "tdt4160-riscv-format-addi", ...RISC,
    question: "Hvilket instruksjonsformat har addi, og hvilke felt har det?",
    answer: "I-format: opcode, rd, funct3, rs1 og et 12-bit immediate.",
    explanation: "addi x1, x2, 5 legger et konstant tall til rs1 og skriver resultatet i rd.",
    distractors: ["R-format", "S-format", "B-format"],
  },
  {
    slug: "tdt4160-riscv-format-sw", ...RISC,
    question: "Hvilket instruksjonsformat har sw, og hvorfor finnes det ikke et rd-felt?",
    answer:
      "S-format. Lagring skriver til minnet, og har ingen destinasjonsregister. Adressen er rs1 + immediate, og verdien som skrives kommer fra rs2.",
    distractors: ["I-format", "R-format", "U-format"],
  },
  {
    slug: "tdt4160-riscv-format-lw", ...RISC,
    question: "Hvilket instruksjonsformat har lw?",
    answer: "I-format. lw leser fra minnet og skriver til rd, og adressen er rs1 + et 12-bit immediate.",
    distractors: ["S-format", "R-format", "B-format"],
  },
  {
    slug: "tdt4160-riscv-maskinkode-r-opcode", ...RISC,
    question: "Hva er opcode for R-type-instruksjoner i RISC-V?",
    answer: "$0110011_2$ (0x33).",
    explanation: "Opcode for R-type er bit 6 til 0. Det er funct3 og funct7 som velger add, sub, and, or, xor og andre.",
    distractors: ["$0000011_2$ (0x03)", "$0100011_2$ (0x23)", "$1100011_2$ (0x63)"],
  },
  {
    slug: "tdt4160-sub-funct7", ...RISC,
    question: "Hva skiller sub fra add i RISC-V-kodingen?",
    answer:
      "Begge er R-type med samme opcode og funct3 = 000. Forskjellen er funct7: $0100000$ for sub og $0000000$ for add.\n" +
      "Biten på posisjon 30 er det som skiller dem.",
    explanation: "Ingen egen subtraksjon med immediate finnes. Å trekke fra en konstant gjøres med addi og negativt immediate.",
  },
  {
    slug: "tdt4160-immediate-negativ-addi", ...RISC,
    question: "Hvordan gir RISC-V subtraksjon med en konstant, siden det ikke finnes en subi-instruksjon?",
    answer: "Bruk addi med et negativt immediate. $\\texttt{addi x1, x2, -4}$ gir $x1 = x2 - 4$.",
    explanation: "Immediate er 12 bit 2-komplement, så det kan være negativt.",
  },
  {
    slug: "tdt4160-lui-addi-konstant", ...RISC,
    question: "Hvordan lager man en 32-bit konstant i RISC-V, når immediate bare har 12 bit?",
    answer:
      "Bruk lui for å legge de øvre 20 bitene i et register, og addi for å legge til de nedre 12 bitene.\n" +
      "Hvis de nedre 12 bitene er negative, må de øvre 20 bitene justeres med 1 for å kompensere for fortegnsutvidelsen.",
    explanation: "Dette er grunnen til at assembler-pseudoinstruksjonen li gir to instruksjoner for store konstanter.",
  },
  {
    slug: "tdt4160-pseudo-ble", ...RISC,
    question: "Hva gjør pseudoinstruksjonen ble x1, x2, mål, og hvilken ordinær instruksjon tilsvarer den?",
    answer:
      "ble hopper til målet hvis $x1 \\leq x2$ (less than or equal).\n" +
      "Den tilsvarer $\\texttt{bge x2, x1, mål}$, der operandene er byttet om.",
    explanation: "ble står under «Jumps and branch aliases» på referansekortet. Den er en pseudoinstruksjon, og assembleren oversetter den til bge med operandene byttet om.",
  },
  {
    slug: "tdt4160-pseudo-mv-li-j", ...RISC,
    question: "Hvilke ordinære instruksjoner er pseudoinstruksjonene mv, li og j?",
    answer:
      "- mv rd, rs er $\\texttt{addi rd, rs, 0}$\n" +
      "- li rd, konst er $\\texttt{addi}$ for små konstanter, og $\\texttt{lui}$ + $\\texttt{addi}$ for store\n" +
      "- j mål er $\\texttt{jal x0, mål}$",
    explanation: "Pseudoinstruksjoner gjør assemblykode lettere å lese, men de blir til ordinære instruksjoner før kjøring.",
  },

  // ---- Kontrollflyt og funksjonskall -----------------------------------------------------------------
  {
    slug: "tdt4160-beq-pc", ...FLOW,
    question: "Hva skjer med programtelleren når $\\texttt{beq x1, x2, mål}$ er tatt?",
    answer:
      "PC settes til målet, som er PC + forskyvningen i immediate-feltet.\n" +
      "Forskyvningen er relativ til adressen til beq-instruksjonen.",
    explanation: "Hvis betingelsen ikke er oppfylt, blir PC = PC + 4 som vanlig.",
  },
  {
    slug: "tdt4160-betinget-vs-ubetinget", ...FLOW,
    question: "Hva er forskjellen mellom betinget og ubetinget hopp?",
    answer:
      "- Betinget hopp (for eksempel beq): hopper bare hvis en betingelse er oppfylt.\n" +
      "- Ubetinget hopp (for eksempel jal og j): hopper alltid.",
  },
  {
    slug: "tdt4160-jal-betydning", ...FLOW,
    question: "Hva gjør instruksjonen jal, og hvor lagres returadressen?",
    answer:
      "jal hopper til målet og lagrer PC + 4 i destinasjonsregisteret rd. Normalt er rd = x1 (ra), som er returregisteret.",
    explanation: "PC + 4 er adressen til neste instruksjon etter kallet, altså stedet der programmet skal fortsette.",
    distractors: [
      "jal lagrer målet i x1 og hopper til PC + 4.",
      "jal skriver minneinnholdet på adressen PC til rd.",
      "jal hopper bare hvis rd er 0.",
    ],
  },
  {
    slug: "tdt4160-returregister", ...FLOW,
    question: "Hvorfor trenger et funksjonskall et returregister?",
    answer:
      "Det returregisteret (x1, ra) inneholder adressen til instruksjonen etter kallet. Når funksjonen er ferdig, hopper ret (jalr x0, x1, 0) tilbake dit.",
    explanation: "Uten returadressen ville funksjonen ikke vite hvor programmet skulle fortsette.",
  },
  {
    slug: "tdt4160-stakk-funksjonskall", ...FLOW,
    question: "Hva må lagres på stakken i et funksjonskall, og hvorfor?",
    answer:
      "- Returadressen, hvis funksjonen selv kaller andre funksjoner\n" +
      "- Registre som funksjonen endrer og som kalleren trenger senere (callee-saved)\n" +
      "- Lokale variabler som ikke får plass i registrene",
    explanation: "Stakkpekeren sp (x2) peker på toppen av stakken. Ved retur gjenopprettes verdiene før funksjonen fortsetter kalleren.",
  },
  {
    slug: "tdt4160-b-format-hopp", ...FLOW,
    question: "Hvordan beregnes målet for et B-type hopp?",
    answer:
      "Målet er PC + immediate. Immediate er et multippel av 2, siden instruksjonene ligger på partallsadresser.\n" +
      "Bit 0 i immediate er alltid 0, og den utelates i kodingen.",
    explanation: "Immediate er delt i flere felt i B-format. Det er derfor ikke rett frem å lese det direkte fra ordet.",
  },
  // ---- Designprinsipper, adressering og minnekart ------------------------------------------------------
  {
    slug: "tdt4160-designprinsipper", ...RISC,
    question: "Hva er de tre designprinsippene for instruksjonssettdesign?",
    answer:
      "1. Regelmessighet forenkler: få formater og fast lengde på instruksjonene gjør maskinvaren enklere.\n" +
      "2. Mindre er raskere: få registre gir raskere tilgang, og mange registre gjør tilgangen treg.\n" +
      "3. Gode løsninger krever gode kompromiss: for eksempel deles immediate-feltet i S- og B-format, slik at rs1 og rs2 står på samme plass i alle formatene.",
  },
  {
    slug: "tdt4160-adressemoder", ...RISC,
    question: "Hvilke fire adressemodi har RISC-V?",
    answer:
      "- Konstantbasert: verdien står i instruksjonen som immediate\n" +
      "- Registerbasert: operanden ligger i et register\n" +
      "- Grunnadressebasert: adressen er innholdet i et register pluss et immediate, for eksempel lw og sw\n" +
      "- PC-relativ: adressen er PC pluss et immediate, for eksempel hopp med beq og jal",
  },
  {
    slug: "tdt4160-minnekart", ...MINNEKART,
    question: "Hva er RISC-Vs minnekart, og hva ligger i de ulike segmentene?",
    answer:
      "- Tekst: programkoden\n" +
      "- Statiske data: globale variabler\n" +
      "- Heap: dynamiske data fra malloc og new. Heapen vokser mot høyere adresser.\n" +
      "- Stakk: funksjonskall og lokale variabler. Stakken vokser mot lavere adresser.\n" +
      "Hvis stakken møter dynamisk allokerte data, oppstår stack overflow.",
  },
  {
    slug: "tdt4160-statisk-dynamisk-data", ...MINNEKART,
    question: "Hva er forskjellen mellom statiske og dynamiske data?",
    answer:
      "- Statiske data: størrelse og plass bestemmes når programmet kompileres, for eksempel globale variabler.\n" +
      "- Dynamiske data: bestemmes mens programmet kjører, og allokeres på heapen med malloc eller new.",
  },
  {
    slug: "tdt4160-tekst-representasjon", ...MINNEKART,
    question: "Hvordan representeres tekst i en datamaskin?",
    answer:
      "Hver bokstav representeres som et tall. ASCII bruker 8 bit (en byte) per tegn. Unicode bruker typisk 16 bit per tegn (et halvord).",
  },
  {
    slug: "tdt4160-statisk-dynamisk-linking", ...MINNEKART,
    question: "Hva er forskjellen mellom statisk og dynamisk linking?",
    answer:
      "- Statisk linking: linkeren kopierer bibliotekrutinene inn i det kjørbare programmet. Hvert program får da sin egen kopi.\n" +
      "- Dynamisk linking: bibliotekene deles mellom programmer på samme system, og lastes ved kjøring.",
  },
  {
    slug: "tdt4160-bitvis-and-or", ...BIN,
    question: "Hva gjør bitvis AND og OR, og hvordan brukes AND til å hente ut bit?",
    answer:
      "Bitvis AND gir 1 på en bit bare når begge inngangene er 1. Bitvis OR gir 1 når minst én av inngangene er 1.\n" +
      "Med AND og en maske, der 1 står på bitene du vil ha, nuller du alle andre bit. Dermed kan du hente ut bitene du er interessert i.",
  },
];
