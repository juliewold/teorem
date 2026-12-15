// TDT4160: kort om logiske kretser, registre og klokke, enkeltsykelprosessorens datasti og kontrollsignaler.
// Kildene er forelesning E1, E2 og F4, læreboka (kap. 4.1–4.4) og eksamensoppgavene om enkeltsykelprosessoren.
// Kort som krever gjenkjenning av en markert komponent i figuren ligger i tdt4160CardsFigur.ts.
import type { TdtCard } from "./tdt4160Cards.ts";

const LOGIKK = { topic: "Enkeltsykelprosessor", subtopic: "Logiske kretser" } as const;
const REG = { topic: "Enkeltsykelprosessor", subtopic: "Registre og klokke" } as const;
const ESD = { topic: "Enkeltsykelprosessor", subtopic: "Enkeltsykelprosessorens datasti" } as const;
const KONTROLL = { topic: "Enkeltsykelprosessor", subtopic: "Kontrollsignaler" } as const;

export const tdt4160CardsEnkeltsykel: TdtCard[] = [
  // ---- Logiske kretser ------------------------------------------------------------------------------------
  {
    slug: "tdt4160-and-or-not", ...LOGIKK,
    question: "Hva er utgangen til AND, OR og NOT?",
    answer:
      "- AND: 1 bare når alle inngangene er 1\n" +
      "- OR: 1 når minst én inngang er 1\n" +
      "- NOT: inverterer inngangen, Y = Ā",
    explanation: "Sannhetstabellene for disse tre portene er grunnlaget for alle andre kombinasjonskretser.",
  },
  {
    slug: "tdt4160-xor", ...LOGIKK,
    question: "Når gir XOR-porten 1, og hvor brukes den i prosessoren?",
    answer:
      "XOR gir 1 når inngangene er ulike. Den brukes i adderere, der summen i én bit er $A \\oplus B$.",
    explanation: "XOR er også nyttig for å sammenligne bit: to like bit gir 0.",
  },
  {
    slug: "tdt4160-nand-nor", ...LOGIKK,
    question: "Hva er NAND og NOR, og hvorfor er de viktige i digitale kretser?",
    answer:
      "- NAND er inverteret AND: 0 bare når alle inngangene er 1\n" +
      "- NOR er inverteret OR: 1 bare når alle inngangene er 0\n" +
      "Hver av dem kan brukes alene til å bygge alle andre logiske porter.",
    explanation: "Det gjør dem til universelle porter. De er enklere å lage i transistorer enn AND og OR.",
  },
  {
    slug: "tdt4160-mux", ...LOGIKK,
    question: "Hva gjør en multiplekser, og hva er forskjellen mellom en multiplekser og en dekoder?",
    answer:
      "- Multiplekser: velger én av flere innganger og sender den til utgangen, styrt av et velgesignal. En 2:1-mux gir $Y = S ? I_1 : I_0$.\n" +
      "- Dekoder: gjør en n-bit kode om til ett av $2^n$ utganger, der bare den utgangen som svarer til koden er aktiv.",
    explanation: "Multiplekseren er den som velger hvilken datakilde som går inn i ALU-en eller skrives til registerfilen.",
  },
  {
    slug: "tdt4160-dekoder", ...LOGIKK,
    question: "Hva gjør en dekoder, og hvor mange utganger har en 2-til-4-dekoder?",
    answer:
      "En dekoder gjør en n-bit kode om til ett av $2^n$ utganger, der bare utgangen som svarer til koden er 1.\n" +
      "En 2-til-4-dekoder har 4 utganger, Y0 til Y3.",
  },
  {
    slug: "tdt4160-halvadder-fulladder", ...LOGIKK,
    question: "Hva er forskjellen mellom en halvadder og en fulladder?",
    answer:
      "- Halvadder: to innganger (A, B). $S = A \\oplus B$ og $C_{ut} = A \\cdot B$.\n" +
      "- Fulladder: tre innganger (A, B, $C_{inn}$). $S = A \\oplus B \\oplus C_{inn}$ og $C_{ut} = A \\cdot B + C_{inn} \\cdot (A \\oplus B)$.",
    explanation: "Fulladderen kan kobles etter hverandre (ripple carry), der $C_{ut}$ fra én bit blir $C_{inn}$ til neste.",
  },

  // ---- Registre og klokke ---------------------------------------------------------------------------------
  {
    slug: "tdt4160-sr-las", ...REG,
    question: "Hva er en SR-lås, og hva gjør inngangene S og R?",
    answer:
      "En SR-lås lagrer én bit. S = 1 setter Q = 1, og R = 1 nullstiller Q = 0.\n" +
      "S = R = 0 holder den lagrede verdien. S = R = 1 er ugyldig.",
    explanation: "Låsen består av to krysskoblede porter, og tilbakekoblingen er det som gjør at den husker verdien.",
  },
  {
    slug: "tdt4160-d-las", ...REG,
    question: "Hva er en D-lås, og når følger Q inngangen D?",
    answer:
      "Q følger D når E (enable) er 1, og låsen sies å være transparent. Når E er 0, holder låsen verdien den hadde.",
    explanation: "En D-lås er nivåstyrt: den påvirker utgangen hele tiden E er høy, ikke bare ved en klokkekant.",
  },
  {
    slug: "tdt4160-d-laas-vs-vippe", ...REG,
    question: "Hva er forskjellen mellom en D-lås og en D-vippe?",
    answer:
      "- D-lås: følger inngangen så lenge enable (E) er 1. Den er nivåstyrt.\n" +
      "- D-vippe: tar en prøve av D på klokkekanten og oppdaterer Q bare da. Den holder verdien resten av syklusen. Den er kantstyrt.",
    explanation: "Vipper brukes til registre i prosessoren, fordi de oppdaterer seg bare én gang per klokkesyklus.",
  },
  {
    slug: "tdt4160-klokke-hvorfor", ...REG,
    question: "Hvorfor trengs en klokke i en synkron digital krets?",
    answer:
      "Klokken gjør at alle vipper oppdateres samtidig, på klokkekanten. Mellom to klokkekanter har kombinasjonslogikken tid til å stabilisere seg.",
    explanation: "Klokkeperioden må være lenger enn den lengste forsinkelsen mellom to vipper. Det er den kritiske stien.",
  },
  {
    slug: "tdt4160-registerfil", ...REG,
    question: "Hva er registerfilen, og hvilke porter har den?",
    answer:
      "Registerfilen inneholder de 32 registrene. Den har to leseporter (rs1 og rs2) og én skriveport (rd).\n" +
      "Den kan lese to registre og skrive ett i samme syklus.",
    explanation: "Lesing skjer uten klokke. Skriving skjer på klokkekanten når RegWrite er 1.",
  },
  {
    slug: "tdt4160-x0-registerfil", ...REG,
    question: "Hvordan er x0 implementert i registerfilen?",
    answer: "x0 har alltid verdien 0. Skriving til x0 blir ignorert, og lesing fra x0 gir alltid 0.",
    explanation: "Det gjør at 0 kan brukes uten å kreve en egen instruksjon, for eksempel addi rd, x0, konst for å legge inn konstanter.",
  },

  // ---- Enkeltsykelprosessorens datasti ----------------------------------------------------------------
  {
    slug: "tdt4160-enkeltsykel-hovedtrekk", ...ESD,
    question: "Hva er kjennetegnene til en enkeltsykelprosessor?",
    answer:
      "- Hver instruksjon fullføres på én klokkesyklus, så CPI er 1.\n" +
      "- Klokkeperioden må være lang nok for den tregeste instruksjonen, for eksempel lw.\n" +
      "- Hver enhet brukes bare én gang per instruksjon, så det trengs maskinvare for alle instruksjonstyper.",
    explanation: "Den lange klokkeperioden er den største ulempen. Flersykelprosessoren løser det ved å gjenbruke enheter over flere sykluser.",
  },
  {
    slug: "tdt4160-enkeltsykel-vs-flersykel", ...ESD,
    question: "Hva er hovedforskjellen mellom enkeltsykel og flersykel?",
    answer:
      "- Enkeltsykel: én instruksjon per klokkesyklus, CPI er 1, lang klokkeperiode og mye maskinvare.\n" +
      "- Flersykel: én instruksjon over flere sykluser, kortere klokkeperiode, enheter gjenbrukes mellom syklusene og CPI varierer mellom instruksjonstyper.",
  },
  {
    slug: "tdt4160-pc-neste", ...ESD,
    question: "Hvordan beregnes neste PC i enkeltsykelprosessoren?",
    answer:
      "- Vanlig instruksjon: PC + 4\n" +
      "- Tatt hopp (beq og jal): PC + immediate\n" +
      "Valget styres av PCSrc, der PCSrc = Branch AND Zero.",
    explanation: "Zero-utgangen fra ALU-en viser om resultatet av subtraksjonen er 0, det vil si om de to registrene er like.",
  },
  {
    slug: "tdt4160-pc-plus4", ...ESD,
    question: "Hvorfor legges PC til 4 for en vanlig instruksjon?",
    answer:
      "Hver RISC-V-instruksjon er 32 bit, altså 4 byte. Neste instruksjon ligger derfor 4 byte etter den forrige.",
  },
  {
    slug: "tdt4160-imem-ingen-skrivesignal", ...ESD,
    question: "Hvorfor har instruksjonsminnet ingen skrivesignal i enkeltsykelprosessoren?",
    answer:
      "Instruksjonsminnet bare leses. Programmet lastes inn før kjøring, og det endres ikke under kjøring.",
    explanation: "Instruksjonene som kjører skal ikke endre seg. Det som trengs under kjøring er bare lesing, fra adressen i PC.",
  },
  {
    slug: "tdt4160-immgen", ...ESD,
    question: "Hva gjør immediate-generatoren (Imm Gen)?",
    answer:
      "Den henter immediate-verdien ut av riktige bitfelt i instruksjonen, avhengig av formatet. Så utvider den verdien til 32 bit med fortegn.",
    explanation: "Immediate ligger på ulike steder i I-, S-, B-, U- og J-format, så riktig felt må velges for hver instruksjonstype.",
  },
  {
    slug: "tdt4160-klokke-kritisk-sti", ...ESD,
    question: "Hvorfor blir klokkeperioden lang i enkeltsykelprosessoren?",
    answer:
      "Hver instruksjon må fullføres i én syklus. Klokkeperioden må derfor være lang nok for den tregeste instruksjonen, som er lw: hent instruksjon, les register, beregn adresse, les minne og skriv tilbake.",
  },

  // ---- Kontrollsignaler ----------------------------------------------------------------------------------
  {
    slug: "tdt4160-ctrl-regwrite", ...KONTROLL,
    question: "Hva gjør RegWrite = 1 i enkeltsykelprosessoren?",
    answer: "Registerfilen skriver verdien fra skrivedataporten til rd på neste klokkekant.",
    explanation: "RegWrite er 0 for sw og beq, siden de ikke skal skrive til et register.",
  },
  {
    slug: "tdt4160-ctrl-alusrc", ...KONTROLL,
    question: "Hva bestemmer ALUSrc?",
    answer:
      "Hvilken verdi som går til den andre inngangen på ALU-en.\n" +
      "- ALUSrc = 0: verdien fra rs2 i registerfilen\n" +
      "- ALUSrc = 1: immediate fra immediate-generatoren",
  },
  {
    slug: "tdt4160-ctrl-memtoreg", ...KONTROLL,
    question: "Hva bestemmer MemtoReg?",
    answer:
      "Hvilken verdi som skrives til registerfilen.\n" +
      "- MemtoReg = 0: resultatet fra ALU-en\n" +
      "- MemtoReg = 1: data som er lest fra datminnet",
  },
  {
    slug: "tdt4160-ctrl-memread", ...KONTROLL,
    question: "Hva gjør MemRead = 1 i enkeltsykelprosessoren?",
    answer: "Datminnet leser verdien på adressen fra ALU-en. Den leste verdien går til MemtoReg-multiplekseren.",
    explanation: "MemRead er 1 for lw og 0 for alle andre instruksjoner i denne prosessoren.",
  },
  {
    slug: "tdt4160-ctrl-memwrite", ...KONTROLL,
    question: "Hvilket kontrollsignal må være 1 for at sw skal skrive til minnet?",
    answer:
      "MemWrite. Datminnet skriver verdien fra rs2 til adressen fra ALU-en på klokkekanten.",
    distractors: ["MemRead", "RegWrite", "MemtoReg"],
  },
  {
    slug: "tdt4160-ctrl-branch", ...KONTROLL,
    question: "Hva gjør signalet Branch, og hvordan brukes det sammen med Zero?",
    answer:
      "Branch er 1 for beq. PCSrc = Branch AND Zero. Hvis begge er 1, hopper PC til PC + immediate.",
    explanation: "Zero-utgangen fra ALU-en er 1 når subtraksjonen gir 0, som betyr at rs1 og rs2 er like.",
  },
  {
    slug: "tdt4160-aluop", ...KONTROLL,
    question: "Hva er ALUOp, og hva betyr verdiene 00, 01 og 10?",
    answer:
      "- ALUOp = 00: add. Brukes for lw og sw, der ALU-en beregner adressen.\n" +
      "- ALUOp = 01: subtract. Brukes for beq, der ALU-en sammenligner registrene.\n" +
      "- ALUOp = 10: funct3 og funct7 bestemmer operasjonen. Brukes for R-type.",
    explanation: "ALU control kombinerer ALUOp med funct3 og funct7 for å gi det konkrete ALU-kontrollsignalet.",
  },
  {
    slug: "tdt4160-alu-kontroll", ...KONTROLL,
    question: "Hva bestemmer ALU control?",
    answer:
      "Hvilken operasjon ALU-en skal utføre. Den bestemmes av ALUOp fra hovedkontrollen, og for R-type av funct3 og funct7 fra instruksjonen.",
  },
  {
    slug: "tdt4160-ctrl-x", ...KONTROLL,
    question: "Hva betyr X i kontrolltabellen, og hvorfor er MemtoReg X for sw og beq?",
    answer:
      "X betyr «don't care»: verdien påvirker ikke resultatet.\n" +
      "For sw og beq skrives det ikke noe til registerfilen, fordi RegWrite er 0. Derfor spiller MemtoReg ingen rolle.",
  },
  {
    slug: "tdt4160-ctrl-tabell-r", ...KONTROLL,
    question: "Hvilke kontrollsignaler har R-type (for eksempel add, sub, slt) i enkeltsykelprosessoren?",
    answer:
      "- RegWrite = 1\n" +
      "- ALUSrc = 0\n" +
      "- MemRead = 0\n" +
      "- MemWrite = 0\n" +
      "- MemtoReg = 0\n" +
      "- Branch = 0 (PCSrc = 0)\n" +
      "- ALUOp = 10",
    explanation: "Resultatet fra ALU-en skrives til rd. Ingen minneaksess, og PC går til PC + 4.",
  },
  {
    slug: "tdt4160-ctrl-tabell-lw", ...KONTROLL,
    question: "Hvilke kontrollsignaler har lw i enkeltsykelprosessoren?",
    answer:
      "- RegWrite = 1\n" +
      "- ALUSrc = 1\n" +
      "- MemRead = 1\n" +
      "- MemWrite = 0\n" +
      "- MemtoReg = 1\n" +
      "- Branch = 0 (PCSrc = 0)\n" +
      "- ALUOp = 00",
    explanation: "ALU-en adderer rs1 og immediate for å få adressen. Dataene som leses fra minnet skrives til rd.",
  },
  {
    slug: "tdt4160-ctrl-tabell-sw", ...KONTROLL,
    question: "Hvilke kontrollsignaler har sw i enkeltsykelprosessoren?",
    answer:
      "- RegWrite = 0\n" +
      "- ALUSrc = 1\n" +
      "- MemRead = 0\n" +
      "- MemWrite = 1\n" +
      "- MemtoReg = X\n" +
      "- Branch = 0 (PCSrc = 0)\n" +
      "- ALUOp = 00",
    explanation: "Ingen register skrives. ALU-en beregner adressen, og verdien fra rs2 skrives til minnet.",
  },
  {
    slug: "tdt4160-ctrl-tabell-beq", ...KONTROLL,
    question: "Hvilke kontrollsignaler har beq i enkeltsykelprosessoren?",
    answer:
      "- RegWrite = 0\n" +
      "- ALUSrc = 0\n" +
      "- MemRead = 0\n" +
      "- MemWrite = 0\n" +
      "- MemtoReg = X\n" +
      "- Branch = 1 (PCSrc = Zero)\n" +
      "- ALUOp = 01",
    explanation: "ALU-en subtraherer rs2 fra rs1. Zero-utgangen avgjør om hoppet tas.",
  },
  // ---- Boolske uttrykk og busser ---------------------------------------------------------------------------
  {
    slug: "tdt4160-sum-av-produkt", ...LOGIKK,
    question: "Hvordan skriver man en sannhetstabell som et boolsk uttrykk på sum-av-produkt-form?",
    answer:
      "Lag ett produktledd (AND) for hver rad der utgangen er 1. Bruk variabelen der inngangen er 1, og den inverterte der inngangen er 0. Legg produktleddene sammen med OR.\n" +
      "Eksempel: XOR gir 1 for radene 10 og 01, så $Y = A\\bar{B} + \\bar{A}B$.",
    explanation: "Sum-av-produkt er en fast form som kan bygges direkte med AND-porter, en OR-port og inverterte innganger.",
  },
  {
    slug: "tdt4160-buss-notasjon", ...LOGIKK,
    question: "Hva er en buss i en digital krets, og hvordan adresseres enkeltlinjer?",
    answer:
      "En buss er flere ledninger som bærer relaterte signaler samlet, for eksempel et 32-bit dataord.\n" +
      "Enkeltlinjer adresseres med indeks: $A[3]$ er linje 3 i bussen A, og $A[7:0]$ er linjene 0 til 7.",
  },
];
