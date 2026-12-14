import type { ReactNode } from "react";
import { bitStil, brikkeStil, ROLLE_FOR, type Rolle } from "../shared/farger";

// Figurene på oversiktssiden for forelesning 2. De er HTML og CSS, ikke SVG, slik at de flyter om på smal skjerm.
// Rollefargene er de samme som i temaene.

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

// Bit i en rad. En 1 får verdi-fargen, og en 0 blir nedtonet.
function BitRad({ bits, vekter }: { bits: string; vekter?: string[] }) {
  return (
    <div className="t4160-ov-bitrad">
      {[...bits].map((bit, i) => (
        <div key={i} className="t4160-ov-bitcelle">
          {vekter && <span className="t4160-ov-vekt">{vekter[i]}</span>}
          <span className="t4160-ov-bit" style={bitStil(bit === "1" ? 1 : 0)}>{bit}</span>
        </div>
      ))}
    </div>
  );
}

// «The Iron Law»: kjøretiden er tre faktorer ganget sammen. Her vises bare symbolene og hva de betyr.
export function FigurIronLawOversikt() {
  return (
    <figure className="t4160-ov-figur t4160-ov-kompakt" aria-label="Kjøretid er I ganget med CPI ganget med P.">
      <div className="t4160-ov-rad">
        <Brikke rolle={ROLLE_FOR.instruksjon} tittel="I" under="antall instruksjoner" />
        <Op>×</Op>
        <Brikke rolle={ROLLE_FOR.valg} tittel="CPI" under="sykler per instruksjon" />
        <Op>×</Op>
        <Brikke rolle={ROLLE_FOR.tilstand} tittel="P" under="tid per sykel" />
        <Op>=</Op>
        <Brikke rolle={ROLLE_FOR.mål} tittel="T" under="kjøretid" />
      </div>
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
        <p className="t4160-ov-merk">8 + 4 + 1 = 13. Fire bit gir ett heksadesimalt siffer.</p>
      </div>
    </figure>
  );
}

// Avslutning: et kort kart over temaene, uten ny forklaring. Tallene bygger på hverandre, og kjøretiden og kjernene kommer sist.
export function FigurSammenhengF2() {
  return (
    <figure className="t4160-ov-figur t4160-ov-kompakt" aria-label="Kart: 2.2 binære tall, 2.1 instruksjoner, 1.3 kjøretid, 1.4 parallelle kjerner.">
      <div className="t4160-ov-rad">
        <Brikke rolle={ROLLE_FOR.verdi} tittel="2.2" under="tall" />
        <Op>→</Op>
        <Brikke rolle={ROLLE_FOR.instruksjon} tittel="2.1" under="instruksjoner" />
        <Op>→</Op>
        <Brikke rolle={ROLLE_FOR.tilstand} tittel="1.3" under="kjøretid" />
        <Op>→</Op>
        <Brikke rolle={ROLLE_FOR.valg} tittel="1.4" under="kjerner" />
      </div>
    </figure>
  );
}
