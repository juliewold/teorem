// Eksamensoppgavene i TDT4160, løst med korte eksempler og mellomregninger. Tallene er regnet ut for hånd, og
// oppgavene er laget for å ligne på de som står i eksamenene (kilde). Eksempel 16–18 følger oppgavene i de tidligere eksamenene.
export type Eksempel = {
  tittel: string;
  kilde?: string; // hvilken eksamen oppgaven ligner på
  oppgave: string;
  steg: string[];
  svar: string;
};

export const EKSEMPLER: Eksempel[] = [
  {
    tittel: "Binær, desimal og heks",
    kilde: "Ord. 25 oppg. 1, Kont. 26 oppg. 1",
    oppgave: "Skriv 0x7FB i binær og desimal, og 45 i binær og heksadesimal.",
    steg: [
      "Heks: hvert siffer er fire bit. 7 = 0111, F = 1111, B = 1011. Binært: 0111 1111 1011.",
      "Desimal: 7 · 16² + 15 · 16 + 11 = 1792 + 240 + 11 = 2043.",
      "45 = 32 + 8 + 4 + 1, så binært 0010 1101. Gruppert i fire gir det 0x2D.",
    ],
    svar: "0x7FB = 0111 1111 1011 = 2043.  45 = 0010 1101 = 0x2D.",
  },
  {
    tittel: "2-er-komplement og fortegnsutvidelse",
    oppgave: "Skriv −5 i 8 bit med 2-er-komplement. Utvid til 12 bit.",
    steg: [
      "5 = 0000 0101.",
      "Inverter: 1111 1010. Legg til 1: 1111 1011 = 0xFB.",
      "Sjekk: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5.",
      "Utvid: kopier fortegnsbiten til venstre, 1111 1111 1011 = 0xFFB. Verdien er fortsatt −5.",
    ],
    svar: "−5 = 1111 1011 (8 bit). Med 12 bit: 1111 1111 1011.",
  },
  {
    tittel: "Overflyt",
    oppgave: "Hva blir 0111 1111 + 0000 0001 i 8 bit med fortegn? Er det overflyt?",
    steg: [
      "Summen er 1000 0000.",
      "Bærtall inn i fortegnsbiten: 1. Bærtall ut av fortegnsbiten: 0.",
      "De er ulike, så det er overflyt. Resultatet −128 er feil, fordi 127 + 1 = 128 ikke får plass.",
    ],
    svar: "1000 0000 = −128, og det er overflyt.",
  },
  {
    tittel: "Assembly til maskinkode",
    kilde: "Kont. 26 oppg. 1.1 og 1.2",
    oppgave: "Oversett add x11, x13, x14 til maskinkode i heks. Tabellen i oppgaven gir opcode, funct3 og funct7.",
    steg: [
      "Formatet er R. Fra tabellen: opcode 0110011, funct3 000, funct7 0000000.",
      "rd = x11 = 01011. rs1 = x13 = 01101. rs2 = x14 = 01110.",
      "Sett sammen: 0000000 · 01110 · 01101 · 000 · 01011 · 0110011.",
      "Gruppert i fire: 0000 0000 1110 0110 1000 0101 1011 0011.",
    ],
    svar: "0x00E685B3",
  },
  {
    tittel: "Maskinkode tilbake til assembly",
    kilde: "Kont. 26 oppg. 1.2 og 1.3",
    oppgave: "Hva er instruksjonen 0x40B50533?",
    steg: [
      "Binært: 0100 0000 1011 0101 0000 0101 0011 0011.",
      "Opcode (bit 6–0) = 0110011, så det er en R-type. funct3 = 000.",
      "funct7 (bit 31–25) = 0100000, og det er sub (ikke add). rs2 = 01011 = x11. rs1 = 01010 = x10.",
      "rd (bit 11–7) = 01010 = x10.",
    ],
    svar: "sub x10, x10, x11",
  },
  {
    tittel: "Pseudoinstruksjoner med referansekortet",
    oppgave: "Oversett li x5, 0x12345678 til RISC-V-instruksjoner.",
    steg: [
      "På referansekortet står li rd, imm som lui + addi når konstanten er stor.",
      "Del 0x12345678: øvre 20 bit er 0x12345, nedre 12 bit er 0x678.",
      "Bit 11 i 0x678 er 0, så addi fortegnsutvider ikke, og den øvre delen står som den er. Hvis bit 11 hadde vært 1, måtte den øvre delen økes med 1.",
    ],
    svar: "lui x5, 0x12345   og   addi x5, x5, 0x678",
  },
  {
    tittel: "CPI, kjøretid og speedup",
    oppgave: "Et program har 10⁹ instruksjoner og CPI 2 på en maskin med 1 GHz. En ny maskin har CPI 1,6 og 1,25 GHz. Hva er speedup?",
    steg: [
      "Gammel tid: IC · CPI · T = 10⁹ · 2 · 1 ns = 2 s.",
      "Ny tid: 10⁹ · 1,6 · 0,8 ns = 1,28 s. Perioden 1/1,25 GHz er 0,8 ns.",
      "Speedup = gammel tid / ny tid = 2 / 1,28 ≈ 1,56.",
    ],
    svar: "Den nye maskinen er ca. 1,56 ganger raskere.",
  },
  {
    tittel: "Kontrollsignaler for sw",
    kilde: "Kont. 26 oppg. 2.1",
    oppgave: "Hva er kontrollsignalene for sw x4, 32(x7) i enkeltsykelprosessoren?",
    steg: [
      "sw skriver til minnet: MemWrite = 1. Den skriver ikke til register: RegWrite = 0, og MemRead = 0.",
      "Adressen er x7 + 32, så ALU-en tar immediate: ALUSrc = 1.",
      "ALU-en adderer, så ALUOp = 00. Det er ikke noe hopp: PCSrc = 0.",
      "Ingen registerskriving, så MemtoReg er X (don’t care).",
    ],
    svar: "RegWrite 0, ALUSrc 1, PCSrc 0, MemWrite 1, MemRead 0, MemtoReg X, ALUOp0 0, ALUOp1 0.",
  },
  {
    tittel: "Følge en instruksjon gjennom datastien",
    oppgave: "Følg lw x9, 8(x14) gjennom enkeltsykelprosessoren.",
    steg: [
      "IF: PC peker på instruksjonen, og den hentes fra instruksjonsminnet. PC øker med 4.",
      "ID: kontrollenheten leser opcoden. Registrene x14 leses, og immediate 8 utvides til 32 bit.",
      "EX: ALU-en beregner x14 + 8, som gir adressen. ALUSrc = 1 og ALUOp = 00.",
      "MEM: data leses fra minneadressen. MemRead = 1.",
      "WB: verdien skrives til x9. RegWrite = 1 og MemtoReg = 1.",
    ],
    svar: "Instruksjonen lw x9 = minne[x14 + 8] tar fem steg, og resultatet kommer i x9.",
  },
  {
    tittel: "IEEE 754: fra heks til desimal og tilbake",
    kilde: "Kont. 26 oppg. 3.1–3.4",
    oppgave: "Hva er 0x410C0000? Og hva er 6,5 i heks?",
    steg: [
      "0x410C0000 = 0 | 10000010 | 0001100 0000…. Fortegn 0 (positiv).",
      "Eksponent: 1000 0010 = 130. Verdien er 2^(130 − 127) = 2³.",
      "Fraksjon: 0001100… = 2⁻⁴ + 2⁻⁵ = 0,09375. Verdien er 1,09375 · 8 = 8,75.",
      "6,5 = 110,1 = 1,101 · 2². Eksponent: 2 + 127 = 129 = 1000 0001.",
      "Fraksjon 101 og nuller: 0 | 10000001 | 10100000000000000000000 = 0100 0000 1101 0000 … = 0x40D00000.",
    ],
    svar: "0x410C0000 = 8,75.  6,5 = 0x40D00000.",
  },
  {
    tittel: "Samlebånd: fylle inn diagrammet",
    oppgave: "Tegn samlebåndsdiagrammet for lw x1, 0(x2) etterfulgt av add x3, x1, x4. Med videresending.",
    steg: [
      "lw: IF i syklus 1, ID 2, EX 3, MEM 4, WB 5.",
      "add: IF i syklus 2, ID 3. add trenger x1 i EX, men lw har den først etter MEM i syklus 4.",
      "Med videresending fra MEM/WB kan add få verdien i syklus 5, så ID holdes i syklus 3 og 4. Det er én stans (load-use).",
      "add: IF 2, ID 3–4 (stans), EX 5, MEM 6, WB 7.",
    ],
    svar: "Én stans. Uten videresending må add vente til lw skriver x1, og det gir to stanser i dette oppsettet.",
  },
  {
    tittel: "Avhengigheter og videresending",
    oppgave: "add x5, x1, x2 ; sub x6, x5, x3 ; or x7, x5, x4. Hvilke farer er det, og hvordan løses de?",
    steg: [
      "sub bruker x5 rett etter add. Verdien finnes i EX/MEM når sub er i EX. Videresend fra EX/MEM (kode 10).",
      "or bruker x5 to sykler etter add. Verdien finnes i MEM/WB. Videresend fra MEM/WB (kode 01).",
      "Ingen av instruksjonene trenger stans, fordi resultatet av add er ferdig før det brukes i EX.",
    ],
    svar: "To RAW-farer, begge løst med videresending. Ingen stanser.",
  },
  {
    tittel: "Telle klokkesykler",
    oppgave: "Hvor mange klokkesykler tar 5 instruksjoner i et 5-stegs samlebånd med 2 stanser?",
    steg: [
      "Uten farer: n + 4 = 5 + 4 = 9 sykler, fordi det tar fire sykler å fylle og tømme samlebåndet.",
      "Hver stans legger til én syklus: 9 + 2 = 11.",
    ],
    svar: "11 klokkesykler.",
  },
  {
    tittel: "Dele adressen i tag, indeks og offset",
    kilde: "Kont. 26 oppg. 6.3",
    oppgave: "Direktetilordnet hurtigbuffer på 1 KiB med 16 byte per blokk. 32-bit adresser. Del adressen 0x12345678.",
    steg: [
      "Offset: 16 byte per blokk gir log₂16 = 4 bit.",
      "Antall sett: 1 KiB / 16 byte = 64, så indeks = log₂64 = 6 bit.",
      "Tag: 32 − 6 − 4 = 22 bit.",
      "Offset = 0x8. Indeks = (0x12345678 >> 4) & 63 = 0x27 = 39. Tag = 0x12345678 >> 10 = 0x48D15.",
    ],
    svar: "Tag 0x48D15, indeks 39, offset 8.",
  },
  {
    tittel: "Treff, bom og erstatning",
    oppgave: "2-veis settassosiativt sett med LRU. Tilgangene A, B, C og A går alle til samme sett. Hvor mange bom?",
    steg: [
      "A: bom. Legg A i vei 1.",
      "B: bom. Legg B i vei 2.",
      "C: bom. Begge veiene er opptatt. LRU er A, den minst brukte, så A kastes og C legges i vei 1.",
      "A: bom igjen. Nå er B den minst brukte, så B kastes.",
    ],
    svar: "Fire bom av fire tilganger. Ingen treff.",
  },
  {
    tittel: "AMAT med to nivåer",
    kilde: "Kont. 26 oppg. 6.1–6.2",
    oppgave: "Nivå 1: latens 2, treffrate 90 %. Nivå 2: latens 15, treffrate 50 %. Minnet har latens 50. Hva er AMAT?",
    steg: [
      "AMAT = T₁ + m₁ · (T₂ + m₂ · T_minne) = 2 + 0,10 · (15 + 0,50 · 50).",
      "Inne i parentesen: 15 + 25 = 40.",
      "AMAT = 2 + 0,10 · 40 = 2 + 4 = 6 klokkesykler.",
    ],
    svar: "6 klokkesykler.",
  },
  {
    tittel: "Virtuell til fysisk adresse",
    oppgave: "32-bit adresser, 4 KiB sider. Virtuell adresse 0x00403A7C. Sidetabellen sier at VPN 0x403 ligger i rammen 0x1F2. Finn den fysiske adressen.",
    steg: [
      "Offset er de 12 nederste bitene: 0xA7C.",
      "VPN = 0x00403A7C >> 12 = 0x403.",
      "Slå opp 0x403 i sidetabellen: 0x1F2. Dette er PPN.",
      "PA = PPN · 0x1000 + offset = 0x1F2000 + 0xA7C = 0x1F2A7C.",
    ],
    svar: "0x1F2A7C",
  },
  {
    tittel: "Størrelsen på sidetabellen",
    kilde: "Sommer 2023 (Kont. 23) oppg. 6",
    oppgave: "32-bit adresser, 4 KiB sider, 4 GB fysisk minne og 12 bit ekstra informasjon per rad. Hvor stor er sidetabellen?",
    steg: [
      "Antall rader: 2³² / 2¹² = 2²⁰.",
      "Hver rad: 20 bit for rammenummeret og 12 bit ekstra, til sammen 32 bit = 4 byte.",
      "Størrelse: 2²⁰ · 4 byte = 4 MB.",
      "Med 64-bit adresser blir tabellen for stor. Derfor brukes flernivå-sidetabeller.",
    ],
    svar: "4 MB",
  },
  {
    tittel: "Amdahl og Roofline",
    oppgave: "Toppytelse 100 GFLOP/s, båndbredde 20 GB/s. Programmet har OI = 0,5 FLOP/byte. Er det minnebundet?",
    steg: [
      "Vendepunktet er 100 / 20 = 5 FLOP/byte.",
      "Ytelse = min(100, 20 · 0,5) = min(100, 10) = 10 GFLOP/s.",
      "OI er under vendepunktet, så programmet er minnebundet.",
    ],
    svar: "10 GFLOP/s, og minnebundet.",
  },
];
