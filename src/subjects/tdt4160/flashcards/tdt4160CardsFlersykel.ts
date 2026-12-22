// TDT4160: kort om ALU og flyttall, og om flersykelprosessorens datasti og sykler.
// Kildene er forelesning F5–F6, læreboka (kap. 3.5 og 4.5–4.6) og eksamensoppgavene om flersykelprosessor og flyttall.
import type { TdtCard } from "./tdt4160Cards.ts";

const ALU = { topic: "Flersykelprosessor", subtopic: "ALU og flyttall" } as const;
const FSD = { topic: "Flersykelprosessor", subtopic: "Flersykelprosessorens datasti" } as const;

export const tdt4160CardsFlersykel: TdtCard[] = [
  // ---- ALU og flyttall ----------------------------------------------------------------------------------
  {
    slug: "tdt4160-ieee-format", ...ALU,
    question: "Hvordan er et 32-bit flyttall i IEEE 754 (single precision) delt opp?",
    answer:
      "- 1 fortegnsbit (S)\n" +
      "- 8 eksponentbit (E)\n" +
      "- 23 mantissebit (F), også kalt fraksjon",
    explanation: "Mantissen lagrer bare brøkdelen. Den ledende 1-eren i normalisert form lagres ikke, og kalles den skjulte biten.",
  },
  {
    slug: "tdt4160-ieee-formel", ...ALU,
    question: "Hva er formelen for verdien til et normalisert 32-bit IEEE 754-flyttall?",
    answer:
      "$(-1)^{S} \\cdot (1 + F) \\cdot 2^{E - 127}$\n" +
      "- S: fortegnsbiten (0 for positiv, 1 for negativ)\n" +
      "- F: verdien av de 23 mantissebitene, som brøk\n" +
      "- E: den lagrede eksponenten, der $E - 127$ er den faktiske eksponenten",
  },
  {
    slug: "tdt4160-flyttall-normalisert", ...ALU,
    question: "Hva betyr normalisert form for et flyttall?",
    answer:
      "Tallet skrives som $1{,}xxx \\cdot 2^{e}$, der det alltid er én ledende 1 før binærpunktet.\n" +
      "Normalisering gjør at hvert tall har én unik representasjon, og at den ledende 1-eren ikke trenger å lagres.",
  },
  {
    slug: "tdt4160-alu-subtraksjon", ...ALU,
    question: "Hvordan implementeres subtraksjon i en ALU som bare kan addere?",
    answer:
      "$a - b = a + \\bar{b} + 1$. ALU-en inverterer b (binvert), og setter bærebiten inn til 1 ($c_{inn} = 1$).",
    explanation: "Dette er to-komplement: $-b = \\bar{b} + 1$. Samme addisjonskrets brukes for både addisjon og subtraksjon.",
  },

  // ---- Flersykelprosessorens datasti ---------------------------------------------------------------------
  {
    slug: "tdt4160-flersykel-hovedtrekk", ...FSD,
    question: "Hva er kjennetegnene til en flersykelprosessor?",
    answer:
      "- Hver instruksjon deles i flere sykluser, og hver syklus gjør én del av arbeidet.\n" +
      "- Klokkeperioden blir kortere, fordi hver syklus bare inneholder én operasjon.\n" +
      "- Enheter som ALU og minne gjenbrukes mellom syklusene, og det trengs færre enheter.\n" +
      "- Mellomresultater lagres i registre som IR, A, B, ALUOut og MDR.",
  },
  {
    slug: "tdt4160-flersykel-vs-enkeltsykel-cpi", ...FSD,
    question: "Hvorfor er ikke flersykel nødvendigvis raskere enn enkeltsykel?",
    answer:
      "Flersykel har kortere klokkeperiode, men flere sykluser per instruksjon. CPU-tiden avhenger av både CPI og klokkeperiode.\n" +
      "Det som vinnes på klokkeperioden kan gå tapt på CPI.",
  },
  {
    slug: "tdt4160-flersykel-aluout-begrunnelse", ...FSD,
    question: "Hvorfor trengs ALUOut-registeret i flersykelprosessoren?",
    answer:
      "ALUOut holder resultatet fra ALU-en til en senere syklus. Det brukes til å skrive resultatet til registerfilen, eller til å holde adressen til minnet.",
    explanation: "ALU-en kan ikke både beregne resultatet og skrive det i samme syklus, siden alle enhetene gjenbrukes.",
  },
  {
    slug: "tdt4160-flersykel-tilstandsdiagram", ...FSD,
    question: "Hva viser et tilstandsdiagram (FSM) for flersykelprosessoren?",
    answer:
      "Hvilke kontrollsignaler som er aktive i hver tilstand, og hvilken tilstand som kommer neste.\n" +
      "Neste tilstand avhenger av opcode, og kontrollenheten er en tilstandsmaskin.",
  },
  // ---- Kontrollsignaler i flersykelprosessoren ------------------------------------------------------------
  {
    slug: "tdt4160-flersykel-kontrollsignaler", ...FSD,
    question: "Hva styrer kontrollsignalene PCWrite, IorD, IRWrite, ALUSrcA og ALUSrcB i flersykelprosessoren?",
    answer:
      "- PCWrite: skriver ny verdi til PC\n" +
      "- IorD: velger adressen til minnet, enten PC (for instruksjonen) eller ALUOut (for data)\n" +
      "- IRWrite: lagrer instruksjonen fra minnet i IR\n" +
      "- ALUSrcA: velger første ALU-inngang, enten A eller PC\n" +
      "- ALUSrcB: velger andre ALU-inngang, enten B, konstanten 4 eller immediate",
    explanation: "MemRead, MemWrite, MemToReg og RegWrite styrer resten av stegene. Samme signal kan ha ulik verdi i ulike sykluser.",
  },
];
