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
    slug: "tdt4160-nullutvidelse-vs-fortegnsutvidelse", ...BIN,
    question: "Hva er forskjellen mellom nullutvidelse og fortegnsutvidelse?",
    answer:
      "- Nullutvidelse: de nye bitene settes til 0. Brukes for tall uten fortegn.\n" +
      "- Fortegnsutvidelse: de nye bitene får verdien til fortegnsbiten. Brukes for 2-komplement-tall.",
  },

  // ---- RISC-V og maskinkode ----------------------------------------------------------------------------

  // ---- Kontrollflyt og funksjonskall -----------------------------------------------------------------
  {
    slug: "tdt4160-stakk-funksjonskall", ...FLOW,
    question: "Hva må lagres på stakken i et funksjonskall, og hvorfor?",
    answer:
      "- Returadressen, hvis funksjonen selv kaller andre funksjoner\n" +
      "- Registre som funksjonen endrer og som kalleren trenger senere (callee-saved)\n" +
      "- Lokale variabler som ikke får plass i registrene",
    explanation: "Stakkpekeren sp (x2) peker på toppen av stakken. Ved retur gjenopprettes verdiene før funksjonen fortsetter kalleren.",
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
];
