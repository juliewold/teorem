import { useState, type ReactNode } from "react";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { FigurAmdahl, FigurEnergi, FigurIronLaw, FigurKlokke, FigurOrdIMinnet, FigurTwosComplement } from "./lec2-figurer";
import {
  amdahlNyTid,
  amdahlSpeedup,
  bitsTilHex,
  fraTwosComplement,
  klokkeperiodeSekund,
  kjoretidSekund,
  tallOmfang,
  tilTwosComplement,
  ytelsesforbedring,
} from "./beregninger";

// Forelesning 2 (lysarkene for F2). Tema 1.3 og 1.4 handler om ytelse. Tema 2.1 og 2.2 er introduksjon til instruksjonssettet.
// Hvert tema har samme rekkefølge: hva du skal kunne, enkel forklaring, visuelt, metode, eksamen, prøv selv, oppsummering.
// Egne øvingsoppgaver i «Prøv selv» er merket. De er ikke eksamensoppgaver.

const norsk = (n: number, desimaler = 4) => n.toLocaleString("nb-NO", { maximumFractionDigits: desimaler });

// Tallet som skrives i feltet. Komma og punktum er begge lov som desimaltegn.
function lesTall(tekst: string): number {
  if (tekst.trim() === "") return NaN;
  return Number(tekst.trim().replace(",", "."));
}

function Felt({ tittel, children }: { tittel: string; children: ReactNode }) {
  return <label className="t4160-kalk-felt">{tittel}{children}</label>;
}

// ---------- Interaktive beregninger ----------

// The Iron Law: skriv inn antall instruksjoner, CPI og klokkefrekvens. Kjøretiden følger av formelen.
function YtelseKalkulator() {
  const [instruksjoner, setInstruksjoner] = useState("2000000000");
  const [cpi, setCpi] = useState("1,5");
  const [ghz, setGhz] = useState("2");
  const i = lesTall(instruksjoner);
  const c = lesTall(cpi);
  const f = lesTall(ghz);
  const gyldig = [i, c, f].every(v => Number.isFinite(v) && v > 0);

  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Antall instruksjoner">
          <input type="text" inputMode="decimal" value={instruksjoner} onChange={e => setInstruksjoner(e.target.value)} />
        </Felt>
        <Felt tittel="CPI">
          <input type="text" inputMode="decimal" value={cpi} onChange={e => setCpi(e.target.value)} />
        </Felt>
        <Felt tittel="Klokkefrekvens (GHz)">
          <input type="text" inputMode="decimal" value={ghz} onChange={e => setGhz(e.target.value)} />
        </Felt>
      </div>
      {gyldig ? (
        <ul>
          <li>Klokkeperiode: 1 / {norsk(f)} GHz = <strong>{norsk(klokkeperiodeSekund(f) * 1e12, 2)} ps</strong></li>
          <li>Klokkesykler: {norsk(i, 0)} · {norsk(c)} = {norsk(i * c, 0)}</li>
          <li>Kjøretid: {norsk(i * c, 0)} / ({norsk(f)} · 10<sup>9</sup> Hz) = <strong>{norsk(kjoretidSekund(i, c, f), 4)} s</strong></li>
        </ul>
      ) : (
        <p>Skriv inn tall som er større enn null i alle feltene.</p>
      )}
    </div>
  );
}

// Amdahls lov: skriv inn andelen som forbedres, forbedringsfaktoren og den opprinnelige kjøretiden.
function AmdahlKalkulator() {
  const [andel, setAndel] = useState("40");
  const [faktor, setFaktor] = useState("4");
  const [tid, setTid] = useState("100");
  const a = lesTall(andel) / 100;
  const s = lesTall(faktor);
  const t = lesTall(tid);
  const gyldig = Number.isFinite(a) && a >= 0 && a <= 1 && Number.isFinite(s) && s > 0 && Number.isFinite(t) && t > 0;

  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Andel av kjøretiden som forbedres (%)">
          <input type="text" inputMode="decimal" value={andel} onChange={e => setAndel(e.target.value)} />
        </Felt>
        <Felt tittel="Forbedringsfaktor (s)">
          <input type="text" inputMode="decimal" value={faktor} onChange={e => setFaktor(e.target.value)} />
        </Felt>
        <Felt tittel="Opprinnelig kjøretid (s)">
          <input type="text" inputMode="decimal" value={tid} onChange={e => setTid(e.target.value)} />
        </Felt>
      </div>
      {gyldig ? (
        <ul>
          <li>Ny kjøretid: {norsk(t)} · (1 − {norsk(a)}) + {norsk(t)} · {norsk(a)} / {norsk(s)} = <strong>{norsk(amdahlNyTid(t, a, s), 2)} s</strong></li>
          <li>Speedup: {norsk(t)} / {norsk(amdahlNyTid(t, a, s), 2)} = <strong>{norsk(amdahlSpeedup(a, s), 3)}</strong></li>
          <li>Ytelsesforbedring: <strong>{norsk(ytelsesforbedring(t, amdahlNyTid(t, a, s), true) * 100, 1)} %</strong></li>
        </ul>
      ) : (
        <p>Andelen må være mellom 0 og 100 %. Forbedringsfaktoren og kjøretiden må være større enn null.</p>
      )}
    </div>
  );
}

// To's komplement: et desimaltall blir til bitmønster, og et bitmønster blir til et desimaltall.
function TallKalkulator() {
  const [desimal, setDesimal] = useState("-5");
  const [bits, setBits] = useState(8);
  const [mønster, setMønster] = useState("11111011");
  const v = lesTall(desimal);
  const mønsterGyldig = /^[01]{1,32}$/.test(mønster);
  const mønsterVerdi = mønsterGyldig ? fraTwosComplement(mønster) : NaN;
  const omfang = tallOmfang(bits);
  const bitmonster = Number.isInteger(v) ? tilTwosComplement(v, bits) : null;

  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Desimaltall med fortegn">
          <input type="text" inputMode="decimal" value={desimal} onChange={e => setDesimal(e.target.value)} />
        </Felt>
        <Felt tittel="Antall bit">
          <select value={bits} onChange={e => setBits(Number(e.target.value))}>
            {[8, 12, 16, 32].map(n => <option key={n} value={n}>{n} bit</option>)}
          </select>
        </Felt>
      </div>
      {bitmonster ? (
        <ul>
          <li>Binært ({bits} bit): <strong>{bitmonster.replace(/(.{4})(?=.)/g, "$1 ")}</strong></li>
          <li>Heksadesimalt: <strong>0x{bitsTilHex(bitmonster)}</strong></li>
        </ul>
      ) : (
        <p>{norsk(omfang.min, 0)} til {norsk(omfang.maks, 0)} får plass i {bits} bit. Velg flere bit, eller bruk et mindre tall.</p>
      )}

      <div className="t4160-konverter-felt" style={{ marginTop: 12 }}>
        <Felt tittel="Bitmønster (kun 0 og 1)">
          <input type="text" inputMode="numeric" value={mønster} onChange={e => setMønster(e.target.value.replace(/\s/g, ""))} />
        </Felt>
      </div>
      {mønsterGyldig ? (
        <ul>
          <li>Med fortegn (to's komplement): <strong>{norsk(mønsterVerdi, 0)}</strong></li>
          <li>Uten fortegn: {norsk(parseInt(mønster, 2), 0)}</li>
        </ul>
      ) : (
        <p>Skriv bare 0 og 1, for eksempel 11111011.</p>
      )}
    </div>
  );
}

// ---------- Tema 1.3: Ytelse ----------

export function Tema13() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>De viktigste ytelsesmetrikkene i datamaskinarkitektur</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Kjøretid og gjennomstrømning er grunnlaget for alle ytelsesspørsmål.</td>
            </tr>
            <tr>
              <td>Forskjellen på kjøretid og gjennomstrømning, og når du bruker hvilken</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Du må vite at lavere kjøretid er bedre, og at høyere gjennomstrømning er bedre.</td>
            </tr>
            <tr>
              <td>«The Iron Law» og bruk av den til å forutsi endringer i kjøretid</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Formelen må du kunne skrive selv. K26 oppgave 5.5 krever at du regner ut en ytelsesforbedring.</td>
            </tr>
            <tr>
              <td>Hvordan spenning og klokkefrekvens påvirker effektforbruk</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må vite at høyere ytelse som regel gir høyere effektforbruk.</td>
            </tr>
            <tr>
              <td>Testprogramsamlinger og hvorfor de brukes</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må vite hvorfor ytelse måles på ekte programmer, og ikke på enkeltinstruksjoner.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Kjøretid og gjennomstrømning</h4>
        <p><strong>Kjøretid</strong> er tiden fra et program starter til det er ferdig. Lavere tall er bedre. <strong>Gjennomstrømning</strong> er hvor mye arbeid som blir gjort per tidsenhet. Høyere tall er bedre.</p>
        <p>Ytelse er det motsatte av kjøretid: <strong>ytelse = 1 / kjøretid</strong>. Hvis en maskin bruker halvparten av tiden, har den dobbelt så høy ytelse.</p>

        <h4>Klokken</h4>
        <p>Datamaskiner er synkrone. Det betyr at tilstanden endres i takt med en klokke. Hver klokkesyklus har en <strong>klokkeperiode</strong>, og <strong>klokkefrekvens = 1 / klokkeperiode</strong>.</p>

        <h4>The Iron Law</h4>
        <p>Ytelse måles best som kjøretid. Kjøretiden kan regnes ut fra tre faktorer:</p>
        <ol>
          <li><strong>Instruksjoner per program</strong>: hvor mange instruksjoner programmet kjører.</li>
          <li><strong>Klokkesykler per instruksjon (CPI)</strong>: hvor mange sykler hver instruksjon tar i snitt. <strong>IPC = 1 / CPI</strong> er det motsatte. Lavere CPI er bedre, høyere IPC er bedre.</li>
          <li><strong>Sekunder per klokkesyklus</strong>: klokkeperioden.</li>
        </ol>
        <p>Multipliserer du de tre, får du kjøretiden: <strong>tid = instruksjoner × CPI × klokkeperiode</strong>. Enhetene forkorter seg til sekunder.</p>

        <h4>Energi og effekt</h4>
        <p><strong>Effekt</strong> er energi per sekund, målt i watt (W). <strong>Energi</strong> er effekt ganger tid, målt i joule (J), der 1 J = 1 W · s. Høyere ytelse gir som regel høyere effekt, men ikke i samme forhold.</p>

        <h4>Testprogramsamlinger</h4>
        <p>Den grunnleggende ytelsesmålingen er kjøretiden til ekte programmer. En <strong>testprogramsamling</strong> er en samling slike programmer, for eksempel SPEC CPU, som skal være representativ for en typisk arbeidslast.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 1: The Iron Law. Tre faktorer ganges sammen, og resultatet er kjøretiden i sekunder.">
          <FigurIronLaw />
        </Figur>
        <Figur tekst="Figur 2: Klokkeperioden er tiden mellom to like punkter på klokkesignalet. Frekvensen er 1 delt på perioden.">
          <FigurKlokke />
        </Figur>
        <Figur tekst="Figur 3: Begge maskinene bruker samme energi. Maskin A har lavere effekt over lengre tid, og maskin B har høyere effekt over kortere tid.">
          <FigurEnergi />
        </Figur>
        <p>Prøv The Iron Law med egne tall. Endre klokkefrekvensen og se hvordan kjøretiden endrer seg:</p>
        <YtelseKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode A: kjøretid med The Iron Law" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Kjøretid i sekunder, eller CPI, eller klokkefrekvens.</li>
            <li><strong>Hva er oppgitt?</strong> Skriv opp antall instruksjoner, CPI og klokkefrekvens. Frekvensen er ofte i GHz.</li>
            <li><strong>Formel:</strong> tid = instruksjoner × CPI / frekvens. Du deler på frekvensen fordi klokkeperioden er 1 / frekvens.</li>
            <li><strong>Enheter:</strong> 1 GHz = 10<sup>9</sup> Hz. Regn i hertz, slik at svaret blir i sekunder.</li>
            <li><strong>Svar med enhet:</strong> for eksempel «1,5 s».</li>
          </ol>
        </Boks>
        <Boks tittel="Regnemetode B: ytelsesforbedring i prosent" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Hvor mye bedre den nye løsningen er, i prosent.</li>
            <li><strong>Hva er oppgitt?</strong> Verdien før (u) og verdien etter (n).</li>
            <li><strong>Formel når lavere tall er bedre</strong> (kjøretid, sykler): forbedring = u / n − 1.</li>
            <li><strong>Formel når høyere tall er bedre</strong> (gjennomstrømning): forbedring = n / u − 1.</li>
            <li><strong>Svar i prosent.</strong> En verdi som går fra 35 til 31 sykler gir 35 / 31 − 1 = 0,129, altså 12,9 %.</li>
          </ol>
          <p><strong>Vanlig feil:</strong> En reduksjon i kjøretid er ikke det samme som en prosentvis forbedring. Å gå fra 35 til 31 er 4/35 ≈ 11,4 % mindre tid, men ytelsen blir 12,9 % høyere.</p>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <Boks tittel="Så testes ytelse på eksamen" variant="eksamen">
          <ul>
            <li><strong>K26, oppgave 5.5:</strong> ytelsesforbedring i prosent. Sensorveiledningen regner 35 / 31 − 1 = 12,9 %, og påpeker at lavere kjøretid og ytelsesforbedring ikke er det samme.</li>
            <li><strong>D24, oppgave 5.4:</strong> speedup når en del av kjøretiden venter på minnet. Dette er Amdahls lov, og det er gjennomgått i tema 1.4.</li>
            <li><strong>K26, oppgave 5.3, og K25, oppgave 3.1:</strong> hvor mange klokkesykler programmet tar. Det krever en pipeline, som kommer i en senere forelesning.</li>
          </ul>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Dette er egne øvingsoppgaver, ikke eksamensoppgaver.</p>
        <Svar sporsmal="Et program har 2 · 10⁹ instruksjoner, CPI 1,5 og kjører på 2 GHz. Hva er kjøretiden?">
          <p>tid = 2 · 10⁹ · 1,5 / (2 · 10⁹) = <strong>1,5 s</strong>.</p>
        </Svar>
        <Svar sporsmal="Maskin A har 1 GHz, CPI 2 og 10⁹ instruksjoner. Maskin B har 2 GHz og 20 % lavere CPI. Hvor mye raskere er B?">
          <p>Kjøretid A: 10⁹ · 2 / (1 · 10⁹) = 2 s. Kjøretid B: 10⁹ · 1,6 / (2 · 10⁹) = 0,8 s.</p>
          <p>Forbedring = 2 / 0,8 − 1 = <strong>1,5, altså 150 %</strong>.</p>
        </Svar>
        <Svar sporsmal="En prosessor har 2,8 GHz. Hvor lang er klokkeperioden i picosekunder? Rund ned.">
          <p>1 / 2,8 · 10⁹ = 3,57 · 10⁻¹⁰ s = 357,1 ps. Rundet ned: <strong>357 ps</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.3" variant="tips">
          <ul>
            <li>Kjøretid er den viktigste ytelsesmåten. Lavere kjøretid er bedre.</li>
            <li>The Iron Law: tid = instruksjoner × CPI × klokkeperiode.</li>
            <li>Forbedring i prosent: u / n − 1 når lavere tall er bedre. En reduksjon i tid er ikke det samme som en prosentvis forbedring.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 1.4: Parallelle datamaskiner ----------

export function Tema14() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>Hvorfor nesten alle datamaskiner i dag har flere prosessorkjerner</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du trenger forklaringen for å forstå hvorfor Amdahls lov er viktig.</td>
            </tr>
            <tr>
              <td>Amdahls lov for å analysere ytelsesforbedring</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>D24, oppgave 5.4 bruker samme resonnement. Formelen må du kunne skrive selv.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Hvorfor flere kjerner?</h4>
        <p>Klokkefrekvensen kan ikke økes i det uendelige, så prosessorer får flere kjerner i stedet. Det gir ytelse når programmet kan deles opp i deler som kan kjøre samtidig.</p>

        <h4>Amdahls lov</h4>
        <p>Gevinsten av en optimalisering er begrenset av den delen du ikke optimaliserer. Derfor må du måle først, og så optimalisere det som tar mest tid.</p>
        <p>Formelen er: <strong>ny tid = tid som ikke forbedres + tid som forbedres / forbedringsfaktor</strong>. Speedup er gammel tid delt på ny tid.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 4: Quizen om Amdahls lov fra lysarkene. Multiplikasjon tar 20 s og halveres, og totaltiden går fra 100 s til 90 s.">
          <FigurAmdahl />
        </Figur>
        <p>Prøv Amdahls lov med egne tall. Andelen er den delen av kjøretiden som forbedres:</p>
        <AmdahlKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode: speedup med Amdahls lov" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Speedup, ny kjøretid eller forbedring i prosent.</li>
            <li><strong>Hva er oppgitt?</strong> Andelen av kjøretiden som forbedres (f), og hvor mye raskere den delen blir (s).</li>
            <li><strong>Formel:</strong> speedup = 1 / ((1 − f) + f / s).</li>
            <li><strong>Ny kjøretid</strong> i prosent av den gamle er (1 − f) + f / s. Ta den opprinnelige kjøretiden og gang med dette tallet, hvis oppgaven spør om sekunder.</li>
            <li><strong>Svar med enhet.</strong> Speedup er et forhold, og skrives uten enhet (for eksempel 1,17).</li>
          </ol>
          <p>Oppgitt som tid: hvis den berørte delen blir 0,52 ganger så lang, er forbedringsfaktoren s = 1 / 0,52 = 1,92.</p>
        </Boks>
        <Boks tittel="Viktig: det som ikke er forbedret, begrenser speedupen" variant="tips">
          <p>Når f = 0,9 og s er svært stor, går speedupen mot 1 / (1 − f) = 10. Den delen som ikke forbedres, setter taket. Derfor må du måle først.</p>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <Boks tittel="D24, oppgave 5.4: speedup med minnevente" variant="eksamen">
          <p>30 % av kjøretiden går til å vente på minnet. Denne delen blir 0,52 ganger så lang, og det gir speedupen i sensorveiledningen.</p>
          <ol>
            <li>De 70 % som ikke er minnevente, er uendret.</li>
            <li>De 30 % som er minnevente, blir 0,52 ganger så lange.</li>
            <li>Speedup = 1 / (0,7 + 0,3 · 0,52) = <strong>1,17</strong>.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Egne øvingsoppgaver, ikke eksamensoppgaver.</p>
        <Svar sporsmal="40 % av programmet forbedres med en faktor 4. Hva er speedupen?">
          <p>1 / (0,6 + 0,4 / 4) = 1 / 0,7 = <strong>1,43</strong>.</p>
        </Svar>
        <Svar sporsmal="10 % av programmet må kjøres sekvensielt. Hva er den største speedupen du kan få, selv med uendelig mange kjerner?">
          <p>1 / 0,10 = <strong>10</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.4" variant="tips">
          <ul>
            <li>Prosessorer har flere kjerner fordi klokkefrekvensen ikke kan økes i det uendelige.</li>
            <li>Amdahls lov: ny tid = (1 − f) · tid + f · tid / s. Speedup er gammel tid delt på ny tid.</li>
            <li>Den delen som ikke forbedres, begrenser hvor mye du kan vinne.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 2.1: Instruksjonssett og RISC-V ----------

export function Tema21() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>De designprinsippene for instruksjonssett som lysarkene viser, og deres motivasjon</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Lysarkene i denne forelesningen viser prinsipp 1 (regelmessighet) og prinsipp 2 (mindre er raskere).</td>
            </tr>
            <tr>
              <td>Oversette et enkelt høynivåuttrykk til assembly</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Du må kunne skrive et uttrykk som add og sub med registre. Det er grunnlaget for oppgaver om maskinkode.</td>
            </tr>
            <tr>
              <td>Adressen i en load- og store-instruksjon</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>D24, oppgave 1.3 spør om adressen i lw. Adressen er verdien i basisregisteret pluss offset.</td>
            </tr>
          </tbody>
        </table>
        <p className="t4160-merk">Resten av tema 2.1 (instruksjonsformater, maskinkode, lagring av instruksjoner og kontrollflyt) er i forelesning 3.</p>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Instruksjonssettet</h4>
        <p>Instruksjonssettet (ISA) er grensesnittet mellom programvare og maskinvare. Det er datamaskinens språk. Det finnes mange ISA-er, som x86 og Arm. Vi bruker <strong>RISC-V</strong>, som er en åpen standard.</p>

        <h4>Designprinsipp 1: regelmessighet forenkler</h4>
        <p>Aritmetiske RISC-V-instruksjoner har alltid én operasjon og tre operander: <code>add a, b, c</code> betyr a = b + c. Regelmessige instruksjoner er enklere å bygge og å forstå.</p>

        <h4>Designprinsipp 2: mindre er raskere</h4>
        <p>Registrene har fast størrelse, og det er få av dem: x0 til x31, hver på 32 bit. Store konstanter kan ikke alltid stå i instruksjonen, og derfor finnes <code>addi</code>, der en av operandene er en liten konstant (en <strong>immediate</strong>).</p>

        <h4>Registre og minne</h4>
        <p>Operandene ligger i registre. Minnet er byte-adresserbart, og et 32-bit ord er fire byte. Neste ord ligger fire adresser lenger fram.</p>
        <p><code>lw x9, 8(x22)</code> henter et ord fra minnet til x9, og adressen er verdien i x22 pluss 8. <code>sw x9, 8(x22)</code> gjør det motsatte.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 5: Et 32-bit ord i minnet består av fire byte. Adressen til neste ord er fire høyere.">
          <FigurOrdIMinnet />
        </Figur>
        <Boks tittel="Referansearket: bruk det til navn og register" variant="tips">
          <ul>
            <li>Registrene x0 til x31, der x0 alltid er null.</li>
            <li>Instruksjonsnavnene, for eksempel add, addi, sub, lw og sw.</li>
          </ul>
          <p>Referansearket er et oppslag for navn og register. Det er ikke kilden til formler, og du må ikke regne med at det inneholder noe som ikke står her.</p>
        </Boks>
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode: oversett f = (g + h) − (i + j) til assembly" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Assemblykode som gir f.</li>
            <li><strong>Hva er oppgitt?</strong> Variablene g, h, i, j og f. Velg registre for dem.</li>
            <li><strong>Del uttrykket opp i delregninger.</strong> Hver operasjon blir én instruksjon, med tre operander.</li>
            <li><strong>Skriv instruksjonene:</strong> <code>add x5, x11, x12</code> gir x5 = g + h. <code>add x6, x13, x14</code> gir x6 = i + j. <code>sub x10, x5, x6</code> gir f.</li>
          </ol>
          <p>Registervalget er vårt. Lysarkene bruker Ripes-demoen med samme uttrykk.</p>
        </Boks>
        <Boks tittel="Regnemetode: adressen i lw og sw" variant="tips">
          <ol>
            <li>Finn basisregisteret, og verdien i det.</li>
            <li>Legg til offset (tallet foran parentesen).</li>
            <li>Det er adressen. For <code>lw x9, 8(x14)</code> med x14 = 0x10000000 er adressen 0x10000008.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <Boks tittel="D24, oppgave 1.3: adressen i lw" variant="eksamen">
          <p>Adressen i en lw-instruksjon er basisregisteret pluss offset. Med basisregister x6 og offset 8 er adressen x6 + 8.</p>
          <p>Oppgaver om maskinkode og instruksjonsformater kommer i forelesning 3.</p>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Egne øvingsoppgaver, ikke eksamensoppgaver.</p>
        <Svar sporsmal="Hva gjør add x11, x13, x14?">
          <p>Legger verdiene i x13 og x14 sammen, og lagrer summen i x11.</p>
        </Svar>
        <Svar sporsmal="x14 inneholder 0x10000000. Hvilken adresse leser lw x9, 8(x14)?">
          <p>0x10000000 + 8 = <strong>0x10000008</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvorfor har RISC-V bare 32 registre, og ikke for eksempel 1000?">
          <p>Designprinsipp 2: få registre med fast størrelse er raske å lese, og det er det som gjør prosessoren rask.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 2.1" variant="tips">
          <ul>
            <li>Et uttrykk blir til instruksjoner med én operasjon og tre operander.</li>
            <li>Registre er raske, men det er få av dem. Minnet er større, og et ord er fire byte.</li>
            <li>Adressen i lw og sw er basisregisteret pluss offset.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 2.2: Heltall og logiske operasjoner ----------

export function Tema22() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>Heltall som binære og heksadesimale tall, og omregning til desimal</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Brukes i maskinkodeoppgaver der immediates er gitt i heks (K26 oppgave 1.2, D25 oppgave 1.1, D24 oppgave 1.2, K25 oppgave 1).</td>
            </tr>
            <tr>
              <td>Negative heltall i to's komplement</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Negative immediates gjør at du må kunne to's komplement (D24 oppgave 1.2, D25 oppgave 1.1).</td>
            </tr>
            <tr>
              <td>Fortegnsutvidelse</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Du må kunne utvide et tall til flere bit uten å endre verdien.</td>
            </tr>
            <tr>
              <td>Overflyt, og når det oppstår</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må forstå at et resultat kan bli for stort for antall bit.</td>
            </tr>
            <tr>
              <td>Logiske operasjoner: bitvis AND og OR, og logisk og aritmetisk bitskifting</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må kunne bruke AND, OR og skift på binære tall. Lysarkene dekker dette.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Binært og heksadesimalt</h4>
        <p>Datamaskinen bruker binære tall, med sifrene 0 og 1. Heksadesimalt er mer kompakt: hvert heksasiffer tilsvarer fire bit. Eksempel: 0x7FB = 0111 1111 1011.</p>

        <h4>To's komplement</h4>
        <p>Med n bit kan du representere tallene fra −2<sup>n−1</sup> til 2<sup>n−1</sup> − 1. For 8 bit er det −128 til 127. For 32 bit er det −2 147 483 648 til 2 147 483 647.</p>
        <p>Den mest signifikante biten er <strong>fortegnsbiten</strong>. Den er 1 hvis tallet er negativt. Verdien blir: −2<sup>n−1</sup> pluss summen av de andre bitene med vanlig vekt.</p>

        <h4>Fortegnsutvidelse</h4>
        <p>Når du utvider et tall med fortegn til flere bit, kopierer du fortegnsbiten til venstre. Verdien endrer seg ikke: −5 er 1111 1011 i 8 bit og 1111 1111 1011 i 12 bit.</p>

        <h4>Overflyt</h4>
        <p>Et resultat kan bli for stort for antall bit. Med 4 bit er 0xF + 1 = 0x10, men det får ikke plass i 4 bit, så resultatet blir 0. Overflyt skjer når resultatet ikke får plass.</p>

        <h4>Logiske operasjoner</h4>
        <p>AND kan brukes til å maskere ut bit. Et venstreskift med én plass er det samme som å gange med 2. Logisk høyreskift setter nye bit til 0. Aritmetisk høyreskift kopierer fortegnsbiten, slik at negative tall forblir negative.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 6: Åtte bit med to's komplement. 00000101 er 5, og 11111011 er −5.">
          <FigurTwosComplement />
        </Figur>
        <p>Skriv inn et tall og se bitmønsteret. Du kan også skrive et bitmønster og se hva det betyr:</p>
        <TallKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode A: fra desimal til to's komplement" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Bitmønsteret for et negativt tall med n bit.</li>
            <li>Skriv |verdien| som n-bit binært tall. For −5 i 8 bit: 0000 0101.</li>
            <li>Inverter alle bit: 1111 1010.</li>
            <li>Legg til 1: 1111 1011.</li>
            <li><strong>Svar med antall bit:</strong> 1111 1011. I heksadesimal er det 0xFB.</li>
          </ol>
        </Boks>
        <Boks tittel="Regnemetode B: fra bitmønster til desimal" variant="tips">
          <ol>
            <li>Se på fortegnsbiten. Er den 0, er tallet positivt, og du regner vanlig binært.</li>
            <li>Er den 1, regner du ut verdien uten fortegn og trekker fra 2<sup>n</sup>. For 1111 1011: 251 − 256 = −5.</li>
          </ol>
        </Boks>
        <Boks tittel="Regnemetode C: fra hex til binært" variant="tips">
          <ol>
            <li>Skriv hvert heksasiffer som fire bit.</li>
            <li>Slå sammen gruppene i riktig rekkefølge. 0xFF6 = 1111 1111 0110.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <Boks tittel="Slik brukes tallene i maskinkodeoppgavene" variant="eksamen">
          <ul>
            <li>Immediates i maskinkodeoppgaver er gitt i heksadesimal eller binær, og du må gjøre dem om til desimal med fortegn.</li>
            <li>Negative immediates skrives i to's komplement med det antall bit som instruksjonen bruker.</li>
          </ul>
          <p>Hvordan selve instruksjonen kodes, hører til forelesning 3. Konverteringene i dette temaet er det du trenger for å løse delene.</p>
          <p>Opcode- og funct-verdier fant vi ikke på referansearket. I K25 og K26 står tabellen i selve oppgaven.</p>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Egne øvingsoppgaver, ikke eksamensoppgaver.</p>
        <Svar sporsmal="Hva er 0x2A i binær og i desimal?">
          <p>0010 1010, altså <strong>42</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er −3 med 8 bit, i binær og i heksadesimal?">
          <p>0000 0011 → 1111 1100 → 1111 1101. Det er <strong>1111 1101 = 0xFD</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 100 + 50 med 8 bit to's komplement?">
          <p>0110 0100 + 0011 0010 = 1001 0110. Det er 150 uten fortegn, men −106 med fortegn, og 150 er utenfor området −128 til 127. Det er <strong>overflyt</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 2.2" variant="tips">
          <ul>
            <li>Hex: fire bit per siffer. Desimal med fortegn: to's komplement.</li>
            <li>Negativt tall: skriv |verdien|, inverter, og legg til 1.</li>
            <li>Fortegnsutvidelse kopierer fortegnsbiten, og verdien er den samme.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Oversikten for forelesningen: hva du skal kunne, kunnskapstyper, eksamen og hva som er utsatt til forelesning 3.
export function OversiktF2() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen handler om hvordan ytelse måles, og om de første instruksjonene i RISC-V.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 1.3:</strong> kjøretid, gjennomstrømning, The Iron Law, og forbedring i prosent.</li>
        <li><strong>Tema 1.4:</strong> hvorfor prosessorer har flere kjerner, og Amdahls lov.</li>
        <li><strong>Tema 2.1:</strong> instruksjonssettet, designprinsippene 1 og 2, registre, og adressen i lw og sw.</li>
        <li><strong>Tema 2.2:</strong> binære og heksadesimale tall, to's komplement, fortegnsutvidelse, overflyt og logiske operasjoner.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Type</th><th>Hva betyr det?</th></tr></thead>
        <tbody>
          <tr><td><KunnskapsTag type="maa" /></td><td>Du må skrive det ut av hodet på eksamen.</td></tr>
          <tr><td><KunnskapsTag type="slaa" /></td><td>Det står på referansearket eller i oppgaven. Du må vite hvor.</td></tr>
          <tr><td><KunnskapsTag type="grunn" /></td><td>Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</td></tr>
        </tbody>
      </table>

      <Boks tittel="Eksamen i denne forelesningen" variant="eksamen">
        <ul>
          <li><strong>K26, oppgave 5.5</strong> og <strong>D24, oppgave 5.4</strong>: ytelsesforbedring i prosent og speedup. Tema 1.3 og 1.4.</li>
          <li><strong>D24, oppgave 1.3</strong>: adressen i lw. Tema 2.1.</li>
          <li><strong>K26 oppgave 1.2, D25 oppgave 1.1, D24 oppgave 1.2 og K25 oppgave 1</strong>: heksadesimale og negative immediates i maskinkode. Tema 2.2.</li>
        </ul>
        <p>Maskinkode og instruksjonsformater hører til forelesning 3. De krever at du kan konverteringene fra tema 2.2.</p>
      </Boks>

      <Boks tittel="Referansearket" variant="tips">
        <p>Bruk referansearket til registrene og instruksjonsnavnene. Opcode- og funct-verdier fant vi ikke på referansearket, og i K25 og K26 står tabellen i selve oppgaven.</p>
      </Boks>
    </div>
  );
}
