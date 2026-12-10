import { type ReactNode } from "react";
import { Figur } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { EksamenD25AluKontroll, EksamenD25Multiplikasjon } from "./lec5-eksamen";
import { FigurAlu32, FigurBnegate, FigurDivisjon, FigurEnBitAlu, FigurFixedPoint, FigurFulladder, FigurMultiplikasjonsmaskin, FigurNullDeteksjon, FigurOverflyt, FigurRippel, FigurSimd } from "./lec5-visuelt";
import { SimAluKontroll, SimEnBitAlu, SimFlerbitAdder, SimMultiplikasjon } from "./lec5-sim";

// Forelesning 5: aritmetisk-logisk enhet (ALU). Eksamen styrer innholdet, og figurene forklarer kretsen steg for steg.
// Rollefargene er de samme som i forelesning 3 og 4 (docs/tdt4160-pedagogisk-standard.md).

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

const TRINN = [
  "Start med én bit, og følg hvordan AND, OR og addisjon velges",
  "Legg bærtallet inn fra forrige bit, og se hvordan det ripler",
  "Snu B og sett bærtallet til 1 for å få subtraksjon",
  "Løs eksamensoppgaven selv før du åpner forslaget til svar",
];

// ---- Tema 5.1: ALU-en og enkle operasjoner ----

export function Tema51() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">ALU-en gjør aritmetiske og logiske operasjoner på to verdier. Kontrollsignalene velger hvilken krets som gir resultatet.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: gjengi en 1-bit ALU</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: A.5.6 og A.5.8 i læreboken</span>
      </Mal>

      <h3>1. Én bit om gangen</h3>
      <p>Alle operasjonene regnes ut samtidig for én bit. En multiplekser velger hvilket resultat som sendes ut.</p>
      <Figur tekst="1-bit ALU med AND, OR og addisjon. Operation velger utgangen fra multiplekseren, og Binvert inverterer B.">
        <FigurEnBitAlu a={1} b={0} cin={0} binvert={0} op={2} />
      </Figur>
      <ReferansekortKnapp sted="Integer Computational: and, or og add i instruksjonstabellen" />

      <h3>Prøv selv</h3>
      <p>Velg operasjon og bitverdier. Legg merke til at AND gir 1 bare når begge er 1.</p>
      <SimEnBitAlu />
    </div>
  );
}

// ---- Tema 5.2: Addisjon og bærtall ----

export function Tema52() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Addisjon gjøres bit for bit, og bærtallet fra én bit går inn i den neste. Det er den samme metoden som når du regner for hånd.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: halvadder og fulladder</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: flerbitsadder med bærtall</span>
      </Mal>

      <h3>1. Fulladderen</h3>
      <p>En fulladder legger sammen to bit og et bærtall inn. Den består av to halvaddere og en OR-port.</p>
      <Figur tekst="Fulladder med a = 1, b = 1 og CarryIn = 1. Summen blir 1, og CarryOut blir 1.">
        <FigurFulladder a={1} b={1} cin={1} />
      </Figur>

      <h3>2. Bærtallet ripler gjennom bitene</h3>
      <p>CarryOut fra bit 0 blir CarryIn til bit 1, og så videre. Bærtallet må derfor gjennom alle bitene før resultatet er sikkert.</p>
      <Figur tekst="Fire fulladdere i rekke for 6 + 7. Hver bit viser bærtallet inn og ut.">
        <FigurRippel a={6} b={7} cin={0} />
      </Figur>

      <h3>Prøv selv</h3>
      <p>Bytt bitene i a og b. Bærtallene per bit viser hvordan addisjonen går.</p>
      <SimFlerbitAdder />
    </div>
  );
}

// ---- Tema 5.3: Subtraksjon, overflyt og nulldeteksjon ----

export function Tema53() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Subtraksjon er addisjon av det negative tallet. Det gir samme krets som addisjon, med få ekstra signaler.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: subtraksjon med to-komplement</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: skille bærtall fra overflyt</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: nulldeteksjon for beq</span>
      </Mal>

      <h3>1. Subtraksjon i to-komplement</h3>
      <p>a − b er det samme som a + ¬b + 1. Vi inverterer B, og setter CarryIn til 1.</p>
      <Figur tekst="Subtraksjon 7 − 2 i fire bit. B inverteres til 1101, CarryIn er 1, og resultatet er 0101.">
        <FigurBnegate a={7} b={2} />
      </Figur>
      <ReferansekortKnapp sted="Integer Computational: sub (rs1 − rs2) og slt for sammenligning" />

      <h3>2. Bærtall er ikke overflyt</h3>
      <p>Bærtall ut sier om en usignert sum har fått en ekstra bit. Overflyt sier at fortegnet blir feil. Det er to ulike ting.</p>
      <Figur tekst="Fire eksempler i fire bit. Overflyt skjer bare når to like fortegn gir motsatt fortegn.">
        <FigurOverflyt />
      </Figur>
      <p>Simuleringen i tema 5.2 viser både bærtall og overflyt for åtte bit.</p>

      <h3>3. Nulldeteksjon for beq</h3>
      <p>beq tester om A − B er 0. ALU-en sjekker derfor om alle resultatbitene er 0.</p>
      <Figur tekst="Nulldeteksjon: resultatet er 0000, så Zero blir 1. Bare ett 1-bit gir Zero = 0.">
        <FigurNullDeteksjon resultat={0} />
      </Figur>
    </div>
  );
}

// ---- Tema 5.4: ALU-kontroll og den 32-bit ALU-en ----

export function Tema54() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Den 32-bit ALU-en er 32 kopier av samme 1-bit ALU. Kontrollsignalene velger operasjonen for alle bitene samtidig.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: bygge 32 bit av 1-bit ALU-er</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: velge ALU-kontroll for en operasjon</span>
      </Mal>

      <h3>1. Fra én bit til 32 bit</h3>
      <p>Bærtallet går fra bit 0 til bit 31. Ainvert, Bnegate og Operation går til alle blokkene.</p>
      <Figur tekst="32-bit ALU bygget av 1-bit ALU-er. Kontrollsignalene går til alle blokkene, og bærtallet ripler fra bit 0 til bit 31.">
        <FigurAlu32 />
      </Figur>

      <h3>2. Kontrollsignalene</h3>
      <p>Fire kontrollbit velger operasjonen. Subtract er 0110, altså Bnegate = 1 og Operation = 10.</p>
      <p>Prøv selv med operasjonene i simuleringen. Legg merke til hvilken krets som sender resultatet ut.</p>
      <SimAluKontroll />

      <h3>Eksamensoppgave</h3>
      <EksamenD25AluKontroll />
    </div>
  );
}

// ---- Tema 5.5: Multiplikasjon, divisjon og SIMD ----

export function Tema55() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Multiplikasjon er en serie addisjoner, og divisjon er en serie subtraksjoner. SIMD gjør flere små operasjoner i parallell i samme ALU.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: multiplikasjon i maskinvare</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: divisjon og SIMD</span>
      </Mal>

      <h3>1. Multiplikasjon i maskinvare</h3>
      <p>Multiplicand skiftes venstre, og multiplier skiftes høyre. Produktregisteret får addert multiplicand når den minste bit i multiplier er 1.</p>
      <Figur tekst="Maskinvare for multiplikasjon. Test på minste bit i multiplier avgjør om ALU-en legger til.">
        <FigurMultiplikasjonsmaskin />
      </Figur>
      <p>Simuleringen viser de samme verdiene som lysarkene. Standardverdiene er 1010 × 1001.</p>
      <SimMultiplikasjon />
      <ReferansekortKnapp sted="M-utvidelsen: mul og div under Integer Multiplication and Division" />

      <h3>Eksamensoppgave</h3>
      <EksamenD25Multiplikasjon />

      <h3>2. Divisjon</h3>
      <p>Divisjon er et prinsipp som ligner på multiplikasjon, men med subtraksjon. Dividend = Kvotient · Divisor + Rest.</p>
      <Figur tekst="Divisjon 104 delt på 14: kvotienten er 7 og resten er 6. Det gir 7 · 14 + 6 = 104.">
        <FigurDivisjon />
      </Figur>

      <h3>3. SIMD</h3>
      <p>Mange bruksområder trenger bare 8 bit per verdi. En bred ALU kan deles i felt, og bærtallet blir ikke sendt videre mellom feltene.</p>
      <Figur tekst="SIMD: en 32-bit ALU med fire 8-bit felt. Hvert felt regnes ut for seg.">
        <FigurSimd />
      </Figur>
    </div>
  );
}

// ---- Tema 5.6: Fixed point og flyttall ----

export function Tema56() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Med heltall må vi velge hvor kommaet står. Fixed point setter kommaet på et fast sted. Flyttall lar kommaet flytte seg, og regning med flyttall er tema i forelesning 6.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper med fixed point</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: motivasjonen for flyttall</span>
      </Mal>

      <h3>1. Fixed point</h3>
      <p>Fordelen er at vi kan regne som med heltall. Ulempen er at vi må velge mellom store og små tall.</p>
      <Figur tekst="Fixed point med to heltallsbit og to brøkbit. Verdien 01.10 er 1,5.">
        <FigurFixedPoint />
      </Figur>
    </div>
  );
}

// ---- Oversikt ----

export function OversiktF5() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen viser hvordan ALU-en bygges av små kretser. Du følger én bit, deretter en flerbitsadder, subtraksjon og overflyt, og til slutt multiplikasjon og divisjon.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Der i forelesningen</th><th>Eksamen</th></tr></thead>
        <tbody>
          <tr><td>T3.3 32-bit ALU med add, sub, AND, OR og nulldeteksjon</td><td>Tema 5.1 til 5.4</td><td>D25 3.1 og 3.2</td></tr>
          <tr><td>T3.3 Multiplikasjon og divisjon i maskinvare</td><td>Tema 5.5</td><td>D25 4.1 og 4.2</td></tr>
          <tr><td>T3.3 Fixed point, fordeler og ulemper</td><td>Tema 5.6</td><td>Ikke i eksamen som eget spørsmål</td></tr>
          <tr><td>T3.3 SIMD</td><td>Tema 5.5</td><td>Ikke i eksamen som eget spørsmål</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">Flyttallsregning, konvertering mellom desimaltall og flyttall, og flyttallsmultiplikasjon i maskinvare står i forelesning 6.</p>
    </div>
  );
}
