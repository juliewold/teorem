import { KunnskapsTag } from "../shared/innhold";
import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { Figur } from "../shared/innhold";
import { EksamenD24Flersykel, EksamenD25Flyttall, EksamenK26Flersykel, EksamenK26Flyttall } from "./lec6-eksamen";
import { FeltBits, FeltBits8, FigurTallinje } from "./lec6-visuelt";
import { KritiskStiFigur } from "./lec6-kritisk";
import { FlersyklusDatasti, FlersyklusLab, FlersyklusTilstander } from "./lec6-datasti";
import { SimIeee, SimKonvertering, SimRegning, SimToy, SimYtelse } from "./lec6-sim";
import { EKSAMENSSIGNAL, FORLOP, LAREBOKSIGNAL, LATENS_PS, SINGLE, SPOR, SYKEL_BEGRUNNELSE, TILSTANDER, TILSTANDSNAVN, tilFlyttall, toyFraBits, type SporSteg } from "./lec6-logikk";

// Forelesning 6: flyttall og flersykelprosessoren. Eksamen styrer innholdet, og figurene og simuleringene
// forklarer hvert steg. Rollefargene er de samme som i forelesning 3, 4 og 5.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

// ---- Tema 6.1: Hvorfor flyttall, og hvordan et tall lagres ----

export function Tema61() {
  const atten = tilFlyttall(18.5, SINGLE).felt;
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Med fast komma må du velge mellom få desimaler og svært store tall. Flyttall skalerer tallet med en eksponent, på samme måte som standardform.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: formelen for flyttall</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: gjøre om et desimaltall til flyttall og tilbake</span>
      </Mal>

      <h3>1. Desimaltall til binær, og normalisering</h3>
      <p>Plassene til venstre for komma er 1, 2, 4, 8 og så videre. Plassene til høyre er ½, ¼ og så videre. Vi skriver 18,5 med én bit per plass.</p>
      <table className="t4160-tabell">
        <thead><tr><th>Plass</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th><th>,</th><th>½</th></tr></thead>
        <tbody><tr><td>Bit</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>,</td><td>1</td></tr></tbody>
      </table>
      <p>18 = 16 + 2, og 0,5 = ½. Altså 10010,1.</p>
      <p>Normaliser ved å flytte kommaet til det står én 1 foran. Hver gang kommaet flyttes én plass til venstre, deles tallet på 2, og eksponenten går opp med 1.</p>
      <table className="t4160-tabell">
        <thead><tr><th>Flytt</th><th>Tallet nå</th><th>Eksponent</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>10010,1</td><td>0</td></tr>
          <tr><td>1</td><td>1001,01</td><td>1</td></tr>
          <tr><td>2</td><td>100,101</td><td>2</td></tr>
          <tr><td>3</td><td>10,0101</td><td>3</td></tr>
          <tr><td>4</td><td><strong>1,00101</strong></td><td>4</td></tr>
        </tbody>
      </table>
      <p>Nå står det én 1 foran kommaet, så tallet er normalisert: 1,00101 · 2<sup>4</sup>. Fraksjonen er 00101. Den ledende 1-en lagres ikke, fordi den alltid er der.</p>

      <h4>Koding til 32 bit, steg for steg</h4>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span><strong>Fortegn:</strong> 18,5 er positivt, så fortegnsbitet er 0.</li>
        <li><span className="t4160-steg-nr">2</span><strong>Eksponent:</strong> 4 + bias 127 = 131 = 1000 0011.</li>
        <li><span className="t4160-steg-nr">3</span><strong>Fraksjon:</strong> 00101 etterfulgt av nuller til 23 bit, altså 0010 1000 0000 0000 0000 000.</li>
        <li><span className="t4160-steg-nr">4</span><strong>Heksadesimalt:</strong> 0 1000 0011 0010 1000 … = 0100 0001 1001 0100 0000 0000 0000 0000 = <code>0x41940000</code>.</li>
      </ol>

      <h3>2. Tre felt, én formel</h3>
      <p><code>(−1)<sup>s</sup> · (1 + fraksjon) · 2<sup>eksponent − bias</sup></code></p>
      <Figur tekst="18,5 i single precision. Fortegn (oransje) er 0, eksponenten (gul) er 131 og fraksjonen (blå) er 0010 1000 …">
        <FeltBits x={atten} f={SINGLE} />
      </Figur>
      <table className="t4160-tabell">
        <thead><tr><th>Felt</th><th>Antall bit</th><th>Verdi for 18,5</th><th>Betydning</th></tr></thead>
        <tbody>
          <tr><td>Fortegn (oransje)</td><td>1</td><td>0</td><td>0 er positivt, og 1 er negativt</td></tr>
          <tr><td>Eksponent (gul)</td><td>8</td><td>1000 0011 = 131</td><td>Lagres med bias 127, så 131 − 127 = 4</td></tr>
          <tr><td>Fraksjon (blå)</td><td>23</td><td>0010 1000 …</td><td>Brøkdelen etter den skjulte 1-eren, her 0,00101</td></tr>
        </tbody>
      </table>
      <p>Bias gjør at eksponenten kan være negativ uten eget fortegnsbit. Større eksponent gir alltid større tall, så flyttall med samme fortegn kan sorteres som heltall.</p>

      <h3>3. Et lite format først</h3>
      <p>Før IEEE 754 kan vi se på et format med 8 bit: ett fortegnsbit, fire eksponentbit og tre fraksjonsbit. Verdien er (−1)<sup>s</sup> · fraksjon · 2<sup>eksponent</sup>. Eksponenten er et vanlig heltall uten bias, og fraksjonen er 0,fff.</p>
      <Figur tekst="Tallet 128: 0,5 · 2⁸. Fortegn (oransje) er 0, eksponenten (gul) er 1000 og fraksjonen (blå) er 100.">
        <FeltBits8 x={toyFraBits(0b0_1000_100)} />
      </Figur>
      <Figur tekst="Tallinjen for de positive verdiene. Punktene er tettest nær null og blir glissne for store tall.">
        <FigurTallinje />
      </Figur>
      <p>Den største verdien er 0,875 · 2<sup>15</sup> = 28 672. Tall under 0,0625 rundes ned til null, og det kalles underflyt. Tall over 28 672 gir overflyt.</p>
      <SimToy />

      <h3>4. Prøv selv</h3>
      <p>Skriv inn et tall. Tallet blir til heltallsdelen og brøkdelen, normaliseres, og får en eksponent og en fraksjon.</p>
      <SimKonvertering />
    </div>
  );
}

// ---- Tema 6.2: IEEE 754, bias og spesialverdier ----

export function Tema62() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">IEEE 754 er standarden for flyttall. Single og double har samme oppbygning, men ulik lengde. Noen eksponenter og fraksjoner har spesiell betydning.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: bit-feltene i single og double</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: bias 127 og 1023</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: formatene i oppgaven</span>
      </Mal>

      <h3>1. Single og double</h3>
      <table className="t4160-tabell">
        <thead><tr><th></th><th>Single precision</th><th>Double precision</th></tr></thead>
        <tbody>
          <tr><td>Antall bit</td><td>32</td><td>64</td></tr>
          <tr><td>Eksponent</td><td>8 bit, bias 127</td><td>11 bit, bias 1023</td></tr>
          <tr><td>Fraksjon</td><td>23 bit</td><td>52 bit</td></tr>
          <tr><td>Minste normale tall</td><td>2<sup>−126</sup></td><td>2<sup>−1022</sup></td></tr>
          <tr><td>Største tall</td><td>≈ 3,4 · 10<sup>38</sup></td><td>≈ 1,8 · 10<sup>308</sup></td></tr>
        </tbody>
      </table>
      <p>Bias gjør at tall med stor eksponent og tall med liten eksponent kan sammenlignes med heltallssortering. Større eksponent betyr alltid større tall.</p>

      <h3>2. Spesialverdier</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Eksponent</th><th>Fraksjon</th><th>Betydning</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>0</td><td>±0</td></tr>
          <tr><td>0</td><td>ikke 0</td><td>±denormalisert tall</td></tr>
          <tr><td>1 til 254</td><td>hva som helst</td><td>±flyttall</td></tr>
          <tr><td>255</td><td>0</td><td>±uendelig</td></tr>
          <tr><td>255</td><td>ikke 0</td><td>NaN (ikke et tall)</td></tr>
        </tbody>
      </table>

      <h3>3. Fra heksadesimal til desimal, steg for steg</h3>
      <p>Vi gjør den andre veien med <code>0x41940000</code>, som er 18,5 fra forrige tema.</p>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span><strong>Heks til binær:</strong> 4 = 0100, 1 = 0001, 9 = 1001 og 4 = 0100. De fire siste sifrene er 0, så de blir 0000 hver. Tallet er 0100 0001 1001 0100 0000 0000 0000 0000.</li>
        <li><span className="t4160-steg-nr">2</span><strong>Del i felt:</strong> fortegn 0, eksponent 1000 0011 og fraksjon 0010 1000 0000 0000 0000 000.</li>
        <li><span className="t4160-steg-nr">3</span><strong>Fortegn:</strong> 0, så tallet er positivt.</li>
        <li><span className="t4160-steg-nr">4</span><strong>Eksponent:</strong> 1000 0011 = 131. Med bias 127 blir eksponenten 131 − 127 = 4.</li>
        <li><span className="t4160-steg-nr">5</span><strong>Fraksjon:</strong> 0010 1000 gir 2<sup>−3</sup> + 2<sup>−5</sup> = 0,125 + 0,03125 = 0,15625.</li>
        <li><span className="t4160-steg-nr">6</span><strong>Sett sammen:</strong> (1 + 0,15625) · 2<sup>4</sup> = 1,15625 · 16 = 18,5.</li>
      </ol>

      <h3>4. Koding av −0,75, steg for steg</h3>
      <p>Samme metode som for 18,5, men tallet er negativt.</p>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span><strong>Binært:</strong> 0,75 = 0,5 + 0,25 = 0,11 (binært).</li>
        <li><span className="t4160-steg-nr">2</span><strong>Normaliser:</strong> 0,11 = 1,1 · 2<sup>−1</sup>. Kommaet flyttes én plass til høyre, og eksponenten er −1.</li>
        <li><span className="t4160-steg-nr">3</span><strong>Fortegn:</strong> tallet er negativt, så fortegnsbitet er 1.</li>
        <li><span className="t4160-steg-nr">4</span><strong>Eksponent:</strong> −1 + bias 127 = 126 = 0111 1110.</li>
        <li><span className="t4160-steg-nr">5</span><strong>Fraksjon:</strong> 1 etter den skjulte 1-eren, og resten nuller: 1000 0000 0000 0000 0000 000.</li>
        <li><span className="t4160-steg-nr">6</span><strong>Sett sammen:</strong> 1 · 0111 1110 · 1000 0000 0000 0000 0000 000 = 1011 1111 0100 0000 0000 0000 0000 0000 = <code>0xBF400000</code>.</li>
      </ol>
      <p><strong>Sjekk:</strong> 0xBF400000 gir fortegn 1, eksponent 126 − 127 = −1, og (1 + 0,5) · 2<sup>−1</sup> = 0,75. Altså −0,75.</p>

      <h3>5. Eksamensoppgavene</h3>
      <p>Her er tre eksamensoppgaver. Løs dem selv før du ser på forslagene.</p>
      <EksamenD25Flyttall />
      <EksamenK26Flyttall />

      <h3>6. Prøv selv</h3>
      <p>Bytt bit og se hvordan fortegn, eksponent og fraksjon endrer verdien. Spesialtilfellene er merket med bit-mønsteret sitt.</p>
      <SimIeee />
    </div>
  );
}

// ---- Tema 6.3: Regning med flyttall ----

export function Tema63() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Flyttallsregning gjøres i fem steg. Eksponentene avgjør hvordan significandene skal justeres før de adderes eller multipliseres.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: justering, normalisering og avrunding</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: IEEE 754-formatet</span>
      </Mal>

      <h3>1. Addisjon</h3>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span>Sammenlign eksponentene og finn forskjellen.</li>
        <li><span className="t4160-steg-nr">2</span>Skift significanden med lavest eksponent til samme eksponent.</li>
        <li><span className="t4160-steg-nr">3</span>Legg sammen significandene, med fortegn.</li>
        <li><span className="t4160-steg-nr">4</span>Normaliser resultatet til 1,xxx.</li>
        <li><span className="t4160-steg-nr">5</span>Avrund til antall bit i fraksjonen.</li>
      </ol>
      <p>Eksempelet 0,28125 + 3,0 gir 3,28125. Skiftet er tre plasser, og summen er 1,640625 · 2<sup>1</sup> = 3,28125.</p>

      <h3>2. Multiplikasjon</h3>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span>Adder eksponentene. Bias skal bare trekkes fra én gang.</li>
        <li><span className="t4160-steg-nr">2</span>Multipliser significandene.</li>
        <li><span className="t4160-steg-nr">3</span>Normaliser produktet. Hvis det er to eller større, skiftes det én plass.</li>
        <li><span className="t4160-steg-nr">4</span>Avrund til antall bit i fraksjonen.</li>
      </ol>
      <p>Eksempelet 0,28125 · 3,0 gir 0,84375. Produktet er allerede 1,xxx, så det trengs ikke noe skift.</p>

      <h3>3. Maskinvaren</h3>
      <p>Prinsippene er de samme i maskinvaren: en skifter justerer significanden, en adder legger sammen, en normaliserer flytter den ledende 1-en, og en avrunder gir resultatet. Her beskriver vi prinsippene, ikke kretsene.</p>

      <h3>4. Prøv selv</h3>
      <p>Velg tall og operasjon, og følg stegene. Legg merke til når avrundingen gjør at resultatet er forskjellig fra det eksakte.</p>
      <SimRegning />
    </div>
  );
}

const TYPER = ["R", "lw", "sw", "beq"] as const;

// Kontrollsignalene som er aktive i en tilstand: signaler som er 1, og signaler med en kode, som ALUOp=10. Signaler som er 0 eller X, er utelatt.
function aktiveSignaler(tilstand: number): string {
  const ord = TILSTANDER[tilstand].ord as unknown as Record<string, unknown>;
  return Object.entries(ord)
    .filter(([, v]) => v !== 0 && v !== "X" && v !== "XX")
    .map(([k, v]) => `${k}=${String(v)}`)
    .join(" ");
}

// Den viktigste verdien som er ferdig i en syklus: det som skrives til registeret, eller tallene som er lagret.
function verdiISyklus(s: SporSteg): string {
  if (s.skrevet !== "–") return s.skrevet;
  if (s.tilstand === 0) return `PC + 4 = ${s.ALUOut}`;
  if (s.tilstand === 1) return `A = ${s.A}${s.B !== "–" ? `, B = ${s.B}` : ""}`;
  if (s.MDR !== "–") return `MDR = ${s.MDR}`;
  if (s.ALUOut !== "–") return `ALUOut = ${s.ALUOut}`;
  return "";
}

// Klokkesyklustabellen: én rad per instruksjonstype, én kolonne per klokkesyklus.
function SyklusTabell() {
  const sykler = 5;
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="t4160-tabell">
        <thead>
          <tr><th>Instruksjon</th>{Array.from({ length: sykler }, (_, i) => <th key={i}>Syklus {i + 1}</th>)}</tr>
        </thead>
        <tbody>
          {TYPER.map(t => (
            <tr key={t}>
              <th scope="row">{SPOR[t].instruksjon}<br /><small>{FORLOP[t].length} sykler</small></th>
              {Array.from({ length: sykler }, (_, i) => {
                const tilstand = FORLOP[t][i];
                const s = tilstand === undefined ? undefined : SPOR[t].steg.find(x => x.tilstand === tilstand);
                if (tilstand === undefined || !s) return <td key={i}>–</td>;
                return (
                  <td key={i}>
                    <strong>{tilstand} · {TILSTANDSNAVN[tilstand]}</strong>
                    <div>{verdiISyklus(s)}</div>
                    <small><code>{aktiveSignaler(tilstand)}</code></small>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---- Tema 6.4: Flersykelprosessoren ----

export function Tema64() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">I flersykelprosessoren bruker en instruksjon flere klokkesykler. Hvert steg er kort, og hardware kan brukes flere ganger per instruksjon.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper med flersykel</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de interne registrene</span>
      </Mal>

      <h3>1. Hvorfor flere sykler?</h3>
      <p>I enkeltsykelprosessoren må klokken vare lenge nok for den tregeste instruksjonen. I flersykelprosessoren er hvert steg kortere, så klokken kan gå raskere.</p>
      <ul>
        <li><strong>Fordel:</strong> én minneenhet og én ALU kan brukes flere ganger, så mindre maskinvare trengs.</li>
        <li><strong>Fordel:</strong> klokkefrekvensen kan gå opp fordi hvert steg gjør mindre arbeid.</li>
        <li><strong>Ulempe:</strong> hver instruksjon bruker flere sykler, så ytelsen per instruksjon kan bli lavere.</li>
        <li><strong>Ulempe:</strong> kontrollenheten blir mer komplisert, fordi den må vite hvilket steg den er i.</li>
      </ul>
      <p>Hvis alt skjer i én syklus, må klokken vente på den tregeste instruksjonen, lw. Når hver syklus bare bruker ett minne- eller ALU-steg, kan klokken gå raskere. Prisen er at en instruksjon tar flere sykler.</p>

      <h3>2. Datastien</h3>
      <p>Verdier som brukes i senere sykler, må lagres i registre. Det gir fem nye registre:</p>
      <ul>
        <li><strong>IR</strong> holder instruksjonen til den er ferdig.</li>
        <li><strong>MDR</strong> holder verdien fra minnet.</li>
        <li><strong>A</strong> og <strong>B</strong> holder registerverdiene fra registerfila.</li>
        <li><strong>ALUOut</strong> holder resultatet fra ALU-en til neste sykel.</li>
      </ul>
      <Figur tekst="Datastien. Minne og ALU brukes flere ganger per instruksjon, og de nye registrene holder verdier mellom syklusene.">
        <FlersyklusDatasti />
      </Figur>

      <h3>3. Hva skjer i hver syklus</h3>
      <p>Rad per instruksjonstype, kolonne per klokkesyklus. Hver celle viser tilstanden, verdien som er ferdig i syklusen, og kontrollsignalene som er aktive. «–» betyr at instruksjonen er ferdig.</p>
      <p>Eksemplene: add x5, x1, x2 med x1 = 3 og x2 = 4. lw og sw med x2 = 100 og adressen 108. beq x1, x2, 16 med x1 = x2 = 3.</p>
      <SyklusTabell />
      <p>Hva skjer, og hvorfor:</p>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span><strong>Hent:</strong> PC sendes til minnet, og instruksjonen lagres i IR. ALU-en er ledig, så PC + 4 regnes ut samtidig. Alle instruksjonstyper trenger dette.</li>
        <li><span className="t4160-steg-nr">2</span><strong>Dekod og les registre:</strong> registerverdiene lagres i A og B. Instruksjonstypen er nå kjent, så vi vet hva som skal skje videre.</li>
        <li><span className="t4160-steg-nr">3</span><strong>Utfør:</strong> ALU-en gjør operasjonen. R-type regner A op B, lw og sw regner adressen A + imm, og beq sammenligner A og B. Resultatet lagres i ALUOut, fordi det skal brukes i neste sykel.</li>
        <li><span className="t4160-steg-nr">4</span><strong>Minne eller skriv:</strong> lw leser minnet inn i MDR, sw skriver til minnet, og R-type skriver ALUOut til registeret. Minnet kan bare brukes til én ting per sykel.</li>
        <li><span className="t4160-steg-nr">5</span><strong>Skriv fra minne:</strong> bare lw trenger denne syklusen. Verdien i MDR skrives til registeret.</li>
      </ol>
    </div>
  );
}

// ---- Tema 6.5: Kontrollordet og tilstandsmaskinen ----

export function Tema65() {
  const r = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Kontrollenheten i flersykelprosessoren er en tilstandsmaskin. Hver tilstand gir et kontrollord, og kontrollordet styrer datastien i den syklusen.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: kontrollordet i hver tilstand</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor kontrollenheten er en tilstandsmaskin</span>
      </Mal>

      <h3>1. Hvorfor en tilstandsmaskin?</h3>
      <p>Samme instruksjon har ulike signaler i ulike sykler. Kontrollenheten må derfor vite hvilken syklus den er i, og den lagrer dette i et tilstandsregister.</p>

      <h3>2. Tilstandsdiagrammet</h3>
      <p>Hver instruksjonstype har sin egen vei gjennom diagrammet. Tilstand 0 og 1 er felles for alle. Diagrammet vises sammen med datastien i seksjon 4, slik at du ser hvilken tilstand som er aktiv i hver syklus.</p>
      <ul>
        {(["R", "lw", "sw", "beq"] as const).map(t => <li key={t}><strong>{t}:</strong> {SYKEL_BEGRUNNELSE[t]}</li>)}
      </ul>

      <h3>3. Kontrollordet i hver tilstand</h3>
      <p>Kontrollordet er utgangen fra tilstanden. Kombinert logikk regner ut neste tilstand og kontrollordet fra den nåværende tilstanden og opcode-en.</p>
      <p><strong>Slik finner du kontrollsignalene i en syklus:</strong></p>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span>Finn instruksjonstypen fra opcode: R, lw, sw eller beq.</li>
        <li><span className="t4160-steg-nr">2</span>Finn tilstanden for syklusen i tabellen i tema 6.4.</li>
        <li><span className="t4160-steg-nr">3</span>Les kontrollordet for tilstanden. Signaler som ikke trengs der er X.</li>
        <li><span className="t4160-steg-nr">4</span>Sjekk at signalene gir riktig del av datastien. Multiplekserne velger kilden, og skrivesignalene bestemmer hvilke registre som oppdateres.</li>
      </ol>
      <p><strong>Sammenhengen med datastien:</strong> datastien er den samme i alle sykler. Det er tilstanden som avgjør hva som skjer i den. Tilstandsregisteret holder tilstanden for den nåværende syklusen, og opcode og tilstand avgjør neste tilstand.</p>
      <p><strong>Oppgitt og beregnet:</strong> i en eksamensoppgave er datastien og signalnavnene oppgitt. Tilstandene og verdien til hvert signal i hver syklus må du finne selv.</p>
      <details className="t4160-utvid lec-fold">
        <summary>Kontrollordet for alle ni tilstandene</summary>
      <div style={{ overflowX: "auto" }}>
        <table className="t4160-tabell">
          <thead>
            <tr><th>Signal</th>{r.map(t => <th key={t}>Tilstand {t}</th>)}</tr>
          </thead>
          <tbody>
            {[...EKSAMENSSIGNAL, ...LAREBOKSIGNAL].map(signal => (
              <tr key={signal}>
                <td><code>{signal}</code></td>
                {r.map(t => <td key={t}><code>{String((TILSTANDER[t].ord as unknown as Record<string, unknown>)[signal])}</code></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="t4160-sim-merk">«X» betyr «don't care»: signalet påvirker ikke resultatet i den syklusen. Signalene uten «Eksamen» står bare i læreboken.</p>
      </details>
      <h4>Pedagogisk modell og eksamensmodell</h4>
      <p>Eksamensoppgavene bruker signalene i sine egne figurer, og løsningsforslagene godtar flere svar der signalet er «don't care». Læreboken har en mer detaljert tilstandsmaskin, med PCSource, RegDst og PCWriteCond i tillegg. Bruk bare de signalene som oppgaven nevner, og de som påvirker resultatet.</p>

      <h3>4. Følg én instruksjon</h3>
      <p>Velg instruksjonstype og gå én syklus om gangen. Figuren, tilstandsdiagrammet og kontrollsignalene oppdateres sammen, og de aktive delene er farget.</p>
      <FlersyklusLab />

      <h3>5. Eksamensoppgavene</h3>
      <EksamenK26Flersykel />
      <EksamenD24Flersykel />
    </div>
  );
}

// ---- Tema 6.6: Ytelse, CPI og kritisk sti ----

export function Tema66() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Ytelsen avhenger av antall instruksjoner, antall klokkesykler per instruksjon og lengden på klokkeperioden. Kritisk sti avgjør hvor kort klokkeperioden kan være.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: CPI og tid per instruksjon</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: latensene i tabellen</span>
      </Mal>

      <h3>1. Tid, CPI og klokke</h3>
      <p><code>Sekunder per program = instruksjoner · CPI · sekunder per klokkesyklus</code>. Et høyere antall sykler per instruksjon kan oppveies av en kortere klokkeperiode, men bare hvis det går i balanse.</p>

      <h3>2. Kritisk sti</h3>
      <p>Den lengste veien gjennom kombinatorisk logikk mellom to registre kalles den kritiske stien. Klokkeperioden må være minst like lang som den kritiske stien, pluss setup-tiden og slack.</p>
      <table className="t4160-tabell">
        <thead><tr><th>Enhet</th><th>Latens (ps)</th></tr></thead>
        <tbody>
          <tr><td>Instruksjonsminne</td><td>{LATENS_PS.instruksjonsminne}</td></tr>
          <tr><td>Registre, les</td><td>{LATENS_PS.registerLes}</td></tr>
          <tr><td>Registre, skriv</td><td>{LATENS_PS.registerSkriv}</td></tr>
          <tr><td>ALU</td><td>{LATENS_PS.alu}</td></tr>
          <tr><td>Datminne</td><td>{LATENS_PS.datminne}</td></tr>
          <tr><td>Add 1</td><td>{LATENS_PS.add1}</td></tr>
          <tr><td>Add 2</td><td>{LATENS_PS.add2}</td></tr>
        </tbody>
      </table>
      <p>Enkeltsyklus: R-type 600 ps, lw 800 ps, sw 700 ps og beq 500 ps. Lengste sti, lw, gir klokkeperioden 800 ps. Med 200 ps slack blir makshastigheten 1 / (800 + 200) ps = 1 GHz.</p>
      <Figur tekst="Den kritiske stien for lw. Latensene legges etter hverandre, og klokkeperioden må være minst like lang.">
        <KritiskStiFigur />
      </Figur>
      <ul>
        <li>Stien er summen av latensene langs veien: 200 + 100 + 200 + 200 + 100 = 800 ps.</li>
        <li>Klokken er felles, så den må vente på den lengste stien, selv om andre instruksjoner er kortere.</li>
        <li>Forsinkelsen i registre og multipleksere er utelatt i eksemplet. Forelesningen sier at «alle andre latenser er så små at vi kan se bort fra dem».</li>
      </ul>
      <p>Eksamen D22 oppgave 7 regner kritisk sti i en 2-bit ALU med forsinkelse per port. Den oppgaven er ikke gjennomgått her.</p>

      <h3>3. Enkeltsyklus mot flersykel</h3>
      <p><strong>Oppgitt:</strong> latensene i tabellen og antall sykler per instruksjonstype. <strong>Beregnet:</strong> klokkeperioden, CPI og tiden per instruksjon.</p>
      <ul>
        <li><strong>Enkeltsyklus:</strong> klokkeperioden er den lengste stien, 800 ps (lw). Alle instruksjoner bruker én periode, så hver tar 800 ps.</li>
        <li><strong>Flersykel:</strong> klokkeperioden er det lengste steget, 200 ps. Med CPI 4,10 for eksempelfordelingen blir tiden 4,10 · 200 ps = 820 ps per instruksjon.</li>
      </ul>
      <p>Med denne fordelingen er flersykelprosessoren altså litt tregere, selv om klokken er fire ganger raskere. Det skyldes at CPI-en er over 4. Tiden blir annerledes med andre fordelinger, og du kan prøve dem under.</p>
      <SimYtelse />
      <p className="t4160-merk">Tallene er forenklet, og setup-tid og overhead for registre og multipleksere er utelatt.</p>
    </div>
  );
}

// ---- Oversikten over forelesningen ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF6() {
  const atten = tilFlyttall(18.5, SINGLE).felt;
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f6`}
      intro={<p>Forelesningen handler om to ting: hvordan flyttall er bygget opp og regnes med, og hvorfor flersykelprosessoren trenger en tilstandsmaskin som kontrollenhet.</p>}
      seksjoner={[
        {
          id: 1,
          label: "3.3",
          title: "Hvorfor flyttall, og hvordan et tall lagres",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Med et fast antall bit kan ikke alle reelle tall lagres. Flyttall har et fortegn, en eksponent og en fraksjon, som gir et stort område.</p>
                  <p>Tallene ligger tettest nær null og blir glisne for store verdier.</p>
                </>
              }
              figur={<FigurTallinje />}
            />
          ),
        },
        {
          id: 2,
          label: "3.3",
          title: "IEEE 754, bias og spesialverdier",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>IEEE 754 er standarden. Single og double har samme oppbygning, men ulik lengde på feltene.</p>
                  <p>Eksponenten er lagret med en bias, og noen eksponenter har egne verdier, for eksempel null og uendelig.</p>
                </>
              }
              figur={<FeltBits x={atten} f={SINGLE} />}
            />
          ),
        },
        {
          id: 3,
          label: "3.3",
          title: "Regning med flyttall",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Addisjon gjør eksponentene like før fraksjonene legges sammen. Multiplikasjon legger sammen eksponentene.</p>
                  <p>Etter regningen normaliseres resultatet, slik at det får én 1 foran komma.</p>
                </>
              }
              figur={
                <>
                  <OvKjede tittel="Addisjon" steg={["Gjør eksponentene like", "Legg sammen fraksjonene", "Normaliser"]} />
                  <OvKjede tittel="Multiplikasjon" steg={["Legg sammen eksponentene", "Multipliser fraksjonene", "Normaliser"]} />
                </>
              }
            />
          ),
        },
        {
          id: 4,
          label: "4.1",
          title: "Flersykelprosessoren",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En flersykelprosessor bruker minnet og ALU-en flere ganger per instruksjon. Registre mellom syklusene holder verdiene.</p>
                  <p>Klokkeperioden blir kortere, fordi hver syklus bare gjør ett steg.</p>
                </>
              }
              figur={<OvKjede tittel="Syklusene for én instruksjon" steg={["Hent instruksjon", "Les registre", "Utfør i ALU", "Minne eller hopp", "Skriv til registeret"]} />}
            />
          ),
        },
        {
          id: 5,
          label: "4.1",
          title: "Kontrollordet og tilstandsmaskinen",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Kontrollenheten er en tilstandsmaskin. Hver tilstand har sitt kontrollord, og neste tilstand avgjøres av instruksjonen.</p>
                  <p>Kontrollordet i en tilstand er det som styrer datastien i den syklusen.</p>
                </>
              }
              figur={<FlersyklusTilstander />}
            />
          ),
        },
        {
          id: 6,
          label: "4.2",
          title: "Ytelse, CPI og kritisk sti",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>CPI er antall sykluser per instruksjon. Den kritiske stien er den lengste kjeden av forsinkelser.</p>
                  <p>Den kritiske stien bestemmer den minste klokkeperioden som prosessoren kan ha.</p>
                </>
              }
              figur={<OvKjede tittel="Kritisk sti for lw" steg={["Instruksjonsminne", "Registre", "ALU", "Dataminne", "Registre igjen"]} />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f6}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 3.1–3.6 og vedlegg A.5 for flyttall, og kapittel 4.5 for flersykelprosessoren.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T3.3</strong> (flyttall, se også forelesning 5): D25 oppgave 3 og K26 oppgave 3.</li>
              <li><strong>T4.1:</strong> K26 oppgave 4 og D24 oppgave 3.</li>
              <li><strong>T4.2</strong> (kritisk sti): D23 oppgave 2, D22 oppgave 2 og 3, og K22 oppgave 2.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoriøving 4</strong> har ingen tilgjengelige oppgaver for T4.1 i læringsutbyttedokumentet.</li>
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
