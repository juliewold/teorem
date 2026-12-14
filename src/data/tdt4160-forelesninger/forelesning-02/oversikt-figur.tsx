import type { ReactNode } from "react";
import { bitStil, brikkeStil, ROLLE_FOR, type Rolle } from "../shared/farger";

// Figurene på oversiktssiden for forelesning 2. De er HTML og CSS, ikke SVG, slik at de flyter om på smal skjerm
// og teksten aldri blir for liten. Rollefargene er de samme som i temaene, og tallene er de samme som i eksemplene der.

function Brikke({ rolle, tittel, verdi, under }: { rolle: Rolle; tittel: string; verdi?: string; under?: string }) {
  return (
    <div className="t4160-ov-brikke" style={brikkeStil(rolle)}>
      <strong>{tittel}</strong>
      {verdi && <span className="t4160-ov-verdi">{verdi}</span>}
      {under && <small>{under}</small>}
    </div>
  );
}

function Op({ children }: { children: ReactNode }) {
  return <span className="t4160-ov-op" aria-hidden="true">{children}</span>;
}

// Bit i en rad. En 1 får verdi-fargen, og en 0 blir nedtonet. Vekten vises over biten når den er gitt.
// De første «kopier» bitene er kopier av fortegnsbiten, og markeres med stiplet kant.
function BitRad({ bits, vekter, kopier = 0 }: { bits: string; vekter?: string[]; kopier?: number }) {
  return (
    <div className="t4160-ov-bitrad">
      {[...bits].map((bit, i) => (
        <div key={i} className="t4160-ov-bitcelle">
          {vekter && <span className="t4160-ov-vekt">{vekter[i]}</span>}
          <span className={"t4160-ov-bit" + (i < kopier ? " is-kopi" : "")} style={bitStil(bit === "1" ? 1 : 0)}>{bit}</span>
        </div>
      ))}
    </div>
  );
}

// «The Iron Law»: kjøretiden er tre faktorer ganget sammen. Eksemplet er 2 · 10⁹ instruksjoner, CPI 1,5 og 2 GHz.
export function FigurIronLawOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="Kjøretid er I ganget med CPI ganget med P. Med 2 milliarder instruksjoner, CPI 1,5 og 0,5 ns per syklus blir kjøretiden 1,5 sekunder.">
      <div className="t4160-ov-rad">
        <Brikke rolle={ROLLE_FOR.instruksjon} tittel="I" verdi="2 · 10⁹" under="instruksjoner" />
        <Op>×</Op>
        <Brikke rolle={ROLLE_FOR.valg} tittel="CPI" verdi="1,5" under="sykler per instruksjon" />
        <Op>×</Op>
        <Brikke rolle={ROLLE_FOR.tilstand} tittel="P" verdi="0,5 ns" under="tid per sykel" />
        <Op>=</Op>
        <Brikke rolle={ROLLE_FOR.mål} tittel="T" verdi="1,5 s" under="kjøretid" />
      </div>
      <p className="t4160-ov-merk">2 · 10⁹ × 1,5 = 3 · 10⁹ sykler, og 3 · 10⁹ × 0,5 ns = 1,5 s.</p>
    </figure>
  );
}

const OPPGAVER = ["A", "B", "C", "D"];

// Fire like oppgaver, med samme tidsskala. På én kjerne kjøres de etter hverandre. På fire kjerner kjøres de samtidig.
export function FigurKjernerOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="Fire like oppgaver tar fire sekunder på én kjerne. På fire kjerner kjøres de samtidig og tar ett sekund.">
      <div className="t4160-ov-gruppe">
        <span className="t4160-ov-etikett">1 kjerne</span>
        <div className="t4160-ov-kolonne">
          <div className="t4160-ov-bane">
            {OPPGAVER.map(oppgave => <div key={oppgave} className="t4160-ov-oppgave" style={{ ...brikkeStil(ROLLE_FOR.kilde), flex: "1 1 0" }}>{oppgave}</div>)}
          </div>
        </div>
        <span className="t4160-ov-varig">4 s</span>
      </div>
      <div className="t4160-ov-gruppe">
        <span className="t4160-ov-etikett">4 kjerner</span>
        <div className="t4160-ov-kolonne">
          {OPPGAVER.map((oppgave, i) => (
            <div key={oppgave} className="t4160-ov-bane">
              <div className="t4160-ov-oppgave" style={{ ...brikkeStil(ROLLE_FOR.kilde), flex: "0 0 25%" }} title={`Kjerne ${i + 1}`}>{oppgave}</div>
            </div>
          ))}
        </div>
        <span className="t4160-ov-varig">1 s</span>
      </div>
      <div className="t4160-ov-akse" aria-hidden="true">
        <span />
        <div className="t4160-ov-ticks"><span>0 s</span><span>1 s</span><span>2 s</span><span>3 s</span><span>4 s</span></div>
        <span />
      </div>
    </figure>
  );
}

// Amdahls lov med tall: 80 % kan parallelliseres, og fire kjerner. Den seriale delen (20 s) blir ikke raskere.
// Samme skala i begge radene, slik at den korte raden viser at programmet tar 40 s, mot 100 s før.
export function FigurAmdahlOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="Et program tar 100 sekunder. 20 sekunder er seriell og 80 sekunder kan parallelliseres. Med fire kjerner tar det 40 sekunder.">
      <div className="t4160-ov-gruppe">
        <span className="t4160-ov-etikett">Før</span>
        <div className="t4160-ov-kolonne">
          <div className="t4160-ov-bane">
            <div className="t4160-ov-del-blokk" style={{ ...brikkeStil(ROLLE_FOR.valg), flex: "0 0 20%" }} title="Seriell: 20 s">20 s</div>
            <div className="t4160-ov-del-blokk" style={{ ...brikkeStil(ROLLE_FOR.kilde), flex: "0 0 80%" }} title="Parallell: 80 s">80 s</div>
          </div>
        </div>
        <span className="t4160-ov-varig">100 s</span>
      </div>
      <div className="t4160-ov-gruppe">
        <span className="t4160-ov-etikett">4 kjerner</span>
        <div className="t4160-ov-kolonne">
          <div className="t4160-ov-bane">
            <div className="t4160-ov-del-blokk" style={{ ...brikkeStil(ROLLE_FOR.valg), flex: "0 0 20%" }} title="Seriell: 20 s" />
            {[1, 2, 3, 4].map(kjerne => (
              <div key={kjerne} className="t4160-ov-del-blokk" style={{ ...brikkeStil(ROLLE_FOR.kilde), flex: "0 0 5%" }} title={`Kjerne ${kjerne}: 5 s`} />
            ))}
          </div>
        </div>
        <span className="t4160-ov-varig">40 s</span>
      </div>
      <div className="t4160-ov-akse" aria-hidden="true">
        <span />
        <div className="t4160-ov-ticks"><span>0 s</span><span>50 s</span><span>100 s</span></div>
        <span />
      </div>
      <p className="t4160-ov-merk">
        <span className="t4160-ov-fargeprikk" style={brikkeStil(ROLLE_FOR.valg)} /> seriell del, 20 s.{" "}
        <span className="t4160-ov-fargeprikk" style={brikkeStil(ROLLE_FOR.kilde)} /> parallell del, 80 s, delt på fire kjerner.
        {" "}Speedup = 100 s / 40 s = 2,5.
      </p>
    </figure>
  );
}

// Addisjon med registre: add x3, x1, x2. Verdiene 5 og 3 summeres, og resultatet 8 lagres i x3.
export function FigurRegistreOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="add x3, x1, x2 summerer verdiene 5 i x1 og 3 i x2, og lagrer 8 i x3.">
      <div className="t4160-ov-rad">
        <Brikke rolle={ROLLE_FOR.kilde} tittel="x1" verdi="5" under="første kilde" />
        <Op>+</Op>
        <Brikke rolle={ROLLE_FOR.kilde2} tittel="x2" verdi="3" under="andre kilde" />
        <Op>→</Op>
        <Brikke rolle={ROLLE_FOR.mål} tittel="x3" verdi="8" under="resultat" />
      </div>
      <p className="t4160-ov-merk"><code>add x3, x1, x2</code> betyr x3 = x1 + x2 = 5 + 3 = 8.</p>
    </figure>
  );
}

// Instruksjonen add x3, x1, x2 som 32 bit, delt i felt. Hvert felt har fast plass, og registernummeret er tallet i binært.
const FELT_ADD = [
  { navn: "funct7", bits: "0000000", rolle: ROLLE_FOR.valg, under: "" },
  { navn: "rs2", bits: "00010", rolle: ROLLE_FOR.kilde2, under: "x2" },
  { navn: "rs1", bits: "00001", rolle: ROLLE_FOR.kilde, under: "x1" },
  { navn: "funct3", bits: "000", rolle: ROLLE_FOR.valg, under: "" },
  { navn: "rd", bits: "00011", rolle: ROLLE_FOR.mål, under: "x3" },
  { navn: "opcode", bits: "0110011", rolle: ROLLE_FOR.instruksjon, under: "R-type" },
];

export function FigurFelterOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="add x3, x1, x2 er 32 bit delt i felt: funct7, rs2 som er x2, rs1 som er x1, funct3, rd som er x3, og opcode.">
      <div className="t4160-ov-felter">
        {FELT_ADD.map(felt => (
          <div key={felt.navn} className="t4160-ov-felt" style={{ flex: `${felt.bits.length} 1 0` }}>
            <span className="t4160-ov-felt-navn">{felt.navn}</span>
            <div className="t4160-ov-felt-boks" style={brikkeStil(felt.rolle)}>{felt.bits}</div>
            <span className="t4160-ov-felt-under">{felt.under}</span>
          </div>
        ))}
      </div>
      <p className="t4160-ov-merk">
        Opcode velger hovedtypen, og funct3 og funct7 velger den nøyaktige operasjonen. For add er funct7 = 0000000 og funct3 = 000.
      </p>
    </figure>
  );
}

// Minne med lw: adressen er innholdet i et register pluss en konstant. lw x5, 8(x2) henter verdien fra adressen x2 + 8.
export function FigurLwOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="lw x5, 8(x2): x2 holder adressen 0x1000. Adressen 0x1000 + 8 = 0x1008 har verdien 7, som lagres i x5.">
      <div className="t4160-ov-rad">
        <Brikke rolle={ROLLE_FOR.kilde} tittel="x2" verdi="0x1000" under="basisregister" />
        <Op>+ 8</Op>
        <Brikke rolle={ROLLE_FOR.minne} tittel="0x1008" verdi="7" under="adressen i minnet" />
        <Op>→</Op>
        <Brikke rolle={ROLLE_FOR.mål} tittel="x5" verdi="7" under="lw x5, 8(x2)" />
      </div>
      <p className="t4160-ov-merk"><code>sw</code> gjør det motsatte: verdien i et register skrives til minnet på samme måte.</p>
    </figure>
  );
}

// 13 er det samme tallet i desimalt, binært og heksadesimalt.
export function FigurTallOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="13 i desimalt er 1101 i binært, og D i heksadesimalt. Det er samme verdi.">
      <div className="t4160-ov-rad">
        <Brikke rolle={ROLLE_FOR.verdi} tittel="13" under="desimalt" />
        <Op>=</Op>
        <Brikke rolle={ROLLE_FOR.verdi} tittel="1101" under="binært" />
        <Op>=</Op>
        <Brikke rolle={ROLLE_FOR.verdi} tittel="D" under="heksadesimalt" />
      </div>
      <div className="t4160-ov-bitgruppe">
        <BitRad bits="1101" vekter={["8", "4", "2", "1"]} />
        <p className="t4160-ov-merk">8 + 4 + 1 = 13. Fire bit gir ett heksadesimalt siffer, og D er 13.</p>
      </div>
    </figure>
  );
}

// To's komplement og fortegnsutvidelse: −5 i 8 bit, og den samme verdien i 12 bit.
export function FigurToKomplementOversikt() {
  return (
    <figure className="t4160-ov-figur" aria-label="−5 i 8 bit er 1111 1011. I 12 bit er det 1111 1111 1011. Verdien er den samme.">
      <div className="t4160-ov-bitgruppe">
        <span className="t4160-ov-bitetikett">8 bit</span>
        <BitRad bits="11111011" vekter={["−128", "64", "32", "16", "8", "4", "2", "1"]} />
        <p className="t4160-ov-merk">−128 + 64 + 32 + 16 + 8 + 2 + 1 = −5</p>
      </div>
      <div className="t4160-ov-bitgruppe">
        <span className="t4160-ov-bitetikett">12 bit</span>
        <BitRad bits="111111111011" kopier={4} />
        <p className="t4160-ov-merk">De fire stiplede bitene er kopier av fortegnsbiten. Verdien er fortsatt −5.</p>
      </div>
    </figure>
  );
}

// Logiske operasjoner og skift, bit for bit, med små eksempler. Overflyt vises med et tall som ikke får plass.
export function FigurBitOperasjonerOversikt() {
  return (
    <figure className="t4160-ov-figur">
      <div className="t4160-ov-regnere">
        <div className="t4160-ov-regn">
          <span className="t4160-ov-regn-tittel">AND: velg ut bit</span>
          <BitRad bits="11110000" />
          <span className="t4160-ov-regn-op">AND</span>
          <BitRad bits="10101010" />
          <span className="t4160-ov-regn-op">=</span>
          <BitRad bits="10100000" />
        </div>
        <div className="t4160-ov-regn">
          <span className="t4160-ov-regn-tittel">OR: sett bit til 1</span>
          <BitRad bits="11110000" />
          <span className="t4160-ov-regn-op">OR</span>
          <BitRad bits="00001010" />
          <span className="t4160-ov-regn-op">=</span>
          <BitRad bits="11111010" />
        </div>
        <div className="t4160-ov-regn">
          <span className="t4160-ov-regn-tittel">Skift til venstre: 3 blir 6</span>
          <BitRad bits="00000011" />
          <span className="t4160-ov-regn-op">skift 1 plass</span>
          <BitRad bits="00000110" />
        </div>
        <div className="t4160-ov-regn">
          <span className="t4160-ov-regn-tittel">Overflyt: 100 + 50</span>
          <BitRad bits="01100100" />
          <span className="t4160-ov-regn-op">+</span>
          <BitRad bits="00110010" />
          <span className="t4160-ov-regn-op">=</span>
          <BitRad bits="10010110" />
          <span className="t4160-ov-regn-merk">Med fortegn er 1001 0110 lik −106, ikke 150.</span>
        </div>
        <div className="t4160-ov-regn">
          <span className="t4160-ov-regn-tittel">Logisk skift til høyre: −8 blir 124</span>
          <BitRad bits="11111000" />
          <span className="t4160-ov-regn-op">skift 1 plass, 0 kommer inn</span>
          <BitRad bits="01111100" />
        </div>
        <div className="t4160-ov-regn">
          <span className="t4160-ov-regn-tittel">Aritmetisk skift til høyre: −8 blir −4</span>
          <BitRad bits="11111000" />
          <span className="t4160-ov-regn-op">skift 1 plass, fortegnsbit kopieres</span>
          <BitRad bits="11111100" />
        </div>
      </div>
    </figure>
  );
}

// Avslutning: hvordan temaene henger sammen. Binære tall er grunnlaget for instruksjonene, og antall instruksjoner
// og sykler bestemmer kjøretiden. Flere kjerner gir bare raskere kjøring for den delen som kan gjøres parallelt.
export function FigurSammenhengF2() {
  return (
    <figure className="t4160-ov-figur" aria-label="Binære tall er grunnlaget. Instruksjoner gir antall instruksjoner, som sammen med CPI og klokketid gir kjøretiden. Flere kjerner gir bare raskere kjøring for den parallelle delen.">
      <div className="t4160-ov-grunn" style={brikkeStil(ROLLE_FOR.verdi)}>
        <strong>2.2 Binære tall</strong>
        <span>Alt i en instruksjon er bit. Eksempel: −5 = 1111 1011 med 8 bit.</span>
      </div>

      <div className="t4160-ov-bygger" aria-hidden="true">
        <span>bygger på</span>
        <i className="t4160-ov-pil t4160-ov-pil-ned" />
      </div>

      <div className="t4160-ov-flyt">
        <div className="t4160-ov-node" style={brikkeStil(ROLLE_FOR.instruksjon)}>
          <strong>2.1 Instruksjoner</strong>
          <code>add x5, x6, x7</code>
          <span>Programmet er en liste med instruksjoner.</span>
        </div>

        <div className="t4160-ov-steg" aria-hidden="true">
          <span>I = antall instruksjoner</span>
          <i className="t4160-ov-pil" />
        </div>

        <div className="t4160-ov-node" style={brikkeStil(ROLLE_FOR.tilstand)}>
          <strong>1.3 Kjøretid</strong>
          <code>T = I · CPI · P</code>
          <span>Kjøretiden avhenger av I, sykler per instruksjon (CPI) og tid per sykel (P).</span>
        </div>

        <div className="t4160-ov-steg" aria-hidden="true">
          <span>flere kjerner</span>
          <i className="t4160-ov-pil" />
        </div>

        <div className="t4160-ov-node" style={brikkeStil(ROLLE_FOR.valg)}>
          <strong>1.4 Parallelle kjerner</strong>
          <code>Amdahls lov</code>
          <span>Den delen som ikke kan gjøres parallelt, setter taket for hvor mye raskere det blir.</span>
        </div>
      </div>
    </figure>
  );
}
