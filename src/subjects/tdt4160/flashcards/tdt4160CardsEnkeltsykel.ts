// TDT4160: kort om logiske kretser, registre og klokke, enkeltsykelprosessorens datasti og kontrollsignaler.
// Kildene er forelesning E1, E2 og F4, læreboka (kap. 4.1–4.4) og eksamensoppgavene om enkeltsykelprosessoren.
// Hele datastien vises som én figur, i stedet for ett kort per komponent.
import type { TdtCard } from "./tdt4160Cards.ts";

const LOGIKK = { topic: "Enkeltsykelprosessor", subtopic: "Logiske kretser" } as const;
const REG = { topic: "Enkeltsykelprosessor", subtopic: "Registre og klokke" } as const;
const ESD = { topic: "Enkeltsykelprosessor", subtopic: "Enkeltsykelprosessorens datasti" } as const;
const KONTROLL = { topic: "Enkeltsykelprosessor", subtopic: "Kontrollsignaler" } as const;

export const tdt4160CardsEnkeltsykel: TdtCard[] = [
  // ---- Logiske kretser ------------------------------------------------------------------------------------
  {
    slug: "tdt4160-mux", ...LOGIKK,
    question: "Hva gjør en multiplekser, og hva er forskjellen mellom en multiplekser og en dekoder?",
    answer:
      "- Multiplekser: velger én av flere innganger og sender den til utgangen, styrt av et velgesignal. En 2:1-mux gir $Y = S ? I_1 : I_0$.\n" +
      "- Dekoder: gjør en n-bit kode om til ett av $2^n$ utganger, der bare den utgangen som svarer til koden er aktiv.",
    explanation: "Multiplekseren er den som velger hvilken datakilde som går inn i ALU-en eller skrives til registerfilen.",
  },
  {
    slug: "tdt4160-kombinatorisk-sekvensiell", topic: "Enkeltsykelprosessor", subtopic: "Logiske kretser",
    question: "Hva er forskjellen mellom kombinatorisk og sekvensiell logikk?",
    answer:
      "- Kombinatorisk logikk: utgangen avhenger bare av de nåværende inngangene. Kretsen har ingen minne (for eksempel AND, OR og mux).\n" +
      "- Sekvensiell logikk: utgangen avhenger også av lagret tilstand fra tidligere. Kretsen har minne (lås eller vippe), og det styres ofte av klokke.",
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

  // ---- Enkeltsykelprosessorens datasti ----------------------------------------------------------------
  {
    slug: "tdt4160-enkeltsykel-hovedtrekk", ...ESD,
    question: "Hva er kjennetegnene til en enkeltsykelprosessor?",
    answer:
      "- Hver instruksjon fullføres på én klokkesyklus, så CPI er 1.\n" +
      "- Klokkeperioden må være lang nok for den tregeste instruksjonen, for eksempel lw.\n" +
      "- Hver enhet brukes bare én gang per instruksjon, så det trengs maskinvare for alle instruksjonstyper.",
    explanation: "Den lange klokkeperioden er den største ulempen. Flersykelprosessoren løser det ved å gjenbruke enheter over flere sykluser.",
    figureKey: "t4160-enkeltsykel",
  },
  {
    slug: "tdt4160-enkeltsykel-vs-flersykel", ...ESD,
    question: "Hva er hovedforskjellen mellom enkeltsykel og flersykel?",
    answer:
      "- Enkeltsykel: én instruksjon per klokkesyklus, CPI er 1, lang klokkeperiode og mye maskinvare.\n" +
      "- Flersykel: én instruksjon over flere sykluser, kortere klokkeperiode, enheter gjenbrukes mellom syklusene og CPI varierer mellom instruksjonstyper.",
  },
  {
    slug: "tdt4160-klokke-kritisk-sti", ...ESD,
    question: "Hvorfor blir klokkeperioden lang i enkeltsykelprosessoren?",
    answer:
      "Hver instruksjon må fullføres i én syklus. Klokkeperioden må derfor være lang nok for den tregeste instruksjonen, som er lw: hent instruksjon, les register, beregn adresse, les minne og skriv tilbake.",
  },

  // ---- Kontrollsignaler ----------------------------------------------------------------------------------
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
  // ---- Boolske uttrykk og busser ---------------------------------------------------------------------------
];
