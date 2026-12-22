// Underemnene T1.1–T3.3 i pensumoppsummeringen. Figurene er gjenbrukt fra forelesningene, og tallene i figurene er de
// samme som i forelesningene. Tekst skal være kort: det studenten må kunne, og hvor det brukes på eksamen.
import type { Hovedtema } from "./typer";
import {
  FigurAbstraksjon, FigurBitByteOrd, FigurFemKomponenter, FigurInstruksjonssyklus, FigurLagretProgram,
  FigurPrefiks, FigurProduksjon,
} from "../forelesning-01/lec1-figurer";
import { FigurMaskintyper } from "../forelesning-01/lec1-visuelt";
import {
  FigurAmdahl, FigurAmdahlTak, FigurAmdahlTidslinje, FigurEnergi, FigurFortegnsutvidelse, FigurHexBit,
  FigurInstruksjonsfelt, FigurIronLaw, FigurIronLawSteg, FigurKjerner, FigurKjoretidOgGjennomstromning,
  FigurKlokke, FigurLwAdresse, FigurOrdIMinnet, FigurOverflyt, FigurPlassverdi, FigurSkift, FigurTwosComplement,
} from "../forelesning-02/lec2-figurer";
import { FigurBeqHopp, FigurFormater, FigurKallSekvens, FigurRegisterRoller } from "../forelesning-03/lec3-visuelt";
import { OppstartFigur } from "../forelesning-03/lec3-figurer";
import { MinneLab } from "../forelesning-03/lec3-minne";
import { DatastiLab } from "../forelesning-04/lec4-datasti";
import { FigurAluKontroll, FigurKontrollord, FigurMultipleksere } from "../forelesning-04/lec4-visuelt";
import {
  FigurAlu32, FigurBnegate, FigurEnBitAlu, FigurFixedPoint, FigurFulladder, FigurHalvadder,
  FigurMultiplikasjonsmaskin, FigurNullDeteksjon, FigurRippel, FigurSlt,
} from "../forelesning-05/lec5-visuelt";
import { FigurTallinje } from "../forelesning-06/lec6-visuelt";
import {
  FigurBitvis, FigurBuss, FigurDekoder, FigurMux, FigurSopKrets, FigurSubtraksjon,
} from "../forelesning-e1/e1-figurer";
import { FigurPorter } from "./figurer-nye";

export const TEMA_T1_T3: Hovedtema[] = [
  {
    nr: 1,
    navn: "Introduksjon og ytelse",
    ingress: "Ytelse måles i kjøretid, og kjøretid er antall instruksjoner, CPI og klokkeperiode ganget sammen. Den formelen brukes i nesten alle oppgavene.",
    emner: [
      {
        kode: "T1.1",
        navn: "Datamaskintyper og de sju store ideene",
        mal: "Kjenne de sju datamaskintypene, de sju store ideene og størrelsene i GB og GiB.",
        figurer: [
          { tekst: "De sju datamaskintypene. Hver type har sin egen balanse mellom ytelse, pris og energi.", Komp: FigurMaskintyper },
          { tekst: "Prefiks: GB er 10⁹ byte, og GiB er 2³⁰ byte. Stolpene har riktig skala.", Komp: FigurPrefiks },
          { tekst: "Bit, byte og ord. Et 32-bit ord er fire byte.", Komp: FigurBitByteOrd },
        ],
        begreper: [
          { ord: "Bit og byte", forklaring: "Et bit er 0 eller 1. En byte er 8 bit." },
          { ord: "Ord", forklaring: "I RISC-V er et ord 32 bit, altså fire byte." },
          { ord: "De sju store ideene", forklaring: "Abstraksjon, det vanlige tilfellet skal være raskt, parallellitet, samlebånd, prediksjon, hierarki og redundans." },
        ],
        formler: [
          { formel: "1 GB = 10⁹ byte      1 GiB = 2³⁰ byte ≈ 1,074 · 10⁹ byte", forklaring: "GiB er ca. 7 % større enn GB. Sjekk hvilken du må bruke." },
        ],
        kunnskap: [
          { tekst: "De sju datamaskintypene og viktigste egenskapene", type: "maa" },
          { tekst: "De sju store ideene i datamaskinarkitektur", type: "maa" },
          { tekst: "Forskjellen på GB og GiB, og bruk av rett prefiks", type: "maa" },
        ],
        eksamen: "Ingen egne oppgaver. Kan komme som faktaspørsmål.",
      },
      {
        kode: "T1.2",
        navn: "Under overflaten",
        mal: "Kjenne rollene til programvare, de fem hovedkomponentene, prinsippet om lagrede program og produksjonen av brikker.",
        figurer: [
          { tekst: "De fem hovedkomponentene. Kontrollen har instruksjonsfargen, datastien har resultatfargen, og minnet har minnefargen.", Komp: FigurFemKomponenter },
          { tekst: "Lagrede program: instruksjoner og data ligger i samme minne, og PC peker på neste instruksjon.", Komp: FigurLagretProgram },
          { tekst: "Instruksjonssyklusen: hent, dekod, utfør og øk PC.", Komp: FigurInstruksjonssyklus },
          { tekst: "Hvert nivå bruker nivået under gjennom et grensesnitt. Det er slik en datamaskin er bygget i lag.", Komp: FigurAbstraksjon },
          { tekst: "Produksjon av integrerte kretser: materiale, prosess, test og resultat.", Komp: FigurProduksjon },
        ],
        begreper: [
          { ord: "Applikasjonsprogramvare", forklaring: "Programmet brukeren bruker, for eksempel en nettleser." },
          { ord: "Systemprogramvare", forklaring: "Operativsystemet, som fordeler maskinvaren, og kompilatoren, som oversetter høynivåkode til assembly." },
          { ord: "Lagret program", forklaring: "Instruksjonene er tall i minnet, akkurat som data. PC (programteller) peker på neste instruksjon." },
        ],
        regler: [
          "Instruksjonssyklus: 1) hent instruksjonen som PC peker på, 2) dekod den, 3) utfør den, 4) sett PC = PC + 4 (eller hopp).",
        ],
        kunnskap: [
          { tekst: "De fem hovedkomponentene: inn, ut, minne, datasti og kontroll", type: "maa" },
          { tekst: "Prinsippet om lagrede program", type: "maa" },
          { tekst: "Rollen til operativsystemet og kompilatoren", type: "maa" },
          { tekst: "Produksjonsprosessen for integrerte kretser (gjengi i grove trekk)", type: "maa" },
        ],
        eksamen: "Ingen spesielt relevante oppgaver.",
      },
      {
        kode: "T1.3",
        navn: "Ytelse",
        mal: "Bruke The Iron Law til å forutsi kjøretid, skille kjøretid fra gjennomstrømning og forstå effekt og spenning.",
        figurer: [
          { tekst: "The Iron Law: kjøretid = instruksjoner × CPI × klokkeperiode.", Komp: FigurIronLaw },
          { tekst: "Regneeksempel med tall: 2 · 10⁹ instruksjoner, CPI 1,5 og 2 GHz gir 1,5 s.", Komp: FigurIronLawSteg },
          { tekst: "Kjøretid og gjennomstrømning er ikke det samme. Én kjerne og fire kjerner gir ulik gjennomstrømning.", Komp: FigurKjoretidOgGjennomstromning },
          { tekst: "Energi er effekt ganger tid. Arealet under effekten er energien.", Komp: FigurEnergi },
          { tekst: "Klokkeperioden er tiden mellom to like punkter. Høyere frekvens gir kortere periode.", Komp: FigurKlokke },
        ],
        begreper: [
          { ord: "IC", forklaring: "Antall instruksjoner som kjøres." },
          { ord: "CPI", forklaring: "Gjennomsnittlig antall klokkesykler per instruksjon." },
          { ord: "Kjøretid og gjennomstrømning", forklaring: "Kjøretid er tiden for ett program. Gjennomstrømning er hvor mange programmer som blir ferdige per tidsenhet." },
          { ord: "Testprogramsamling", forklaring: "Et sett med standardprogrammer (benchmark) som brukes til å sammenlikne maskiner på samme grunnlag." },
          { ord: "Effekt og spenning", forklaring: "Dynamisk effekt øker med spenningen i andre potens og med klokkefrekvensen." },
        ],
        formler: [
          { formel: "CPU-tid = IC × CPI × T_klokke = (IC × CPI) / f", forklaring: "T_klokke = 1/f. Enhetene må passe: Hz er sykler per sekund." },
          { formel: "Hastighetsøkning = gammel tid / ny tid", forklaring: "Tall større enn 1 betyr at den nye maskinen er raskere." },
          { formel: "P_dyn ∝ V² · f", forklaring: "Lav spenning gir mye mindre effekt. Det er grunnen til at klokkefrekvensen ofte senkes." },
        ],
        regler: [
          "1) Finn IC, CPI og f. 2) Regn T_klokke = 1/f. 3) Multipliser de tre. 4) Sjekk at svaret har riktig enhet (sekunder).",
          "Hvis CPI halveres og f dobles, halveres kjøretiden.",
        ],
        tabell: {
          tekst: "Hva en endring gjør med kjøretiden (de andre faktorene er uendret):",
          overskrift: ["Endring", "Kjøretid", "Merk"],
          rader: [
            ["IC går ned", "Går ned", "Kompilatoren kan gi færre instruksjoner, men CPI kan øke."],
            ["CPI går ned", "Går ned", "Typisk ved bedre maskinvare, for eksempel samlebånd."],
            ["f går opp", "Går ned", "Gir mer effekt, og CPI og IC er uendret."],
          ],
        },
        kunnskap: [
          { tekst: "The Iron Law, og bruk av den på endringer i arkitekturen", type: "maa" },
          { tekst: "Forskjellen på kjøretid og gjennomstrømning", type: "maa" },
          { tekst: "Hvordan spenning og klokkefrekvens påvirker effekt", type: "grunn" },
          { tekst: "Hva en testprogramsamling er", type: "grunn" },
        ],
        eksamen: "Kont. 26 oppg. 5.5 (optimalisering), Ord. 24 oppg. 5.4.",
      },
      {
        kode: "T1.4",
        navn: "Parallelle datamaskiner og Amdahls lov",
        mal: "Forklare hvorfor nesten alle datamaskiner har flere kjerner, og bruke Amdahls lov.",
        figurer: [
          { tekst: "Samme arbeid på én kjerne og på fire kjerner.", Komp: FigurKjerner },
          { tekst: "Amdahls lov som tidslinje: bare den delen som er forbedret, blir raskere.", Komp: FigurAmdahlTidslinje },
          { tekst: "Den serielle delen setter et tak for speedup. Speedup kan ikke bli høyere enn 1 / (1 − p). Den serielle delen setter taket.", Komp: FigurAmdahlTak },
          { tekst: "Interaktiv oppgave: flytt andelen som kan forbedres, og se hvordan speedup endrer seg.", Komp: FigurAmdahl },
        ],
        begreper: [
          { ord: "Flerkjerne", forklaring: "Flere prosessorkjerner på én brikke. Uavhengige programmer kan kjøre samtidig uten at de må synkroniseres." },
          { ord: "Seriell del", forklaring: "Den delen av programmet som ikke kan parallelliseres eller forbedres." },
        ],
        formler: [
          { formel: "S = 1 / ((1 − p) + p / s)", forklaring: "p er andelen av kjøretiden som forbedres, og s er hvor mange ganger raskere den delen blir." },
          { formel: "S ≤ 1 / (1 − p)", forklaring: "Øvre grense. Uansett hvor stor s er, kan S ikke bli større enn dette." },
        ],
        regler: [
          "Eksempel: p = 0,8 og s = 4. S = 1 / (0,2 + 0,8/4) = 1 / 0,4 = 2,5. Taket er 1 / 0,2 = 5.",
        ],
        kunnskap: [
          { tekst: "Hvorfor nesten alle datamaskiner har flere kjerner", type: "maa" },
          { tekst: "Amdahls lov, med formel", type: "maa" },
        ],
        eksamen: "Ingen spesielt relevante oppgaver i læringsutbyttedokumentet. Amdahl brukes likevel i T7.1.",
      },
    ],
  },
  {
    nr: 2,
    navn: "Instruksjonssett",
    ingress: "Instruksjonssettet er grensesnittet mellom programvare og maskinvare. Her lærer du RISC-V: formatene, tallrepresentasjon og hvordan en funksjon kalles.",
    emner: [
      {
        kode: "T2.1",
        navn: "Instruksjoner",
        mal: "Oversette mellom assembly og maskinkode i begge retninger, kjenne de seks instruksjonsformatene og forstå hvordan instruksjoner lagres og styrer flyten.",
        figurer: [
          { tekst: "De seks formatene med samme bit-skala. Samme kolonne betyr det samme i flere formater.", Komp: FigurFormater },
          { tekst: "Feltene i add x11, x13, x14. Hvert felt har sin farge, og bitene står fra 31 til 0.", Komp: FigurInstruksjonsfelt },
          { tekst: "Et 32-bit ord i minnet er fire byte. Neste ord ligger fire adresser lenger fram.", Komp: FigurOrdIMinnet },
          { tekst: "Beslutninger: beq med offset +8 hopper over én instruksjon når verdiene er like.", Komp: FigurBeqHopp },
        ],
        begreper: [
          { ord: "Designprinsippene", forklaring: "1) Enkelhet gir regelmessighet. 2) Mindre er raskere. 3) Gode design krever gode kompromisser (prinsipp 3 står i F3)." },
          { ord: "Instruksjonsformat", forklaring: "R, I, S, SB, U og UJ. Alle er 32 bit, og plasseringen av feltene følger formatet." },
          { ord: "Registre", forklaring: "x0–x31. x0 er alltid 0." },
        ],
        formler: [
          { formel: "R:  funct7 | rs2 | rs1 | funct3 | rd | opcode", forklaring: "add, sub, and, or, sll, sra, srl, xor" },
          { formel: "I:  imm[11:0] | rs1 | funct3 | rd | opcode", forklaring: "addi, andi, ori, lw, jalr" },
          { formel: "S:  imm[11:5] | rs2 | rs1 | funct3 | imm[4:0] | opcode", forklaring: "sw, sb, sh" },
          { formel: "SB: imm[12|10:5] | rs2 | rs1 | funct3 | imm[4:1|11] | opcode", forklaring: "beq, bne, blt, bge, bltu, bgeu" },
          { formel: "U:  imm[31:12] | rd | opcode", forklaring: "lui, auipc" },
          { formel: "UJ: imm[20|10:1|11|19:12] | rd | opcode", forklaring: "jal" },
        ],
        regler: [
          "Fra assembly til maskinkode: 1) finn formatet fra instruksjonen. 2) Slå opp opcode, funct3 og funct7 i tabellen i oppgaven. 3) Skriv registernumrene i binær (x13 = 01101). 4) Legg inn immediate-verdien i riktige bit. 5) Del i grupper av fire og skriv som heks.",
          "Fra maskinkode til assembly: gjør det samme baklengs. Opcode forteller formatet.",
        ],
        tabell: {
          tekst: "Immediate-området for hvert format:",
          overskrift: ["Format", "Immediate", "Rekkevidde"],
          rader: [
            ["I og S", "12 bit med fortegn", "−2048 til 2047"],
            ["SB", "13 bit, bit 0 er alltid 0", "±4 KiB"],
            ["UJ", "21 bit, bit 0 er alltid 0", "±1 MiB"],
          ],
        },
        kunnskap: [
          { tekst: "Instruksjonsformatene og hvorfor de er bygget slik", type: "maa" },
          { tekst: "Hvordan assembly oversettes til maskinkode og tilbake", type: "maa" },
          { tekst: "Bit-oppsettet for hvert format (står også på referansekortet)", type: "slaa" },
          { tekst: "Verdiene for opcode, funct3 og funct7. Eksamen gir dem i en tabell.", type: "slaa" },
          { tekst: "Hvordan instruksjoner lagres i minnet og styrer flyten", type: "grunn" },
        ],
        eksamen: "Kont. 26 oppg. 1; Ord. 25 oppg. 1; Kont. 25 oppg. 1; Ord. 24 oppg. 1; Kont. 24 oppg. 1.",
      },
      {
        kode: "T2.2",
        navn: "Heltall og logiske operasjoner",
        mal: "Representere tall i binær, heks og 2-er-komplement, forstå fortegnsutvidelse og overflyt, og bruke AND, OR og skift.",
        figurer: [
          { tekst: "Ett heksadesimalt siffer er fire bit. Eksempel: 0x7FB = 0111 1111 1011.", Komp: FigurHexBit },
          { tekst: "Plassverdiene i et binært tall. Hver bit har vekt 2 i potens av posisjonen.", Komp: FigurPlassverdi },
          { tekst: "Fortegnsbiten i 2-er-komplement har negativ vekt. Her er −5 i 8 bit.", Komp: FigurTwosComplement },
          { tekst: "Fortegnsutvidelse: −5 i 8 bit blir 12 bit ved å kopiere fortegnsbiten. Verdien endrer seg ikke.", Komp: FigurFortegnsutvidelse },
          { tekst: "Overflyt: 127 + 1 får ikke plass i 8 bit med fortegn, og gir −128.", Komp: FigurOverflyt },
          { tekst: "Logisk og aritmetisk høyreskift av 1111 0000 med to plasser.", Komp: FigurSkift },
        ],
        begreper: [
          { ord: "2-er-komplement", forklaring: "Fortegnsbiten har vekt −2ⁿ⁻¹. Negasjon: inverter alle bit og legg til 1." },
          { ord: "Fortegnsutvidelse", forklaring: "Kopier fortegnsbiten til de nye bitene til venstre." },
          { ord: "Overflyt", forklaring: "Resultatet får ikke plass i antall bit som er tilgjengelig." },
          { ord: "Maskering", forklaring: "AND med en maske setter bit til 0 der masken er 0, og lar de andre stå." },
        ],
        formler: [
          { formel: "verdi = −b₍ₙ₋₁₎ · 2ⁿ⁻¹ + Σ bᵢ · 2ⁱ   (i fra 0 til n − 2)", forklaring: "Bare for 2-er-komplement. Uten fortegn er det bare Σ bᵢ · 2ⁱ." },
          { formel: "−x = ¬x + 1", forklaring: "Gjelder for alle tall i 2-er-komplement." },
          { formel: "Overflyt ved addisjon: bærtall inn i fortegnsbiten ≠ bærtall ut av den", forklaring: "Med to positive tall som gir negativt resultat, er det overflyt." },
        ],
        regler: [
          "Binær til desimal: legg sammen plassverdiene der det står 1.",
          "Desimal til binær: trekk fra største 2ᵏ som passer, og skriv 1 der du trakk fra. Gjenta.",
          "Heks til binær: hvert siffer blir fire bit. 0xF = 1111, 0xA = 1010.",
        ],
        tabell: {
          tekst: "Heks, binær og desimal for ett siffer:",
          overskrift: ["Heks", "Binær", "Desimal", "Heks", "Binær", "Desimal"],
          rader: [
            ["0", "0000", "0", "8", "1000", "8"],
            ["1", "0001", "1", "9", "1001", "9"],
            ["2", "0010", "2", "A", "1010", "10"],
            ["3", "0011", "3", "B", "1011", "11"],
            ["4", "0100", "4", "C", "1100", "12"],
            ["5", "0101", "5", "D", "1101", "13"],
            ["6", "0110", "6", "E", "1110", "14"],
            ["7", "0111", "7", "F", "1111", "15"],
          ],
        },
        kunnskap: [
          { tekst: "Binær, heks og desimal, og oversetting mellom dem", type: "maa" },
          { tekst: "2-er-komplement, både tall og negasjon", type: "maa" },
          { tekst: "Fortegnsutvidelse, og hvorfor verdien ikke endrer seg", type: "maa" },
          { tekst: "Hva overflyt er, og når det oppstår", type: "maa" },
          { tekst: "AND, OR og skift (logisk og aritmetisk)", type: "maa" },
        ],
        eksamen: "Kont. 26 oppg. 1; Ord. 25 oppg. 1.",
      },
      {
        kode: "T2.3",
        navn: "Funksjonskall",
        mal: "Vite hva et funksjonskall må gjøre, kjenne kallkonvensjonen og minnekartet, og skille statiske og dynamiske data.",
        figurer: [
          { tekst: "Et funksjonskall i seks steg. Fargen viser om steget bruker argumenter, returadresse, stakk eller returverdi.", Komp: FigurKallSekvens },
          { tekst: "Stakken og minnekartet. Stakken vokser nedover, og heapen vokser oppover. Trykk på stegene.", Komp: MinneLab },
          { tekst: "Registrene etter bruk. s-registrene må ha samme verdi når funksjonen returnerer.", Komp: FigurRegisterRoller },
        ],
        begreper: [
          { ord: "Kallkonvensjon", forklaring: "Regler for hvilke registre som brukes til argumenter (a0–a7), returverdi (a0–a1), returadresse (ra) og hvilke som må bevares (s-registrene)." },
          { ord: "Stakkpeker (sp)", forklaring: "Peker på toppen av stakken. Hver funksjon reserverer område ved å trekke fra sp." },
          { ord: "Statiske og dynamiske data", forklaring: "Statiske data er kjent når programmet kompileres, for eksempel globale variabler. Dynamiske data reserveres mens programmet kjører, for eksempel med malloc." },
        ],
        regler: [
          "1) Legg argumentene i a0–a7. 2) jal ra, funksjon (hopp og lagre returadresse). 3) Funksjonen reserverer stakk og lagrer s-registrene den bruker. 4) Returverdi i a0. 5) Gjenopprett og hopp tilbake med jalr x0, ra, 0.",
        ],
        kunnskap: [
          { tekst: "Hva et funksjonskall må gjøre, steg for steg", type: "maa" },
          { tekst: "Kallkonvensjonen: hvilke registre som brukes til hva", type: "maa" },
          { tekst: "Minnekartet (pc, statiske data, stakk og heap)", type: "maa" },
          { tekst: "Forskjellen på statiske og dynamiske data", type: "grunn" },
          { tekst: "ABI-navnene og bruken av registrene (står på referansekortet)", type: "slaa" },
        ],
        eksamen: "Ingen spesielt relevante oppgaver. Temaet er mest i øvingene.",
      },
      {
        kode: "T2.4",
        navn: "Instruksjoner, diverse",
        mal: "Kjenne til tekst i minnet, store konstanter, PC-relativ adressering, de fire adressemodusene og oppstart av programmer.",
        figurer: [
          { tekst: "lw x9, 8(x14): basisregisteret pluss offset gir adressen i minnet.", Komp: FigurLwAdresse },
          { tekst: "Oppstart av et program: kompilator, assembler, linker og loader (figur 2.20).", Komp: OppstartFigur },
        ],
        begreper: [
          { ord: "Tekst", forklaring: "Hvert tegn er én byte (ASCII). Strenger avsluttes ofte med en nullbyte." },
          { ord: "PC-relativ adressering", forklaring: "Adressen er PC + offset. Brukes i hopp og i kall, slik at kode kan flyttes uten å endres." },
          { ord: "De fire adressemodusene", forklaring: "1) Umiddelbar verdi (imm). 2) Registeradressering. 3) Basis + offset (lw/sw). 4) PC-relativ (hopp og kall)." },
        ],
        formler: [
          { formel: "lui rd, imm[31:12]  +  addi rd, rd, imm[11:0]", forklaring: "Lager en 32-bit konstant. Hvis bit 11 i konstanten er 1, legg 1 til den øvre delen, fordi addi fortegnsutvider." },
          { formel: "adresse = PC + offset", forklaring: "Gjelder for beq, bne, jal og auipc." },
        ],
        kunnskap: [
          { tekst: "De fire adressemodusene i RISC-V", type: "maa" },
          { tekst: "Hvordan store konstanter og lange hopp håndteres", type: "maa" },
          { tekst: "Steg for oppstart og oversettelse av programmer (gjengi figuren)", type: "maa" },
          { tekst: "Hvordan tekst er representert i minnet", type: "grunn" },
          { tekst: "Pseudoinstruksjonene li, la og call (står på referansekortet)", type: "slaa" },
        ],
        eksamen: "Ingen spesielt relevante oppgaver.",
      },
    ],
  },
  {
    nr: 3,
    navn: "Enkeltsykelprosessor",
    ingress: "Her bygger du prosessoren: logikkporter, ALU og en datasti der hver instruksjon tar én klokkesyklus. Det er grunnlaget for resten av kurset.",
    emner: [
      {
        kode: "T3.1",
        navn: "Enkeltsykelprosessor",
        mal: "Forklare datastien og kontrollenheten, sette opp kontrollord med «don’t care», og identifisere instruksjonstypen fra kontrollordet.",
        figurer: [
          { tekst: "Den interaktive datastien: velg en instruksjon, og se hvilke signaler og deler som er aktive.", Komp: DatastiLab },
          { tekst: "Multipleksere velger én av flere kilder. Velgsignalet styres av kontrollenheten.", Komp: FigurMultipleksere },
          { tekst: "Kontrollordet: hvert signal er 0, 1 eller X (don’t care).", Komp: FigurKontrollord },
          { tekst: "ALU-kontroll: ALUOp og funct3/funct7 gir operasjonen.", Komp: FigurAluKontroll },
        ],
        begreper: [
          { ord: "Datasti", forklaring: "Vei for data gjennom registre, ALU og minne." },
          { ord: "Kontrollenhet", forklaring: "Lager kontrollsignalene fra opcode. Signalene styrer multiplekserne og minnet." },
          { ord: "Don’t care (X)", forklaring: "Et signal som ikke brukes for denne instruksjonen. Skriv X når du kan, ikke 0." },
        ],
        formler: [
          { formel: "PCSrc = Branch · Zero", forklaring: "Hoppet tas bare når grenen er beq og ALU-resultatet er 0." },
        ],
        tabell: {
          tekst: "Kontrollsignaler for enkeltsykelprosessoren (R-type, lw, sw og beq):",
          overskrift: ["Signal", "R-type", "lw", "sw", "beq"],
          rader: [
            ["RegWrite", "1", "1", "0", "0"],
            ["ALUSrc", "0", "1", "1", "0"],
            ["MemWrite", "0", "0", "1", "0"],
            ["MemRead", "0", "1", "0", "0"],
            ["MemtoReg", "0", "1", "X", "X"],
            ["PCSrc (Branch · Zero)", "0", "0", "0", "1 hvis like"],
            ["ALUOp", "10", "00", "00", "01"],
          ],
        },
        regler: [
          "Sett kontrollordet: 1) finn instruksjonstypen. 2) Fyll inn signalene fra tabellen. 3) Signalene som ikke brukes, skriver du X.",
          "Omvendt: RegWrite = 1 og ALUOp = 10 betyr R-type. MemWrite = 1 betyr sw.",
        ],
        kunnskap: [
          { tekst: "Datasti og kontrollenhet, og hva de gjør", type: "maa" },
          { tekst: "Mikroarkitekturen til enkeltsykelprosessoren (gjengi figuren)", type: "maa" },
          { tekst: "Kontrollord, med riktig bruk av «don’t care»", type: "maa" },
          { tekst: "Identifisere instruksjonstypen fra et kontrollord", type: "maa" },
        ],
        eksamen: "Kont. 26 oppg. 2; Ord. 25 oppg. 2; Kont. 25 oppg. 2; Ord. 24 oppg. 2; Ord. 23 oppg. 5; Kont. 23 oppg. 3.",
      },
      {
        kode: "T3.2",
        navn: "Kombinatorisk logikk",
        mal: "Kjenne portene og symbolene deres, lese og lage sannhetstabeller, bruke sum av produkter, og forstå multiplekser, dekoder og buss.",
        figurer: [
          { tekst: "Portene AND, OR, NAND og NOR, med sine verdier for to innganger.", Komp: () => <FigurPorter /> },
          { tekst: "Sum av produkter: sannhetstabellen gir uttrykket, og uttrykket gir kretsen. O = A̅B + BC.", Komp: FigurSopKrets },
          { tekst: "Multiplekser: S velger om utgangen er I0 eller I1.", Komp: () => <FigurMux s={0} i0={1} i1={0} /> },
          { tekst: "Dekoder: den utgangen som har nummer lik inngangen, blir 1.", Komp: () => <FigurDekoder inn={[1, 0]} /> },
          { tekst: "Buss med fem bit. Verdien er summen av 2 i potens av bitnummeret for hver bit som er 1.", Komp: FigurBuss },
          { tekst: "Bitvise operasjoner: hver kolonne regnes for seg, uten bærtall mellom kolonnene.", Komp: FigurBitvis },
        ],
        begreper: [
          { ord: "Sannhetstabell", forklaring: "Alle kombinasjoner av innganger, og utgangen for hver." },
          { ord: "NAND og NOR", forklaring: "Universelle porter: alle andre porter kan bygges av dem." },
          { ord: "Multiplekser (mux)", forklaring: "Velger én av flere innganger. Det er den mest brukte byggeblokken i datastien." },
          { ord: "Dekoder", forklaring: "Gjør om et n-bit tall til én av 2ⁿ utganger." },
        ],
        formler: [
          { formel: "¬(A · B) = ¬A + ¬B        ¬(A + B) = ¬A · ¬B", forklaring: "De Morgans lover. Nyttige for å skrive om uttrykk til NAND eller NOR." },
        ],
        regler: [
          "Fra sannhetstabell til sum av produkter: for hver rad der utgangen er 1, lag ett produkt av innganger (1 som den, 0 som inverterte), og summer produktene.",
        ],
        tabell: {
          tekst: "Sannhetstabell for to innganger A og B:",
          overskrift: ["A", "B", "AND", "OR", "NAND", "NOR"],
          rader: [
            ["0", "0", "0", "0", "1", "1"],
            ["0", "1", "0", "1", "1", "0"],
            ["1", "0", "0", "1", "1", "0"],
            ["1", "1", "1", "1", "0", "0"],
          ],
        },
        kunnskap: [
          { tekst: "Symbolene og sannhetstabellene for AND, OR og inverter", type: "maa" },
          { tekst: "Sannhetstabellene for NAND og NOR, og multiplekser og dekoder", type: "maa" },
          { tekst: "Oversetting mellom sum av produkter og sannhetstabell", type: "maa" },
          { tekst: "Busser og adressering av enkeltlinjer", type: "maa" },
        ],
        eksamen: "Mux er vanlig i eksamener (21D, 21K, 22K). Kont. 24 oppg. 2; Ord. 23 oppg. 3; Kont. 23 oppg. 2; Ord. 22 oppg. 4 og 5.",
      },
      {
        kode: "T3.3",
        navn: "Aritmetisk-logisk enhet og flyttall",
        mal: "Bygge en 32-bit ALU med addisjon, subtraksjon, AND, OR og nulldeteksjon, forstå multiplikasjon og fixed point, og regne med flyttall i IEEE 754.",
        figurer: [
          { tekst: "Halvadderen: sum er XOR, og bærtallet er AND.", Komp: () => <FigurHalvadder a={1} b={1} /> },
          { tekst: "Fulladderen: to halvaddere og en OR-port. Den tar inn bærtall.", Komp: () => <FigurFulladder a={1} b={1} cin={1} /> },
          { tekst: "Flerbitsadderen: bærtallet ripler fra LSB til MSB.", Komp: () => <FigurRippel a={6} b={7} cin={0} /> },
          { tekst: "Subtraksjon: a − b = a + ¬b + 1. B inverteres, og bærtallet settes til 1.", Komp: () => <FigurBnegate a={7} b={2} /> },
          { tekst: "En-bit ALU med AND, OR, addisjon og valgfri invertering av B.", Komp: () => <FigurEnBitAlu a={1} b={0} cin={0} binvert={0} op={2} /> },
          { tekst: "Den 32-bit ALU-en: 32 kopier av en-bit-ALU-en, med bærtallet rippel fra LSB.", Komp: FigurAlu32 },
          { tekst: "Nulldeteksjon: Zero er 1 bare når alle resultatbitene er 0.", Komp: () => <FigurNullDeteksjon resultat={0} /> },
          { tekst: "slt: Set er fortegnsbiten i a − b, justert for overflyt.", Komp: FigurSlt },
          { tekst: "Multiplikasjon i maskinvare: multiplicand skifter venstre, multiplier skifter høyre.", Komp: FigurMultiplikasjonsmaskin },
          { tekst: "Fixed point: to heltallsbit og to brøkbit gir oppløsning 0,25 og største verdi 3,75.", Komp: FigurFixedPoint },
          { tekst: "Flyttall: tettheten av tall er størst nær null og blir mindre for store tall.", Komp: FigurTallinje },
          { tekst: "Subtraksjon som addisjon: A − B = A + (−B). Inverter B og legg til 1.", Komp: FigurSubtraksjon },
        ],
        begreper: [
          { ord: "Bærtall (carry)", forklaring: "Overføringen fra en bit til den neste. Ripple carry gjør addisjonen trinn for trinn." },
          { ord: "Fixed point", forklaring: "Faste vekter på bitene, også for brøkdelen. Enkelt, men begrenset område." },
          { ord: "Flyttall", forklaring: "Fortegn, eksponent og fraksjon. Gir et stort område, men ikke alle tall er med." },
          { ord: "Spesialverdier", forklaring: "Eksponent 0 gir 0 eller denormaliserte tall. Eksponent 255 gir uendelig (fraksjon 0) eller NaN (fraksjon ulik 0)." },
        ],
        formler: [
          { formel: "Flyttall (single): verdi = (−1)ˢ · 1,f · 2^(e − 127)", forklaring: "s = fortegnsbit, e = eksponent (8 bit, bias 127), f = fraksjon (23 bit). Dobbel presisjon har bias 1023." },
          { formel: "Overflyt (2-er-komplement): bærtall inn i MSB ≠ bærtall ut av MSB", forklaring: "Samme regel som i T2.2." },
          { formel: "a − b = a + ¬b + 1", forklaring: "Det samme som å invertere B og sette bærtallet inn til 1." },
        ],
        regler: [
          "Desimal til flyttall: 1) skriv tallet i binær. 2) Normaliser til 1,xxx · 2ᴱ. 3) Eksponenten er e = E + 127, skrevet i 8 bit. 4) Fraksjonen er bitene etter 1-tallet, fylt med 0 til 23 bit. 5) Fortegnsbiten er 0 for positive tall.",
          "Flyttall til desimal: gjør det baklengs. Eksempel i eksempler-delen under.",
        ],
        tabell: {
          tekst: "Feltene i et 32-bit flyttall:",
          overskrift: ["Felt", "Antall bit", "Bruk"],
          rader: [
            ["Fortegn (s)", "1", "0 er positiv, 1 er negativ"],
            ["Eksponent (e)", "8", "Bias 127: verdien er e − 127"],
            ["Fraksjon (f)", "23", "Bitene etter det skjulte 1-tallet"],
          ],
        },
        kunnskap: [
          { tekst: "Bygge 32-bit ALU av 1-bit ALU (gjengi figurene A.5.7, A.5.8 og A.5.12)", type: "maa" },
          { tekst: "Overflyt og nulldeteksjon", type: "maa" },
          { tekst: "Fordeler og ulemper med fixed point", type: "maa" },
          { tekst: "Flyttallsformatet og konvertering mellom desimal og flyttall", type: "maa" },
          { tekst: "Multiplikasjon, divisjon og SIMD i maskinvare", type: "grunn" },
        ],
        eksamen: "Kont. 26 oppg. 3; Ord. 25 oppg. 3, 4 og 5; Ord. 22 oppg. 6 og 7. IEEE 754 står i Kont. 26 oppg. 3.",
      },
    ],
  },
];
