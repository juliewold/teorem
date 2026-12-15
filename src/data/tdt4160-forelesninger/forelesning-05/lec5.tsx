import { KunnskapsTag } from "../shared/innhold";
import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { type ReactNode } from "react";
import { Figur } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { brikkeStil, ROLLE_FOR, type Rolle } from "../shared/farger";
import { EksamenD24Multiplikasjon, EksamenD25AluKontroll, EksamenD25Multiplikasjon } from "./lec5-eksamen";
import { FigurAlu32, FigurAluKontroll, FigurBnegate, FigurEnBitAlu, FigurFixedPoint, FigurFulladder, FigurHalvadder, FigurMultiplikasjonsmaskin, FigurNullDeteksjon, FigurOverflyt, FigurRippel, FigurSlt } from "./lec5-visuelt";
import { SimAluKontroll, SimDivisjon, SimEnBitAlu, SimFlerbitAdder, SimMultiplikasjon, SimSimd } from "./lec5-sim";

// Forelesning 5: aritmetisk-logisk enhet (ALU). Eksamen styrer innholdet, og figurene forklarer kretsen steg for steg.
// Rollefargene er de samme som i forelesning 3 og 4 (docs/tdt4160-pedagogisk-standard.md).

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

// ---- Hjelpere: samme kortoppsett som i de andre forelesningene ----

// Nummererte steg. Hvert steg er én handling, og svaret står i steget.
function Steg({ children }: { children: ReactNode }) {
  return <ol className="t4160-m10-steg">{children}</ol>;
}

function Kort({ nr, tittel, children }: { nr: number; tittel: string; children: ReactNode }) {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">{nr}</span>
        <span className="t4160-m10-tittel">{tittel}</span>
      </div>
      {children}
    </div>
  );
}

// Figur og forklaring side om side der skjermen er bred nok. På smal skjerm legges forklaringen under figuren.
function Rad({ figur, tekst, children }: { figur: ReactNode; tekst?: string; children: ReactNode }) {
  return (
    <div className="t4160-rad t4160-rad-bred">
      <figure className="t4160-figur-wrap">
        {figur}
        {tekst && <figcaption>{tekst}</figcaption>}
      </figure>
      <div className="t4160-rad-tekst">{children}</div>
    </div>
  );
}

// Bit for bit, fra høyre. Hver kolonne har sin rollefarge: A er verdi, B er kilde, bærtall inn er valg,
// sifferet er mål, og bærtall ut er tilstand. Bærtallet ut fra én bit er bærtallet inn til neste.
function BitForBit({ a, b, bredde = 4 }: { a: number; b: number; bredde?: number }) {
  const rader: Array<{ bit: number; a: number; b: number; inn: number; siffer: number; ut: number }> = [];
  let inn = 0;
  for (let i = 0; i < bredde; i++) {
    const ai = (a >> i) & 1;
    const bi = (b >> i) & 1;
    const sum = ai + bi + inn;
    rader.push({ bit: i, a: ai, b: bi, inn, siffer: sum % 2, ut: sum >= 2 ? 1 : 0 });
    inn = sum >= 2 ? 1 : 0;
  }
  const svar = rader.map(r => r.siffer).reverse().join("");
  const celle = (v: number, rolle: Rolle) => (
    <span className="t4160-chip" style={brikkeStil(rolle)}>{v}</span>
  );
  return (
    <div>
      <table className="t4160-tabell">
        <thead>
          <tr><th>Bit</th><th>A</th><th>B</th><th>Bærtall inn</th><th>Siffer</th><th>Bærtall ut</th></tr>
        </thead>
        <tbody>
          {rader.map(r => (
            <tr key={r.bit}>
              <td>{r.bit}{r.bit === 0 ? " (høyre)" : ""}</td>
              <td>{celle(r.a, ROLLE_FOR.verdi)}</td>
              <td>{celle(r.b, ROLLE_FOR.kilde)}</td>
              <td>{celle(r.inn, ROLLE_FOR.valg)}</td>
              <td>{celle(r.siffer, ROLLE_FOR.mål)}</td>
              <td>{celle(r.ut, ROLLE_FOR.tilstand)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Sifrene fra bit {bredde - 1} ned til 0 gir <strong>{svar}</strong>, som er {parseInt(svar, 2)}.{rader[bredde - 1].ut === 1 ? " Bærtallet ut fra bit " + (bredde - 1) + " forsvinner, fordi resultatet bare har " + bredde + " bit." : ""}</p>
    </div>
  );
}

// ---- Tema 5.1: ALU-en og enkle operasjoner ----

export function Tema51() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f5">
      <p className="t4160-ingress">ALU-en regner på to tall, A og B. Kontrollsignalene velger hva som kommer ut.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: gjengi en 1-bit ALU</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: A.5.6 og A.5.8 i læreboken</span>
      </Mal>

      <Kort nr={1} tittel="AND og OR for hånd">
        <p>Regn bit for bit. AND gir 1 bare når begge bitene er 1. OR gir 1 når minst én bit er 1.</p>
        <table className="t4160-tabell">
          <thead><tr><th>A</th><th>B</th><th>A AND B</th><th>A OR B</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td>1</td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>1</td></tr>
            <tr><td>1</td><td>1</td><td>1</td><td>1</td></tr>
          </tbody>
        </table>
        <p>Eksempel: 1100 AND 1010 = 1000, og 1100 OR 1010 = 1110.</p>
      </Kort>

      <Kort nr={2} tittel="Én bit i maskinvaren">
        <Rad figur={<FigurEnBitAlu a={1} b={0} cin={0} binvert={0} op={2} />} tekst="1-bit ALU med AND, OR og addisjon. Operation velger utgangen fra multiplekseren, og Binvert inverterer B.">
          <p>Alle tre kretsene regner ut samtidig for én bit. En multiplekser velger hvilket resultat som sendes ut.</p>
          <p><strong>Binvert</strong> inverterer B, og <strong>Operation</strong> velger AND, OR eller add.</p>
        </Rad>
        <ReferansekortKnapp sted="Integer Computational: and, or og add i instruksjonstabellen" />
        <p>Prøv selv: velg operasjon og bitverdier. Legg merke til at AND gir 1 bare når begge er 1.</p>
        <SimEnBitAlu />
      </Kort>
    </div>
  );
}

// ---- Tema 5.2: Addisjon og bærtall ----

export function Tema52() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f5">
      <p className="t4160-ingress">Addisjon gjøres bit for bit, og bærtallet fra én bit går inn i den neste. Det er den samme metoden som når du regner for hånd.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: halvadder og fulladder</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: flerbitsadder med bærtall</span>
      </Mal>

      <Kort nr={1} tittel="Addisjon for hånd: 0110 + 0111">
        <p>Legg sammen fra høyre. Bærtallet blir 1 når summen i kolonnen er 2 eller mer, og det går til neste kolonne.</p>
        <BitForBit a={6} b={7} />
      </Kort>

      <Kort nr={2} tittel="Halvadderen og fulladderen">
        <Rad figur={<FigurHalvadder a={1} b={1} />} tekst="Halvadder med a = 1 og b = 1. Summen blir 0, og CarryOut blir 1.">
          <p><strong>Halvadderen</strong> legger sammen to bit. Summen er XOR, og bærtallet er AND.</p>
        </Rad>
        <Rad figur={<FigurFulladder a={1} b={1} cin={1} />} tekst="Fulladder med a = 1, b = 1 og CarryIn = 1. Summen blir 1, og CarryOut blir 1.">
          <p><strong>Fulladderen</strong> legger sammen to bit og et bærtall inn. To halvadderer gjør jobben, og en OR-port samler bærtallene. <strong>CarryIn</strong> er bærtallet inn, og <strong>CarryOut</strong> er bærtallet ut.</p>
        </Rad>
      </Kort>

      <Kort nr={3} tittel="Bærtallet ripler gjennom bitene">
        <figure className="t4160-figur-wrap">
          <FigurRippel a={6} b={7} cin={0} />
          <figcaption>Fire fulladdere i rekke for 6 + 7. Hver bit viser bærtallet inn og ut.</figcaption>
        </figure>
        <p>CarryOut fra bit 0 blir CarryIn til bit 1, og så videre. Det er den samme tabellen som over, bare med kretser.</p>
        <p className="t4160-merk">Denne kretsen kalles ripple-carry. Læreboken har en raskere variant, carry lookahead, i seksjon A.6. Den kan hoppes over. Addertre for multiplikasjon forklares i tema 5.5.</p>
        <p>Prøv selv: bytt bitene i a og b. Bærtallene per bit viser hvordan addisjonen går.</p>
        <SimFlerbitAdder />
      </Kort>
    </div>
  );
}

// ---- Tema 5.3: Subtraksjon, overflyt og nulldeteksjon ----

export function Tema53() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f5">
      <p className="t4160-ingress">Subtraksjon er addisjon av det negative tallet. Det gir samme krets som addisjon, med få ekstra signaler.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: subtraksjon med to-komplement</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: skille bærtall fra overflyt</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: nulldeteksjon for beq</span>
      </Mal>

      <Kort nr={1} tittel="Subtraksjon for hånd: 7 − 2">
        <Steg>
          <li><strong>Negativt tall:</strong> −2 i fire bit. 0010 inverteres til 1101, og 1 legges til: 1101 + 1 = <strong>1110</strong>.</li>
          <li><strong>Addisjon:</strong> 7 − 2 = 7 + (−2) = 0111 + 1110.</li>
        </Steg>
        <BitForBit a={7} b={14} />
      </Kort>

      <Kort nr={2} tittel="Samme krets som addisjon">
        <Rad figur={<FigurBnegate a={7} b={2} />} tekst="Subtraksjon 7 − 2 i fire bit. B inverteres til 1101, CarryIn er 1, og resultatet er 0101.">
          <p><strong>Bnegate</strong> inverterer B, og setter <strong>CarryIn</strong> i bit 0 til 1. Da er a − b det samme som a + ¬b + 1.</p>
        </Rad>
        <ReferansekortKnapp sted="Integer Computational: sub (rs1 − rs2) og slt for sammenligning" />
      </Kort>

      <Kort nr={3} tittel="Bærtall ut og overflyt er ikke det samme">
        <p><strong>CarryOut</strong> fra MSB betyr at en usignert sum ikke får plass i n bit. <strong>Overflow</strong> betyr at det signerte resultatet har feil fortegn.</p>
        <Rad figur={<FigurOverflyt />} tekst="Fire 4-bit eksempler. Overflyt skjer bare når to like fortegn gir motsatt fortegn.">
          <ul>
            <li><strong>Overflyt uten bærtall ut:</strong> 0111 + 0001 = 1000. Det er +8 som ikke får plass, og resultatet blir −8.</li>
            <li><strong>Bærtall ut uten overflyt:</strong> 1111 + 0001 = 0000. Det er −1 + 1, og fortegnet er riktig.</li>
            <li><strong>Begge:</strong> 1000 + 1111 = 0111. Det er −8 + (−1), og både bærtall ut og overflyt er 1.</li>
          </ul>
        </Rad>
        <p>Prøv 127 + 1, −128 + (−1) og −1 + 1 i simuleringen i tema 5.2. Der er verdiene 8 bit, og du ser bærtall og overflyt hver for seg.</p>
      </Kort>

      <Kort nr={4} tittel="Zero for beq">
        <Rad figur={<FigurNullDeteksjon resultat={0} />} tekst="Nulldeteksjon: resultatet er 0000, så Zero blir 1. Bare ett 1-bit gir Zero = 0.">
          <p><strong>Zero</strong> er 1 når alle resultatbitene er 0. Dette brukes av beq, som tester om a − b er 0.</p>
        </Rad>
      </Kort>
    </div>
  );
}

// ---- Tema 5.4: ALU-kontroll, slt og den 32-bit ALU-en ----

export function Tema54() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f5">
      <p className="t4160-ingress">Den 32-bit ALU-en er 32 kopier av samme 1-bit ALU. Kontrollsignalene velger operasjonen for alle bitene samtidig.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: bygge 32 bit av 1-bit ALU-er</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: velge ALU-kontroll for en operasjon</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forklare slt med Less og Set</span>
      </Mal>

      <Kort nr={1} tittel="Fra én bit til 32 bit">
        <Rad figur={<FigurAlu32 />} tekst="32-bit ALU bygget av 1-bit ALU-er. Kontrollsignalene går til alle blokkene, og bærtallet ripler fra bit 0 til bit 31.">
          <p>Bærtallet går fra bit 0 til bit 31. Ainvert, Bnegate og Operation går til alle blokkene.</p>
        </Rad>
      </Kort>

      <Kort nr={2} tittel="Kontrollsignalene">
        <p><strong>Ainvert</strong> inverterer A. <strong>Bnegate</strong> inverterer B og setter CarryIn i bit 0. <strong>Operation</strong> er to bit: 00 AND, 01 OR, 10 add og 11 Less (slt).</p>
        <Figur tekst="ALU-kontrollen for AND, OR, add, subtract og slt. Subtract er 0110, og slt er 0111.">
          <FigurAluKontroll valgt={3} />
        </Figur>
        <p>Prøv selv med operasjonene i simuleringen. Legg merke til hvilken krets som sender resultatet ut.</p>
        <SimAluKontroll />
      </Kort>

      <Kort nr={3} tittel="slt for hånd, og Less og Set i maskinvaren">
        <p><strong>For hånd:</strong> slt gir 1 hvis a er mindre enn b med fortegn. −1 slt 2 gir 1, fordi −1 &lt; 2. 5 slt 3 gir 0.</p>
        <p><strong>I maskinvaren:</strong> Less er en fjerde inngang til multiplekseren i bit 0. Set er Sum-MSB xor Overflow. Når slt kjøres, går Set til Less i bit 0, og rd får verdien 1 hvis a &lt; b med fortegn.</p>
        <Rad figur={<FigurSlt />} tekst="slt: a − b gir Sum-MSB. Xor med Overflow gir Set, og Set går til Less i bit 0.">
          <Steg>
            <li><strong>Regn a − b:</strong> −1 − 2 = −3 gir Sum-MSB = 1.</li>
            <li><strong>Overflyt:</strong> −3 får plass i fire bit, så Overflow = 0.</li>
            <li><strong>Set:</strong> 1 xor 0 = 1. Så rd = 1.</li>
          </Steg>
        </Rad>
        <ReferansekortKnapp sted="Integer Computational: slt og sltu" />
      </Kort>

      <section>
        <h3>Eksamensoppgave</h3>
        <EksamenD25AluKontroll />
      </section>
    </div>
  );
}

// ---- Tema 5.5: Multiplikasjon, divisjon og SIMD ----

export function Tema55() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f5">
      <p className="t4160-ingress">Multiplikasjon er en serie addisjoner, og divisjon er en serie subtraksjoner. SIMD gjør flere små operasjoner i parallell i samme ALU.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: multiplikasjon i maskinvare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: divisjon i maskinvare</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: SIMD</span>
      </Mal>

      <Kort nr={1} tittel="Multiplikasjon for hånd: 1000 × 1101">
        <p>Hver 1 i multiplier gir multiplicand forskjøvet til bitens plass. Hver 0 gir ingenting.</p>
        <Steg>
          <li><strong>Bit 0 er 1:</strong> 0000 1000</li>
          <li><strong>Bit 1 er 0:</strong> 0000 0000</li>
          <li><strong>Bit 2 er 1:</strong> 0010 0000, altså 1000 forskjøvet to plasser</li>
          <li><strong>Bit 3 er 1:</strong> 0100 0000, altså 1000 forskjøvet tre plasser</li>
        </Steg>
        <p>Summen er 0000 1000 + 0010 0000 + 0100 0000 = 0110 1000, som er 104. Det er 8 · 13.</p>
      </Kort>

      <Kort nr={2} tittel="Multiplikasjon i maskinvare">
        <Rad figur={<FigurMultiplikasjonsmaskin />} tekst="Maskinvare for multiplikasjon. Test på minste bit i multiplier avgjør om ALU-en legger til.">
          <p>Multiplicand skiftes venstre, og multiplier skiftes høyre. Produktregisteret får addert multiplicand når den minste bit i multiplier er 1.</p>
        </Rad>
        <SimMultiplikasjon />
        <ReferansekortKnapp sted="M-utvidelsen: mul og div under Integer Multiplication and Division" />
      </Kort>

      <section>
        <h3>Eksamensoppgaver</h3>
        <EksamenD25Multiplikasjon />
        <EksamenD24Multiplikasjon />
      </section>

      <Kort nr={3} tittel="Divisjon for hånd: 13 : 3">
        <p>Divisjon er gjentatt subtraksjon. Tell hvor mange ganger divisoren går i tallet, og det som er igjen, er resten.</p>
        <Steg>
          <li>13 − 3 = 10, teller 1</li>
          <li>10 − 3 = 7, teller 2</li>
          <li>7 − 3 = 4, teller 3</li>
          <li>4 − 3 = 1, teller 4</li>
          <li>1 − 3 er negativt, så vi stopper.</li>
        </Steg>
        <p>Kvotient 4, og rest 1. Sjekk: 3 · 4 + 1 = 13.</p>
        <p>Maskinvaren gjør det samme, én kvotientbit om gangen. Divisoren skiftes høyre hvert steg, og rest sammenlignes med den. Er differansen negativ, beholdes forrige rest og kvotientbiten blir 0. Ellers blir rest differansen og kvotientbiten blir 1.</p>
        <p>Samme metode på 0110 1000 (104) delt på 1110 (14) gir kvotient 0111 (7) og rest 0110 (6). Sjekk: 14 · 7 + 6 = 104.</p>
        <SimDivisjon />
      </Kort>

      <Kort nr={4} tittel="SIMD: flere små addisjoner samtidig">
        <p>Mange bruksområder trenger bare 8 bit per verdi. En bred ALU kan deles i felt, og bærtallet mellom feltene stoppes. Dermed kan fire små addisjoner skje i samme instruksjon.</p>
        <SimSimd />
      </Kort>
    </div>
  );
}

// ---- Tema 5.6: Fixed point og flyttall ----

export function Tema56() {
  return (
    <div className="t4160-tema t4160-visuell t4160-f5">
      <p className="t4160-ingress">Med heltall må vi velge hvor kommaet står. Fixed point setter kommaet på et fast sted. Regning med flyttall er tema i forelesning 6.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper med fixed point</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: motivasjonen for flyttall</span>
      </Mal>

      <Kort nr={1} tittel="Fixed point">
        <Rad figur={<FigurFixedPoint />} tekst="Fixed point med to heltallsbit og to brøkbit. 01.10 er 1,5, 10.01 er 2,25 og 11.11 er 3,75.">
          <p>Hver bitposisjon har en fast vekt. Her er to heltallsbit og to brøkbit, slik at oppløsningen er 0,25 og største verdi er 3,75.</p>
          <p><strong>Fordel:</strong> regning fungerer som med heltall. <strong>Ulempe:</strong> kommaet står fast, så vi må velge mellom stort område og fin oppløsning.</p>
        </Rad>
      </Kort>

      <p>Løsningen er flyttall. Kommaet flyter, og tallet skrives som (−1)<sup>s</sup> · fraction · 2<sup>exponent</sup>, slik at samme format dekker både store og små tall. Regning med flyttall står i forelesning 6.</p>
    </div>
  );
}

// ---- Oversikt ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF5() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f5`}
      intro={<p>Forelesningen viser hvordan ALU-en bygges av små kretser: først én bit, så en 32-bit ALU, og til slutt operasjoner som multiplikasjon og divisjon.</p>}
      seksjoner={[
        {
          id: 1,
          label: "3.3",
          title: "ALU-en og enkle operasjoner",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>ALU-en er kretsen som utfører operasjonene. En 1-bit ALU kan gjøre AND, OR og addisjon.</p>
                  <p>Kontrollsignalene velger operasjon, og en multiplekser velger hvilket resultat som går ut.</p>
                </>
              }
              figur={<FigurEnBitAlu a={1} b={0} cin={0} binvert={0} op={2} />}
            />
          ),
        },
        {
          id: 2,
          label: "3.3",
          title: "Addisjon og bærtall",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En fulladder legger sammen to bit og et bærtall inn, og gir en sum og et bærtall ut.</p>
                  <p>Når fulladderne kobles i rekke, får du en flerbitsadder. Bærtallet ripler fra bit til bit.</p>
                </>
              }
              figur={<FigurRippel a={6} b={7} cin={0} />}
            />
          ),
        },
        {
          id: 3,
          label: "3.3",
          title: "Subtraksjon, overflyt og nulldeteksjon",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Subtraksjon er addisjon av det inverterte tallet med CarryIn = 1.</p>
                  <p>Overflyt skjer når to tall med samme fortegn gir et resultat med motsatt fortegn. Zero blir 1 når resultatet er 0.</p>
                </>
              }
              figur={<FigurBnegate a={7} b={2} />}
            />
          ),
        },
        {
          id: 4,
          label: "3.3",
          title: "ALU-kontroll og 32-bit ALU",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>32 1-bit ALU-er settes sammen til en 32-bit ALU. Kontrollsignalene styrer alle bitene samtidig.</p>
                  <p>Operasjonen <code>slt</code> sammenligner to tall med subtraksjon, og gir 1 hvis det første er mindre.</p>
                </>
              }
              figur={<FigurAlu32 />}
            />
          ),
        },
        {
          id: 5,
          label: "3.3",
          title: "Multiplikasjon, divisjon og SIMD",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Multiplikasjon legger til multiplikanden for hver 1 i multiplikatoren, og skifter etter hvert steg. Divisjon er gjentatt subtraksjon og skifting.</p>
                  <p>SIMD deler et register i felt, og utfører samme operasjon på alle feltene samtidig.</p>
                </>
              }
              figur={<FigurMultiplikasjonsmaskin />}
            />
          ),
        },
        {
          id: 6,
          label: "3.3",
          title: "Fixed point og flyttall",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Fixed point har et fast antall bit til heltall og et fast antall bit til brøk. Det er enkelt, men dekker et lite område.</p>
                  <p>Flyttall dekker et mye større område, og er forklart i forelesning 6.</p>
                </>
              }
              figur={<FigurFixedPoint />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f5}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 3.1–3.6 og vedlegg A.5.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T3.3</strong> (delt med forelesning 6): K26 oppgave 3, D25 oppgave 3, D25 oppgave 4, D25 oppgave 5 og D22 oppgave 6 og 7.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoriøving 3</strong> oppgavene 3.3, 3.6–3.8, 3.12, 3.18 og 3.20–3.23.</li>
            </ul>
          ),
        },
        {
          tittel: "Kunnskapstyper",
          children: (
            <ul className="t4160-kunnskap-liste">
              <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
              <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
              <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
