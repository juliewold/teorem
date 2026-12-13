import { type ReactNode } from "react";
import { Figur } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { EksamenD24Multiplikasjon, EksamenD25AluKontroll, EksamenD25Multiplikasjon } from "./lec5-eksamen";
import { FigurAlu32, FigurAluKontroll, FigurBnegate, FigurEnBitAlu, FigurFixedPoint, FigurFulladder, FigurHalvadder, FigurMultiplikasjonsmaskin, FigurNullDeteksjon, FigurOverflyt, FigurRippel, FigurSlt } from "./lec5-visuelt";
import { SimAluKontroll, SimDivisjon, SimEnBitAlu, SimFlerbitAdder, SimMultiplikasjon, SimSimd } from "./lec5-sim";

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

      <p>ALU-en er der alle beregningene skjer. Datastien fra forelesning 4 bruker den til adressene for lw og sw, til subtraksjonen i beq, og til add, sub, and og or.</p>
      <h3>1. Én bit om gangen</h3>
      <p>Alle operasjonene regnes ut samtidig for én bit. En multiplekser velger hvilket resultat som sendes ut. <strong>Binvert</strong> inverterer B, og <strong>Operation</strong> velger AND, OR eller add.</p>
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

      <h3>Først for hånd</h3>
      <p>Vi legger sammen 0110 (6) og 0111 (7) bit for bit, fra høyre. Bærtallet blir 1 når summen i kolonnen er 2 eller mer.</p>
      <ul className="t4160-merk-liste">
        <li><strong>Bit 0:</strong> 0 + 1 = 1. Bærtallet er 0.</li>
        <li><strong>Bit 1:</strong> 1 + 1 = 10. Sifferet er 0, og bærtallet er 1.</li>
        <li><strong>Bit 2:</strong> 1 + 1 + 1 (bærtallet) = 11. Sifferet er 1, og bærtallet er 1.</li>
        <li><strong>Bit 3:</strong> 0 + 0 + 1 (bærtallet) = 1. Sifferet er 1, og bærtallet er 0.</li>
      </ul>
      <p>Resultatet er 1101, som er 13. Hver bit i maskinvaren er en krets som gjør dette: to bit og et bærtall inn, og et siffer og et bærtall ut.</p>

      <h3>1. Halvadderen</h3>
      <p>En halvadder legger sammen to bit. Summen er XOR, og bærtallet er AND.</p>
      <Figur tekst="Halvadder med a = 1 og b = 1. Summen blir 0, og CarryOut blir 1.">
        <FigurHalvadder a={1} b={1} />
      </Figur>

      <h3>2. Fulladderen</h3>
      <p>En fulladder legger sammen to bit og et bærtall inn. To halvadderer gjør jobben, og en OR-port samler bærtallene. <strong>CarryIn</strong> er bærtallet inn, og <strong>CarryOut</strong> er bærtallet ut.</p>
      <Figur tekst="Fulladder med a = 1, b = 1 og CarryIn = 1. Summen blir 1, og CarryOut blir 1.">
        <FigurFulladder a={1} b={1} cin={1} />
      </Figur>

      <h3>3. Bærtallet ripler gjennom bitene</h3>
      <p>CarryOut fra bit 0 blir CarryIn til bit 1, og så videre. Bærtallet må derfor gjennom alle bitene før resultatet er sikkert.</p>
      <p className="t4160-merk">Denne kretsen kalles ripple-carry. Læreboken har en raskere variant, carry lookahead, i seksjon A.6, og seksjonen kan hoppes over. Den er ikke en del av T3.3. Addertre for multiplikasjon forklares i tema 5.5.</p>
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
      <p>For å trekke fra må vi kunne skrive negative tall. I to-komplement er −2 i fire bit lik 1110: vi inverterer 0010 til 1101, og legger til 1.</p>
      <p>a − b er det samme som a + ¬b + 1. <strong>Bnegate</strong> inverterer B, og setter <strong>CarryIn</strong> i bit 0 til 1.</p>
      <Figur tekst="Subtraksjon 7 − 2 i fire bit. B inverteres til 1101, CarryIn er 1, og resultatet er 0101.">
        <FigurBnegate a={7} b={2} />
      </Figur>
      <ReferansekortKnapp sted="Integer Computational: sub (rs1 − rs2) og slt for sammenligning" />

      <h3>2. Bærtall ut og overflyt er ikke det samme</h3>
      <p><strong>CarryOut</strong> fra MSB betyr at en usignert sum ikke får plass i n bit. <strong>Overflow</strong> betyr at det signerte resultatet har feil fortegn.</p>
      <Figur tekst="Fire 4-bit eksempler. Overflyt skjer bare når to like fortegn gir motsatt fortegn.">
        <FigurOverflyt />
      </Figur>
      <ul>
        <li><strong>Overflyt uten bærtall ut:</strong> 0111 + 0001 = 1000. Det er +8 som ikke får plass, og resultatet blir −8.</li>
        <li><strong>Bærtall ut uten overflyt:</strong> 1111 + 0001 = 0000. Det er −1 + 1, og fortegnet er riktig.</li>
        <li><strong>Begge:</strong> 1000 + 1111 = 0111. Det er −8 + (−1), og både bærtall ut og overflyt er 1.</li>
      </ul>
      <p>Prøv 127 + 1, −128 + (−1) og −1 + 1 i simuleringen i tema 5.2. Der er verdiene 8 bit, og du ser bærtall og overflyt hver for seg.</p>

      <h3>3. Zero for beq</h3>
      <p><strong>Zero</strong> er 1 når alle resultatbitene er 0. Dette brukes av beq, som tester om a − b er 0.</p>
      <Figur tekst="Nulldeteksjon: resultatet er 0000, så Zero blir 1. Bare ett 1-bit gir Zero = 0.">
        <FigurNullDeteksjon resultat={0} />
      </Figur>
    </div>
  );
}

// ---- Tema 5.4: ALU-kontroll, slt og den 32-bit ALU-en ----

export function Tema54() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Den 32-bit ALU-en er 32 kopier av samme 1-bit ALU. Kontrollsignalene velger operasjonen for alle bitene samtidig.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: bygge 32 bit av 1-bit ALU-er</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: velge ALU-kontroll for en operasjon</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forklare slt med Less og Set</span>
      </Mal>

      <h3>1. Fra én bit til 32 bit</h3>
      <p>Bærtallet går fra bit 0 til bit 31. Ainvert, Bnegate og Operation går til alle blokkene.</p>
      <Figur tekst="32-bit ALU bygget av 1-bit ALU-er. Kontrollsignalene går til alle blokkene, og bærtallet ripler fra bit 0 til bit 31.">
        <FigurAlu32 />
      </Figur>

      <h3>2. Kontrollsignalene</h3>
      <p><strong>Ainvert</strong> inverterer A. <strong>Bnegate</strong> inverterer B og setter CarryIn i bit 0. <strong>Operation</strong> er to bit: 00 AND, 01 OR, 10 add og 11 Less (slt).</p>
      <Figur tekst="ALU-kontrollen for AND, OR, add, subtract og slt. Subtract er 0110, og slt er 0111.">
        <FigurAluKontroll valgt={3} />
      </Figur>
      <p>Prøv selv med operasjonene i simuleringen. Legg merke til hvilken krets som sender resultatet ut.</p>
      <SimAluKontroll />

      <h3>3. slt, Less og Set</h3>
      <p><strong>Less</strong> er en fjerde inngang til multiplekseren i bit 0. <strong>Set</strong> er Sum-MSB xor Overflow. Når slt kjøres, går Set til Less i bit 0, og rd får verdien 1 hvis a &lt; b med fortegn.</p>
      <Figur tekst="slt: a − b gir Sum-MSB. Xor med Overflow gir Set, og Set går til Less i bit 0.">
        <FigurSlt />
      </Figur>
      <ReferansekortKnapp sted="Integer Computational: slt og sltu" />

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
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: divisjon i maskinvare</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: SIMD</span>
      </Mal>

      <h3>1. Multiplikasjon for hånd</h3>
      <p>Multiplikasjon er ganging med forskyvning og summering, slik vi gjør det på papiret. Hver 1 i multiplier gir multiplicand forskjøvet til bitens plass. Hver 0 gir ingenting.</p>
      <p>1000 × 1101 (8 × 13):</p>
      <ul className="t4160-merk-liste">
        <li><strong>Bit 0 er 1:</strong> 0000 1000</li>
        <li><strong>Bit 1 er 0:</strong> 0000 0000</li>
        <li><strong>Bit 2 er 1:</strong> 0010 0000, altså 1000 forskjøvet to plasser</li>
        <li><strong>Bit 3 er 1:</strong> 0100 0000, altså 1000 forskjøvet tre plasser</li>
      </ul>
      <p>Summen er 0000 1000 + 0010 0000 + 0100 0000 = 0110 1000, som er 104.</p>

      <h3>2. Multiplikasjon i maskinvare</h3>
      <p>Multiplicand skiftes venstre, og multiplier skiftes høyre. Produktregisteret får addert multiplicand når den minste bit i multiplier er 1.</p>
      <Figur tekst="Maskinvare for multiplikasjon. Test på minste bit i multiplier avgjør om ALU-en legger til.">
        <FigurMultiplikasjonsmaskin />
      </Figur>
      <SimMultiplikasjon />
      <ReferansekortKnapp sted="M-utvidelsen: mul og div under Integer Multiplication and Division" />

      <h3>Eksamensoppgaver</h3>
      <EksamenD25Multiplikasjon />
      <EksamenD24Multiplikasjon />

      <h3>3. Divisjon</h3>
      <p>Divisjon er gjentatt subtraksjon. For hånd: 104 : 14 gir 7 med rest 6, fordi 14 · 7 = 98 og 104 − 98 = 6. Maskinvaren gjør det samme, én kvotientbit om gangen.</p>
      <p>Divisoren skiftes høyre hvert steg, og rest sammenlignes med den. Er differansen negativ, beholdes forrige rest og kvotientbiten blir 0. Ellers blir rest differansen og kvotientbiten blir 1.</p>
      <SimDivisjon />

      <h3>4. SIMD</h3>
      <p>Mange bruksområder trenger bare 8 bit per verdi. En bred ALU kan deles i felt, og bærtallet mellom feltene stoppes. Dermed kan fire små addisjoner skje i samme instruksjon.</p>
      <SimSimd />
    </div>
  );
}

// ---- Tema 5.6: Fixed point og flyttall ----

export function Tema56() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Med heltall må vi velge hvor kommaet står. Fixed point setter kommaet på et fast sted. Regning med flyttall er tema i forelesning 6.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper med fixed point</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: motivasjonen for flyttall</span>
      </Mal>

      <h3>1. Fixed point</h3>
      <p>Hver bitposisjon har en fast vekt. Her er to heltallsbit og to brøkbit, slik at oppløsningen er 0,25 og største verdi er 3,75.</p>
      <Figur tekst="Fixed point med to heltallsbit og to brøkbit. 01.10 er 1,5, 10.01 er 2,25 og 11.11 er 3,75.">
        <FigurFixedPoint />
      </Figur>
      <p><strong>Fordel:</strong> regning fungerer som med heltall. <strong>Ulempe:</strong> kommaet står fast, så vi må velge mellom stort område og fin oppløsning.</p>
      <p>Løsningen er flyttall. Kommaet flyter, og tallet skrives som (−1)<sup>s</sup> · fraction · 2<sup>exponent</sup>, slik at samme format dekker både store og små tall. Regning med flyttall står i forelesning 6.</p>
    </div>
  );
}

// ---- Oversikt ----

export function OversiktF5() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen viser hvordan ALU-en bygges av små kretser. Du følger én bit, deretter en flerbitsadder, subtraksjon og overflyt, og til slutt multiplikasjon, divisjon og SIMD.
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
          <tr><td>T3.3 Carry og overflyt</td><td>Tema 5.2 og 5.3</td><td>Ikke eget spørsmål i D24, D25, K25 eller K26</td></tr>
          <tr><td>T3.3 slt, Less og Set</td><td>Tema 5.4</td><td>Ikke eget ALU-spørsmål i D24, D25, K25 eller K26</td></tr>
          <tr><td>T3.3 Multiplikasjon og divisjon i maskinvare</td><td>Tema 5.5</td><td>D25 4.1 og 4.2, D24 2.4</td></tr>
          <tr><td>T3.3 SIMD</td><td>Tema 5.5</td><td>Ikke eget spørsmål om SIMD-instruksjoner i D24, D25, K25 eller K26</td></tr>
          <tr><td>T3.3 Fixed point, fordeler og ulemper</td><td>Tema 5.6</td><td>Ikke eget spørsmål i D24, D25, K25 eller K26</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">Flyttallsregning, konvertering mellom desimaltall og flyttall, og flyttallsmultiplikasjon i maskinvare står i forelesning 6.</p>
    </div>
  );
}
