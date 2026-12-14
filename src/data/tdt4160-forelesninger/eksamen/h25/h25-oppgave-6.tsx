import { AnnotertFigur, Kontrollsignaler, Verdi, type FigurTrinn } from "../felles/figurer";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { type VideresendingKoordinater } from "../felles/samlebaand";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H25 oppgave 6: samlebåndsprosessor (16p). Figurene er fra oppgavesettet (side 13 og 15).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4). Automatisk rettet: 0,5 poeng for riktig, -0,25 for feil.

// Figurene i 6.1–6.2 og 6.3 er fra oppgavesettet. Koordinatene er i pikslene til figurene (1587 × 868 og 1587 × 748).
const H25_KONTROLL_TRINN: FigurTrinn[] = [
  {
    tittel: "I1 (sw) er i WB",
    forklaring: "RegWrite i MEM/WB er 0, så sw skriver ikke til registerfila. MemtoReg er X fordi den ikke brukes.",
    markeringer: [
      { form: "boks", x: 1408, y: 213, w: 32, h: 557, farge: F.rod },
      { form: "pil", punkter: [[1440, 250], [1455, 250], [1455, 88], [845, 88], [845, 445]], farge: F.rod },
    ],
  },
  {
    tittel: "I2 (lw) er i MEM",
    forklaring: "MemRead = 1 fordi lw leser minnet nå. MemWrite = 0, og MemtoReg = 1 og RegWrite = 1 sendes videre til WB.",
    markeringer: [
      { form: "boks", x: 1190, y: 240, w: 32, h: 25, farge: F.lilla },
      { form: "boks", x: 1256, y: 480, w: 134, h: 135, farge: F.lilla },
      { form: "pil", punkter: [[1222, 250], [1322, 250], [1322, 645]], farge: F.lilla },
    ],
  },
  {
    tittel: "I3 (addi) er i EX",
    forklaring: "ALUSrc = 1 gir immediate 4 til ALU. Resultatet skrives til registerfila først i WB.",
    markeringer: [
      { form: "boks", x: 955, y: 240, w: 32, h: 25, farge: F.oransje },
      { form: "boks", x: 1025, y: 507, w: 27, h: 73, farge: F.oransje },
      { form: "boks", x: 1085, y: 452, w: 70, h: 98, farge: F.oransje },
      { form: "pil", punkter: [[987, 250], [1148, 250], [1148, 420], [1052, 420]], farge: F.oransje },
    ],
  },
];

// 6.3: videresending i figuren h25-6-korrekt. I3 får x5 fra MEM/WB (I1) og x6 fra EX/MEM (I2).
const H25_KORREKT: VideresendingKoordinater = {
  bredde: 1587, hoyde: 748,
  pc: { x: 395, y: 372, w: 27, h: 53 }, ifid: { x: 556, y: 250, w: 32, h: 353 },
  hazard: { x: 637, y: 35, w: 120, h: 68 }, bobleMux: { x: 872, y: 180, w: 26, h: 60 },
  idex: { x: 944, y: 250, w: 32, h: 353 }, muxA: { x: 1078, y: 268, w: 25, h: 67 },
  muxB: { x: 1078, y: 378, w: 25, h: 69 }, alu: { x: 1160, y: 300, w: 48, h: 120 },
  exmem: { x: 1220, y: 250, w: 30, h: 353 }, memwb: { x: 1398, y: 225, w: 34, h: 378 },
  fwd: { x: 1123, y: 605, w: 94, h: 60 },
  hazardTilPc: [[637, 55], [408, 55], [408, 372]], hazardTilIfid: [[637, 75], [570, 75], [570, 250]],
  hazardTilBoble: [[757, 80], [885, 80], [885, 180]], idexMemreadTilHazard: [[1010, 195], [1010, 42], [757, 42]],
  exmemRdTilFwd: [[1250, 580], [1250, 668], [1217, 668]], exmemWbTilFwd: [[1260, 195], [1260, 642], [1217, 642]],
  fwdTilMuxA: [[1123, 625], [1123, 360], [1090, 360], [1090, 335]], fwdTilMuxB: [[1110, 605], [1110, 468], [1090, 468], [1090, 447]],
  muxAUt: [[1104, 300], [1160, 300]],
  memwbRdTilFwd: [[1425, 603], [1425, 652], [1217, 652]], memwbWbTilFwd: [[1450, 235], [1450, 662], [1217, 662]],
  memwbTilMuxB: [[1492, 365], [1505, 365], [1505, 705], [1015, 705], [1015, 410], [1078, 410]],
  muxBUt: [[1104, 410], [1160, 410]],
};

const H25_KORREKT_TRINN: FigurTrinn[] = [
  {
    tittel: "ForwardA: x5 fra I1 (MEM/WB)",
    forklaring: "I3 trenger x5, men I1 har ikke skrevet den til registerfila ennå. Videresendingsenheten velger verdien fra MEM/WB i øverste ALU-mux.",
    markeringer: [
      { form: "boks", x: 1398, y: 225, w: 34, h: 378, farge: F.oransje },
      { form: "boks", x: 1078, y: 268, w: 25, h: 67, farge: F.oransje },
      { form: "boks", x: 1123, y: 605, w: 94, h: 60, farge: F.oransje },
      { form: "pil", punkter: [[1123, 625], [1123, 360], [1090, 360], [1090, 335]], farge: F.oransje },
      { form: "pil", punkter: [[1450, 235], [1450, 662], [1217, 662]], farge: F.oransje },
    ],
  },
  {
    tittel: "ForwardB: x6 fra I2 (EX/MEM)",
    forklaring: "I3 trenger x6, og I2 er i MEM. Verdien ligger i EX/MEM, og ForwardB velger den i nederste ALU-mux.",
    markeringer: [
      { form: "boks", x: 1220, y: 250, w: 30, h: 353, farge: F.lilla },
      { form: "boks", x: 1078, y: 378, w: 25, h: 69, farge: F.lilla },
      { form: "boks", x: 1123, y: 605, w: 94, h: 60, farge: F.lilla },
      { form: "pil", punkter: [[1110, 605], [1110, 468], [1090, 468], [1090, 447]], farge: F.lilla },
      { form: "pil", punkter: [[1250, 580], [1250, 668], [1217, 668]], farge: F.lilla },
    ],
  },
];

export function H25Oppgave6() {
  return (
    <OppgaveGruppe sett="H25" nummer={6} tittel="Samlebåndsprosessor">
      <AnnotertFigur
        fil="eksamen-h25/h25-6-samlebaand.png"
        alt="Samlebåndsprosessor med instruksjonene I1 sw x1, 0(x2), I2 lw x1, 4(x2), I3 addi x3, x2, 4 og I4 beq x4, x5, merkelapp i ulike trinn"
        tekst={<>Figuren viser en spesifikk klokkesykel i utføringen av et program. I1 er i WB, I2 i MEM, I3 i EX og I4 i ID.</>}
        bredde={1587}
        hoyde={868}
        trinn={H25_KONTROLL_TRINN}
      />

      <EksamenKort
        sett="H25"
        del="6.1"
        tittel="Kontrollsignaler i klokkesykelen"
        poeng={5}
        bankId="h25-6.1"
        oppgave={<><p>Figuren over viser en spesifikk klokkesykel i utføringen av et program på en samlebåndsprosessor. Hva er verdiene til følgende kontrollsignaler i denne klokkesykelen?</p><p>Du må bruke “don’t care” (X) når du kan. Vi gir 0,5 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</p></>}
        finne={<p>Verdiene for kontrollsignalene i ID/EX, EX/MEM og MEM/WB for instruksjonene som er i trinnene akkurat nå.</p>}
        kunne={["Kontrollsignalene følger instruksjonen som er i trinnet", "X betyr at signalet ikke brukes"]}
        kildenote={<>Følger løsningsforslaget. Her er det en viss fare å bomme med en klokkesykel, men ellers tenke rett. Vi gir inntil 3 poeng på denne oppgaven, forutsatt at forklaringen i 6.2 klart viser at kandidaten har forstått hvordan maskinen virker.</>}
        steg={
          <Losning>
            <Steg tittel="ID/EX og EX/MEM" hvorfor="I ID/EX er I3 (addi), og I2 (lw) er i EX/MEM.">
              <Kontrollsignaler signaler={[
                { navn: "ID/EX ALUSrc", verdi: "1" }, { navn: "ID/EX MemWrite", verdi: "0" }, { navn: "ID/EX MemRead", verdi: "0" }, { navn: "ID/EX RegWrite", verdi: "1" },
                { navn: "EX/MEM MemWrite", verdi: "0" }, { navn: "EX/MEM MemRead", verdi: "1" }, { navn: "EX/MEM RegWrite", verdi: "1" }, { navn: "EX/MEM MemtoReg", verdi: "1" },
              ]} />
            </Steg>
            <Steg tittel="MEM/WB" hvorfor="I MEM/WB er I1 (sw), som ikke skriver til registerfila.">
              <Kontrollsignaler signaler={[
                { navn: "MEM/WB RegWrite", verdi: "0" }, { navn: "MEM/WB MemtoReg", verdi: "X" },
              ]} />
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "ID/EX ALUSrc, MemWrite, MemRead, RegWrite", verdi: "1, 0, 0, 1" },
            { felt: "EX/MEM MemWrite, MemRead, RegWrite, MemtoReg", verdi: "0, 1, 1, 1" },
            { felt: "MEM/WB RegWrite, MemtoReg", verdi: "0, X" },
          ]} />
        }
      />

      <EksamenKort
        sett="H25"
        del="6.2"
        tittel="Hvordan kontrollsignalene styrer programmet"
        poeng={6}
        bankId="h25-6.2"
        oppgave={<p>Hvordan sørger kontrollsignalene for at programmet i oppgave 6.1 utføres korrekt? Forklaringen skal dekke alle kontrollsignaler unntatt ALUOp for instruksjonene I1, I2, og I3.</p>}
        finne={<p>Hva kontrollsignalene for I1, I2 og I3 gjør i trinnene sine.</p>}
        kildenote={<>Følger løsningsforslaget. Faglærers anmerkning: Oppgaven kan også tolkes slik at vi ber om kontrollsignalene for I1, I2 og I3 i alle klokkesykler. Her vurderes bare kontrollsignalene som gjelder den viste klokkesykelen. Merk at oppgaven ikke spør om ALUOp.</>}
        steg={
          <Losning>
            <Steg tittel="I1: sw" hvorfor="sw skal ikke skrive til registerfila i WB.">
              <p>RegWrite = 0, og MemtoReg = X siden det ikke brukes.</p>
            </Steg>
            <Steg tittel="I2: lw" hvorfor="lw leser fra minnet i MEM, og verdien skal skrives til registerfila i WB.">
              <p>MemRead = 1, MemWrite = 0 og Branch = 0. MemtoReg = 1 og RegWrite = 1 tas med videre.</p>
            </Steg>
            <Steg tittel="I3: addi" hvorfor="addi regner ut i EX og skriver resultatet til registerfila i WB.">
              <p>ALUSrc = 1 gir immediate 4 til ALU. I MEM: Branch = 0, MemRead = 0, MemWrite = 0. I WB: MemtoReg = 0 og RegWrite = 1.</p>
            </Steg>
          </Losning>
        }
        svar={<p>I1 skriver ikke til registerfila. I2 leser minnet i MEM og skriver til registerfila i WB. I3 legger x2 og immediate 4 sammen i EX, og skriver resultatet i WB.</p>}
      />

      <AnnotertFigur
        fil="eksamen-h25/h25-6-korrekt.png"
        alt="Samlebåndsprosessor med Hazard detection unit, Forwarding unit, Control, IF/ID, ID/EX, EX/MEM og MEM/WB, og muxer for ForwardA og ForwardB, med instruksjonene I1 add x5, x1, x2, I2 add x6, x5, x2, I3 add x7, x5, x6 og I4 add x8, x7, x2"
        tekst={<>En ny klokkesykel for et annet program på en annen prosessor, med videresending og faredeteksjon.</>}
        bredde={H25_KORREKT.bredde}
        hoyde={H25_KORREKT.hoyde}
        trinn={H25_KORREKT_TRINN}
      />

      <EksamenKort
        sett="H25"
        del="6.3"
        tittel="Hvordan I3 utføres korrekt"
        poeng={5}
        bankId="h25-6.3"
        oppgave={<p>Figuren over viser en ny klokkesykel for et annet program på en annen prosessor. Hvordan sørger prosessoren for at instruksjon I3 utføres korrekt?</p>}
        finne={<p>Hvilke verdier I3 leser, hvor de skrives, og hvordan videresendingsenheten løser faren.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Faren" hvorfor="I3 er i EX, men x5 og x6 er ikke skrevet ennå.">
              <p>I3 har lest gamle verdier av <Verdi rolle="kilde">x5</Verdi>, fordi I1 bare er i WB. Og av <Verdi rolle="kilde2">x6</Verdi>, fordi I2 er i MEM.</p>
            </Steg>
            <Steg tittel="Videresending" hvorfor="Videresendingsenheten sammenlikner kildeadressene til I3 med destinasjonene i MEM og WB.">
              <p>ForwardA velger verdien for x5 fra WB, og ForwardB videresender x6 fra MEM til nederste ALU-inngang.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Videresendingsenheten sammenlikner kildeadressene til I3 med destinasjonene i MEM og WB. ForwardA setter x5 fra I1 inn i øverste ALU-operand, og ForwardB setter x6 fra I2 inn i nederste.</p>}
      />
    </OppgaveGruppe>
  );
}
