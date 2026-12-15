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
    slug: "tdt4160-ieee-bias", ...ALU,
    question: "Hva er bias i 32-bit IEEE 754, og hvorfor brukes den?",
    answer:
      "Bias er 127. Den lagrede eksponenten er $E = e + 127$, der $e$ er den faktiske eksponenten.\n" +
      "Eksponenten lagres da som et positivt tall, og flyttall kan sammenlignes bit for bit.",
    explanation: "Uten bias måtte eksponenten lagres i 2-komplement, og sammenligning av flyttall ble mer komplisert.",
  },
  {
    slug: "tdt4160-double-precision", ...ALU,
    question: "Hvordan skiller double precision (64 bit) seg fra single precision (32 bit)?",
    answer:
      "- Double precision: 1 fortegnsbit, 11 eksponentbit med bias 1023 og 52 mantissebit.\n" +
      "- Større eksponent gir et større område, og flere mantissebit gir høyere presisjon.",
  },
  {
    slug: "tdt4160-flyttall-avrunding", ...ALU,
    question: "Hvorfor kan flyttall gi avrundingsfeil?",
    answer:
      "Mantissen har et begrenset antall bit. Mange desimaltall, for eksempel 0,1, har en uendelig binær brøkdel og kan derfor ikke representeres nøyaktig.",
    explanation: "Avrundingsfeil oppstår både ved lagring og etter hver regneoperasjon. Feilene kan hope seg opp i lange beregninger.",
  },
  {
    slug: "tdt4160-flyttall-normalisert", ...ALU,
    question: "Hva betyr normalisert form for et flyttall?",
    answer:
      "Tallet skrives som $1{,}xxx \\cdot 2^{e}$, der det alltid er én ledende 1 før binærpunktet.\n" +
      "Normalisering gjør at hvert tall har én unik representasjon, og at den ledende 1-eren ikke trenger å lagres.",
  },
  {
    slug: "tdt4160-flyttall-addisjon", ...ALU,
    question: "Hva er de tre hovedstegene i flyttallsaddisjon?",
    answer:
      "1. Juster eksponentene: skift mantissen til det tallet med den minste eksponenten, slik at eksponentene blir like.\n" +
      "2. Legg sammen mantissene.\n" +
      "3. Normaliser resultatet, og avrund det til antall bit som finnes.",
    explanation: "Steg 1 kan gi tap av bit fra den minste mantissen, og det er en vanlig kilde til avrundingsfeil.",
  },
  {
    slug: "tdt4160-alu-subtraksjon", ...ALU,
    question: "Hvordan implementeres subtraksjon i en ALU som bare kan addere?",
    answer:
      "$a - b = a + \\bar{b} + 1$. ALU-en inverterer b (binvert), og setter bærebiten inn til 1 ($c_{inn} = 1$).",
    explanation: "Dette er to-komplement: $-b = \\bar{b} + 1$. Samme addisjonskrets brukes for både addisjon og subtraksjon.",
  },
  {
    slug: "tdt4160-alu-zero", ...ALU,
    question: "Hva er Zero-utgangen fra ALU-en, og hvordan brukes den ved beq?",
    answer:
      "Zero er 1 når resultatet fra ALU-en er 0.\n" +
      "Ved beq subtraheres rs2 fra rs1. Zero er 1 når registrene er like, og da tas hoppet.",
  },
  {
    slug: "tdt4160-alu-multiplikasjon", ...ALU,
    question: "Hvordan fungerer multiplikasjonsalgoritmen for heltall i maskinen (papirmetoden)?",
    answer:
      "- Product-registeret starter med multiplikatoren i nedre halvdel og 0 i øvre halvdel.\n" +
      "- Gjenta n ganger (n er antall bit):\n" +
      "  1. Hvis den minst signifikante biten i Product er 1, legg multiplikanden til den øvre halvdelen.\n" +
      "  2. Skift Product én bit til høyre.\n" +
      "- Etter n iterasjoner står produktet i Product.",
    explanation:
      "Hver bit i multiplikatoren gir en delsum, som er multiplikanden forskjøvet. Det samme gjør man for hånd med papir.",
  },
  {
    slug: "tdt4160-alu-produkt-stor", ...ALU,
    question: "Hvor mange bit trenger produktet av to n-bit tall?",
    answer: "Opptil $2n$ bit. Produktet av to n-bit tall kan ha dobbelt så mange bit som hver av faktorene.",
    explanation: "Derfor brukes et produktregister på $2n$ bit i multiplikasjonsmaskinen.",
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
    slug: "tdt4160-flersykel-fordel", ...FSD,
    question: "Hva er en fordel med flersykelprosessoren sammenliknet med enkeltsykelprosessoren?",
    answer:
      "Lavere areal: samme ALU og minne kan brukes til flere oppgaver i ulike sykluser.\n" +
      "Kortere klokkeperiode, siden hver syklus bare gjør én operasjon.",
    explanation: "Det er viktig å skille mellom areal og ytelse: flersykelprosessoren er ikke automatisk raskere, men den er mindre.",
  },
  {
    slug: "tdt4160-flersykel-vs-enkeltsykel-cpi", ...FSD,
    question: "Hvorfor er ikke flersykel nødvendigvis raskere enn enkeltsykel?",
    answer:
      "Flersykel har kortere klokkeperiode, men flere sykluser per instruksjon. CPU-tiden avhenger av både CPI og klokkeperiode.\n" +
      "Det som vinnes på klokkeperioden kan gå tapt på CPI.",
  },
  {
    slug: "tdt4160-flersykel-cpi-variasjon", ...FSD,
    question: "Hvorfor varierer CPI mellom instruksjonstyper i flersykelprosessoren?",
    answer:
      "Ulike instruksjoner trenger ulikt antall sykluser. R-type trenger 4, lw trenger 5, sw trenger 4 og beq trenger 3.\n" +
      "Gjennomsnittlig CPI er derfor en vektet sum over instruksjonsmiksen.",
  },
  {
    slug: "tdt4160-flersykel-ir", ...FSD,
    question: "Hva lagres i instruksjonsregisteret (IR) i flersykelprosessoren, og hvorfor?",
    answer:
      "Instruksjonen som er hentet fra minnet i sykel 1. Den brukes i de neste syklene til å dekode instruksjonen og til å styre kontrollsignalene.",
    explanation: "Minnet kan brukes til data i en senere syklus, så instruksjonen må lagres i IR for å ikke gå tapt.",
  },
  {
    slug: "tdt4160-flersykel-a-b", ...FSD,
    question: "Hva lagrer registrene A og B i flersykelprosessoren?",
    answer:
      "De holder verdiene som er lest fra registerfilen, rs1 og rs2.\n" +
      "ALU-en får inngangene fra A og B i de følgende syklene, og registerfilen er ikke koblet direkte til ALU-en. A og B er derfor mellomlagre som holder verdiene til ALU-en bruker dem.",
  },
  {
    slug: "tdt4160-flersykel-aluout-begrunnelse", ...FSD,
    question: "Hvorfor trengs ALUOut-registeret i flersykelprosessoren?",
    answer:
      "ALUOut holder resultatet fra ALU-en til en senere syklus. Det brukes til å skrive resultatet til registerfilen, eller til å holde adressen til minnet.",
    explanation: "ALU-en kan ikke både beregne resultatet og skrive det i samme syklus, siden alle enhetene gjenbrukes.",
  },
  {
    slug: "tdt4160-flersykel-sykel-1", ...FSD,
    question: "Hva skjer i sykel 1 i flersykelprosessoren?",
    answer:
      "Instruksjonen hentes: IR ← Minne[PC]. Samtidig beregnes PC + 4, og PC oppdateres.",
    explanation: "Sykel 1 er lik for alle instruksjonstyper.",
  },
  {
    slug: "tdt4160-flersykel-sykel-2", ...FSD,
    question: "Hva skjer i sykel 2 i flersykelprosessoren?",
    answer:
      "Instruksjonen dekodes, og registrene leses: A ← Reg[rs1] og B ← Reg[rs2]. Immediate beregnes, og en eventuell hoppadresse beregnes i ALUOut.",
  },
  {
    slug: "tdt4160-flersykel-sykel-3-r", ...FSD,
    question: "Hva skjer i sykel 3 for en R-type-instruksjon i flersykelprosessoren?",
    answer: "ALU utfører operasjonen på A og B, og resultatet lagres i ALUOut: ALUOut ← A op B.",
  },
  {
    slug: "tdt4160-flersykel-sykel-4-r", ...FSD,
    question: "Hva skjer i sykel 4 for en R-type-instruksjon i flersykelprosessoren?",
    answer: "Resultatet skrives til registerfilen: Reg[rd] ← ALUOut.",
  },
  {
    slug: "tdt4160-flersykel-lw-sykler", ...FSD,
    question: "Hva skjer i hver sykel for lw i flersykelprosessoren?",
    answer:
      "1. Hent instruksjonen: IR ← Minne[PC]\n" +
      "2. Dekod og les registre: A ← Reg[rs1], og immediate beregnes\n" +
      "3. Beregn adressen: ALUOut ← A + immediate\n" +
      "4. Les minnet: MDR ← Minne[ALUOut]\n" +
      "5. Skriv resultatet: Reg[rd] ← MDR",
    explanation: "lw bruker fem sykluser, og det er den lengste instruksjonen i flersykelprosessoren.",
  },
  {
    slug: "tdt4160-flersykel-sw-sykler", ...FSD,
    question: "Hva skjer i hver sykel for sw i flersykelprosessoren?",
    answer:
      "1. Hent instruksjonen: IR ← Minne[PC]\n" +
      "2. Dekod og les registre: A ← Reg[rs1], B ← Reg[rs2]\n" +
      "3. Beregn adressen: ALUOut ← A + immediate\n" +
      "4. Skriv til minnet: Minne[ALUOut] ← B",
    explanation: "sw har ingen registerskriving, så den bruker fire sykluser.",
  },
  {
    slug: "tdt4160-flersykel-beq-sykler", ...FSD,
    question: "Hva skjer i hver sykel for beq i flersykelprosessoren?",
    answer:
      "1. Hent instruksjonen: IR ← Minne[PC]\n" +
      "2. Dekod og les registre: A ← Reg[rs1], B ← Reg[rs2], og hoppadressen beregnes i ALUOut\n" +
      "3. Sammenlign: ALU subtraherer B fra A. Hvis Zero er 1, settes PC ← ALUOut.",
    explanation: "beq trenger tre sykluser. Hoppet avgjøres i den tredje syklusen.",
  },
  {
    slug: "tdt4160-flersykel-tilstandsdiagram", ...FSD,
    question: "Hva viser et tilstandsdiagram (FSM) for flersykelprosessoren?",
    answer:
      "Hvilke kontrollsignaler som er aktive i hver tilstand, og hvilken tilstand som kommer neste.\n" +
      "Neste tilstand avhenger av opcode, og kontrollenheten er en tilstandsmaskin.",
  },
  {
    slug: "tdt4160-flersykel-fordel-aluout-a-b", ...FSD,
    question: "Hvorfor kan flersykelprosessoren bruke én ALU flere ganger per instruksjon?",
    answer:
      "Hver instruksjon går gjennom flere sykluser, og ALU-en brukes i ulike sykluser til ulike formål: adresseberegning, hopp og operasjonen selv.",
    explanation: "Mellomresultatene lagres i registre (A, B, ALUOut, MDR), slik at ALU-en kan gjenbrukes uten å miste dataene.",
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
  {
    slug: "tdt4160-fixed-point", ...ALU,
    question: "Hva er fordeler og ulemper med fixed-point-tall sammenlignet med flyttall?",
    answer:
      "- Fordeler: enkel maskinvare, og operasjonene er like raske som heltallsaritmetikk. Det trengs ingen eksponent.\n" +
      "- Ulemper: kommaet står fast, så området og presisjonen er begrenset. Veldig store og veldig små tall kan ikke representeres samtidig.",
  },
  {
    slug: "tdt4160-divisjon-maskinvare", ...ALU,
    question: "Hvordan implementeres divisjon av binære tall i maskinvare?",
    answer:
      "Divisjon gjøres med en løkke som trekker fra divisoren og skifter ett steg hver gang. Hvert steg gir én bit i kvotienten, og det som er igjen til slutt, er resten.\n" +
      "Divisjon med 0 er ikke lov, og må håndteres som et unntak (avbrudd).",
    explanation: "Divisjon følger de samme prinsippene som multiplikasjon, men med subtraksjon i stedet for addisjon.",
  },
];
