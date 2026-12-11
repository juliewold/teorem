import { useState, type ReactNode } from "react";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { EksamenBoks, EksamenSteg } from "../shared/eksamen";
import { ReferansekortKnapp } from "../shared/referansekort";
import { brikkeStil, ROLLE_FOR } from "../shared/farger";
import {
  FigurAmdahl,
  FigurAmdahlTak,
  FigurAmdahlTidslinje,
  FigurEnergi,
  FigurFortegnsutvidelse,
  FigurHexBit,
  FigurInstruksjonsfelt,
  FigurIronLaw,
  FigurIronLawSteg,
  FigurKjerner,
  FigurKjoretidOgGjennomstromning,
  FigurKlokke,
  FigurLwAdresse,
  FigurOrdIMinnet,
  FigurOverflyt,
  FigurPlassverdi,
  FigurRefKortRFormat,
  FigurRegistre,
  FigurSammeEndring,
  FigurSkift,
  FigurTwosComplement,
  FigurTwosComplementSteg,
  FigurUttrykkTre,
} from "./lec2-figurer";
import {
  amdahlNyTid,
  amdahlSpeedup,
  bitsTilHex,
  fraTwosComplement,
  klokkeperiodeSekund,
  kjoretidSekund,
  tallOmfang,
  tilTwosComplement,
} from "./beregninger";

// Forelesning 2. Tema 1.3 og 1.4 handler om ytelse. Tema 2.1 og 2.2 er introduksjon til instruksjonssettet.
// Hvert tema har samme rekkefølge: mål, forklaring med figurer, metode, eksamensoppgaver, prøv selv og oppsummering.

const norsk = (n: number, desimaler = 4) => n.toLocaleString("nb-NO", { maximumFractionDigits: desimaler });

// Tallet som skrives i feltet. Komma og punktum er begge lov som desimaltegn.
function lesTall(tekst: string): number {
  if (tekst.trim() === "") return NaN;
  return Number(tekst.trim().replace(",", "."));
}

function Felt({ tittel, children }: { tittel: string; children: ReactNode }) {
  return <label>{tittel}{children}</label>;
}

// Heksadesimal, binær og desimal for alle 16 sifrene. Brukes til å lære at ett heksasiffer er fire bit.
function HexTabell() {
  const siffer = Array.from({ length: 16 }, (_, i) => i);
  return (
    <table className="t4160-tabell">
      <thead><tr><th>Hex</th><th>Binært (4 bit)</th><th>Desimalt</th></tr></thead>
      <tbody>
        {siffer.map(n => (
          <tr key={n}>
            <td><code>{n.toString(16).toUpperCase()}</code></td>
            <td><code>{n.toString(2).padStart(4, "0")}</code></td>
            <td>{n}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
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
        <Felt tittel="Antall instruksjoner (I)">
          <input type="text" inputMode="decimal" value={instruksjoner} onChange={e => setInstruksjoner(e.target.value)} />
        </Felt>
        <Felt tittel="CPI">
          <input type="text" inputMode="decimal" value={cpi} onChange={e => setCpi(e.target.value)} />
        </Felt>
        <Felt tittel="Klokkefrekvens f (GHz)">
          <input type="text" inputMode="decimal" value={ghz} onChange={e => setGhz(e.target.value)} />
        </Felt>
      </div>
      {gyldig ? (
        <ul>
          <li>Klokkeperiode: 1 / {norsk(f)} GHz = <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.tilstand)}>{norsk(klokkeperiodeSekund(f) * 1e12, 2)} ps</span></li>
          <li>Klokkesykler: I · CPI = {norsk(i, 0)} · {norsk(c)} = <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.valg)}>{norsk(i * c, 0)}</span></li>
          <li>Kjøretid: sykler / f = {norsk(i * c, 0)} / ({norsk(f)} · 10<sup>9</sup> Hz) = <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.verdi)}>{norsk(kjoretidSekund(i, c, f), 4)} s</span></li>
        </ul>
      ) : (
        <p>Skriv inn tall som er større enn null i alle feltene.</p>
      )}
    </div>
  );
}

// Amdahls lov: f er andelen av kjøretiden som forbedres, s er forbedringsfaktoren, og T er den opprinnelige kjøretiden.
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
        <Felt tittel="Andel som forbedres, f (%)">
          <input type="text" inputMode="decimal" value={andel} onChange={e => setAndel(e.target.value)} />
        </Felt>
        <Felt tittel="Forbedringsfaktor, s">
          <input type="text" inputMode="decimal" value={faktor} onChange={e => setFaktor(e.target.value)} />
        </Felt>
        <Felt tittel="Opprinnelig kjøretid, T (s)">
          <input type="text" inputMode="decimal" value={tid} onChange={e => setTid(e.target.value)} />
        </Felt>
      </div>
      {gyldig ? (
        <ul>
          <li>Ny kjøretid: T · (1 − f) + T · f / s = {norsk(t)} · (1 − {norsk(a)}) + {norsk(t)} · {norsk(a)} / {norsk(s)} = <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.verdi)}>{norsk(amdahlNyTid(t, a, s), 2)} s</span></li>
          <li>Speedup: T / ny tid = {norsk(t)} / {norsk(amdahlNyTid(t, a, s), 2)} = <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.verdi)}>{norsk(amdahlSpeedup(a, s), 3)}</span></li>
          <li>Prosentvis ytelsesforbedring: speedup − 1 = <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.valg)}>{norsk((amdahlSpeedup(a, s) - 1) * 100, 1)} %</span></li>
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
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="maa" /> Kjøretid og gjennomstrømning, og når du bruker hvilken.</li>
          <li><KunnskapsTag type="maa" /> The Iron Law, T = I · CPI · P. Du må kunne bruke den til å regne ut endringer.</li>
          <li><KunnskapsTag type="maa" /> Prosentvis ytelsesforbedring, og forskjellen fra redusert kjøretid. K26 oppgave 5.5 spør etter dette.</li>
          <li><KunnskapsTag type="grunn" /> Hvordan spenning og klokkefrekvens påvirker effekt.</li>
          <li><KunnskapsTag type="grunn" /> Hva en testprogramsamling er, og hvorfor den brukes.</li>
        </ul>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 1.6–1.9.</p>
      </section>

      <section>
        <h3>Kjøretid og gjennomstrømning</h3>
        <p><strong>Kjøretid</strong> er tiden fra programmet starter til det er ferdig. Lavere er bedre. <strong>Gjennomstrømning</strong> er hvor mye arbeid som blir gjort per tidsenhet. Høyere er bedre.</p>
        <p>Velg metrikk etter oppgaven. Kjøretid er riktig mål når ett program skal bli ferdig så raskt som mulig. Gjennomstrømning er riktig mål når mange uavhengige oppgaver skal gjøres, for eksempel på en server. Ytelse er den inverse av kjøretid, så høyere ytelse betyr kortere kjøretid.</p>
        <Figur tekst="Én kjerne gir kortest kjøretid per program. Fire kjerner gir flest ferdige programmer per sekund. Tallene er egne eksempler.">
          <FigurKjoretidOgGjennomstromning />
        </Figur>
      </section>

      <section>
        <h3>The Iron Law</h3>
        <p>Kjøretiden er produktet av tre faktorer:</p>
        <p className="t4160-formel"><strong>T = I · CPI · P</strong>, der <strong>P = 1 / f</strong></p>
        <Figur tekst="Antall instruksjoner, klokkesykler per instruksjon og sekunder per syklus ganges sammen.">
          <FigurIronLaw />
        </Figur>
        <Figur tekst="2 · 10⁹ instruksjoner gir 3 · 10⁹ sykler ved CPI 1,5. Med 2 GHz blir kjøretiden 1,5 sekunder.">
          <FigurIronLawSteg />
        </Figur>
        <Figur tekst="Klokkeperioden P er tiden mellom to like punkter. Frekvensen er 1 delt på perioden.">
          <FigurKlokke />
        </Figur>
        <p>Lavere CPI er bedre. IPC = 1 / CPI er det motsatte, og høyere IPC er bedre.</p>
        <p>Prøv kjøretidsformelen med egne tall:</p>
        <YtelseKalkulator />
      </section>

      <section>
        <h3>Tre begreper som ser like ut</h3>
        <p>Oppgavene bruker ordene «raskere», «forbedring» og «reduksjon» om ulike ting. Eksempelet har opprinnelig kjøretid u = 100 s og ny kjøretid n = 80 s.</p>
        <Figur tekst="Samme endring, fra 100 s til 80 s. Den tapte tiden er oransje.">
          <FigurSammeEndring />
        </Figur>
        <div className="t4160-begrep-rad">
          <div className="t4160-begrep">
            <strong>Redusert kjøretid</strong>
            <p><code>u − n</code> eller <code>(u − n) / u</code></p>
            <p>20 s, eller 20 % mindre tid.</p>
          </div>
          <div className="t4160-begrep">
            <strong>Speedup</strong>
            <p><code>u / n</code></p>
            <p>1,25 ganger raskere. Et forhold uten enhet.</p>
          </div>
          <div className="t4160-begrep">
            <strong>Prosentvis ytelsesforbedring</strong>
            <p><code>u / n − 1</code></p>
            <p>0,25, altså 25 % bedre ytelse.</p>
          </div>
        </div>
        <p><strong>Viktig:</strong> 20 % lavere kjøretid gir ikke 20 % bedre ytelse. Les hva oppgaven spør etter.</p>
      </section>

      <section>
        <h3>Energi og effekt</h3>
        <p><strong>Effekt</strong> er energi per sekund, målt i watt (W). <strong>Energi</strong> er effekt ganger tid, målt i joule (J), der 1 J = 1 W · s. Figuren viser to maskiner med samme energi.</p>
        <Figur tekst="Begge maskinene bruker 12 J. Maskin A har lavere effekt over lengre tid, og maskin B har høyere effekt over kortere tid.">
          <FigurEnergi />
        </Figur>
        <p>Dynamisk effekt, altså effekten som går med når transistorene skifter, følger formelen under. Den er proporsjonal med kapasitiv last C, kvadratet av spenningen V og klokkefrekvensen f.</p>
        <p className="t4160-formel"><strong>P ∝ ½ · C · V² · f</strong></p>
        <p>Dobbel klokkefrekvens gir dobbel effekt, mens dobbel spenning gir fire ganger så mye effekt. Energi per skifte følger ½ · C · V², så klokkefrekvensen endrer effekten, men ikke energien per skifte. Derfor er lavere spenning det viktigste grepet for å spare energi.</p>
      </section>

      <section>
        <h3>Testprogramsamlinger</h3>
        <p>Den viktigste ytelsesmålingen er kjøretiden til ekte programmer. En <strong>testprogramsamling</strong> er en samling slike programmer, og den skal være representativ for en typisk arbeidslast.</p>
      </section>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Kjøretid med The Iron Law" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Kjøretid T, CPI eller f.</li>
            <li><strong>Hva er oppgitt?</strong> I, CPI og f. Frekvensen er ofte i GHz.</li>
            <li><strong>Sykler:</strong> I · CPI.</li>
            <li><strong>Tid:</strong> T = (I · CPI) / f. Du deler på f fordi P = 1 / f.</li>
            <li><strong>Enheter:</strong> 1 GHz = 10⁹ Hz. Regn i hertz, slik at svaret blir i sekunder.</li>
          </ol>
        </Boks>
        <Boks tittel="Prosentvis ytelsesforbedring" variant="tips">
          <ol>
            <li><strong>Lavere tall er bedre</strong> (kjøretid, sykler): forbedring = u / n − 1.</li>
            <li><strong>Høyere tall er bedre</strong> (gjennomstrømning): forbedring = n / u − 1.</li>
          </ol>
          <p>Eksempel: 35 sykler blir til 31. Forbedringen er 35 / 31 − 1 = 0,129, altså 12,9 %. Reduksjonen i tid er 4/35 ≈ 11,4 %.</p>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgave</h3>
        <EksamenBoks
          kilde="K26 oppgave 5.5: forslag til optimalisering"
          sporsmal="Foreslå én optimalisering som reduserer kjøretiden. Begrunn den, og estimer den prosentvise ytelsesforbedringen. Oppgaven viser samlebåndsprogrammet fra oppgave 5.3 og 5.4, med 35 klokkesykler."
          finne={<p>Én optimalisering, begrunnelsen for den, og forbedringen i prosent.</p>}
          kunne={["Redusert kjøretid og økt ytelse er ikke det samme", "Forbedring = u / n − 1"]}
          steg={
            <EksamenSteg>
              <li><strong>Optimalisering:</strong> bytt rekkefølgen på de to add-instruksjonene i løkka, slik at lesebruken av x7 ikke gir stans. Det sparer 1 sykel i hver av de 4 iterasjonene, altså 4 sykler totalt.</li>
              <li><strong>Ny kjøretid:</strong> 35 − 4 = 31 sykler. Forbedring: 35 / 31 − 1 = <strong>12,9 %</strong>.</li>
              <li><strong>To uavhengige optimaliseringer:</strong> 4 sykler fra omorganiseringen og 3 sykler fra en komparator i ID gir 35 − 4 − 3 = 28 sykler. Forbedring: 35 / 28 − 1 = <strong>25,0 %</strong>.</li>
            </EksamenSteg>
          }
          svar={
            <>
              <p>Foreslå å bytte rekkefølgen på add-instruksjonene. Det sparer 4 sykler, og ytelsen øker med 12,9 %.</p>
              <p>Sensorene påpeker at det er <strong>ikke det samme</strong> å redusere kjøretiden og å øke ytelsen. Se begrepene over.</p>
            </>
          }
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <p className="t4160-merk">Øvingsoppgaver. De er ikke eksamensoppgaver.</p>
        <Svar sporsmal="Maskin A bruker 60 s, og maskin B bruker 72 s på samme program. Hvor mange sekunder raskere er A? Hva er speedup, og hva er den prosentvise ytelsesforbedringen?">
          <p>Differanse: 72 − 60 = <strong>12 s</strong>. Speedup: 72 / 60 = <strong>1,2</strong>. Prosentvis forbedring: 72 / 60 − 1 = <strong>20 %</strong>.</p>
        </Svar>
        <Svar sporsmal="Et program kjører 250 instruksjoner og bruker 400 klokkesykler. Hva er CPI?">
          <p>CPI = 400 / 250 = <strong>1,6</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er klokkeperioden i picosekunder for en prosessor med 4 GHz?">
          <p>P = 1 / (4 · 10⁹ Hz) = 0,25 · 10⁻⁹ s = <strong>250 ps</strong>.</p>
        </Svar>
        <Svar sporsmal="Et program har 5 · 10⁹ instruksjoner, CPI 0,8 og klokkefrekvens 2,5 GHz. Hva er kjøretiden?">
          <p>Sykler: 5 · 10⁹ · 0,8 = 4 · 10⁹. Tid: 4 · 10⁹ / (2,5 · 10⁹) = <strong>1,6 s</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.3" variant="tips">
          <ul>
            <li>Kjøretid er den viktigste ytelsesmåten. Lavere kjøretid er bedre.</li>
            <li>The Iron Law: T = I · CPI · P, der P = 1 / f.</li>
            <li>Redusert tid, speedup og prosentvis forbedring er tre ulike tall.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 1.4: Parallelle datamaskiner og Amdahls lov ----------

export function Tema14() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="grunn" /> Hvorfor nesten alle datamaskiner i dag har flere prosessorkjerner.</li>
          <li><KunnskapsTag type="maa" /> Amdahls lov, og bruk av den til å regne ut speedup.</li>
        </ul>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 1.8 og 1.11. Eksamensoppgaver som bruker hurtigbuffer, for eksempel D24 oppgave 5.4, løses i forelesningen om hurtigbuffer.</p>
      </section>

      <section>
        <h3>Hvorfor flere kjerner?</h3>
        <p>Ytelsesforbedringen kom tidligere først og fremst fra parallellitet mellom instruksjoner. Nå kommer den fra parallellitet mellom tråder og programmer. Derfor har nesten alle prosessorer flere kjerner.</p>
        <Figur tekst="Fire oppgaver på 4 s hver tar 16 s på én kjerne, og 4 s når de kjører samtidig på fire kjerner.">
          <FigurKjerner />
        </Figur>
      </section>

      <section>
        <h3>Amdahls lov</h3>
        <p>Gevinsten av en optimalisering er begrenset av den delen du ikke optimaliserer. Mål først, og optimaliser deretter det som tar mest tid. Prinsippet kalles «make the common case fast».</p>
        <p>Symbolene er <code>T</code> den opprinnelige kjøretiden, <code>f</code> andelen som forbedres (40 % skrives som 0,4), og <code>s</code> forbedringsfaktoren.</p>
        <p className="t4160-formel"><strong>ny tid = T · (1 − f) + T · f / s</strong></p>
        <p className="t4160-formel"><strong>speedup = T / ny tid = 1 / ((1 − f) + f / s)</strong></p>
        <Figur tekst="Bare multiplikasjonen er forbedret, og den blir to ganger raskere. Den grå delen er uendret.">
          <FigurAmdahlTidslinje />
        </Figur>
        <Figur tekst="Multiplikasjon tar 20 s, addisjon 30 s, lesing av inndata 1 s og resten 49 s. Totalt 100 s.">
          <FigurAmdahl />
        </Figur>
        <p>Multiplikasjonen 2 ganger raskere gir 90 s, altså 11 % forbedring. Addisjonen 2 ganger raskere gir 85 s, altså 18 %. Fjerner du lesingen av inndata, blir det 99 s, altså 1 %.</p>
        <Figur tekst="Med 90 % forbedret blir speedupen aldri større enn 10, selv om s går mot uendelig.">
          <FigurAmdahlTak />
        </Figur>
        <p>Prøv Amdahls lov med egne tall:</p>
        <AmdahlKalkulator />
      </section>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Speedup med Amdahls lov" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Speedup, ny kjøretid eller forbedring i prosent.</li>
            <li><strong>Hva er oppgitt?</strong> Andelen f som forbedres og forbedringsfaktoren s. Hvis den delen blir 0,52 ganger så lang, er s = 1 / 0,52.</li>
            <li><strong>Formel:</strong> speedup = 1 / ((1 − f) + f / s).</li>
            <li><strong>Svar med enhet.</strong> Speedup er et forhold, for eksempel 1,17. Forbedring i prosent er speedup − 1.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Illustrasjon</h3>
        <EksamenBoks
          type="illustrasjon"
          kilde="Illustrasjon med egne tall"
          sporsmal="30 % av kjøretiden blir to ganger raskere. Hva er speedupen, og hva er forbedringen i prosent?"
          finne={<p>Speedupen, og forbedringen i prosent.</p>}
          kunne={["Amdahls lov med f og s", "Forbedring = speedup − 1"]}
          steg={
            <EksamenSteg>
              <li><strong>Den uendrede delen:</strong> 1 − f = 0,7.</li>
              <li><strong>Den forbedrede delen:</strong> f / s = 0,3 / 2 = 0,15.</li>
              <li><strong>Ny tid:</strong> 0,7 + 0,15 = 0,85 av den gamle. Speedup: 1 / 0,85 = <strong>1,18</strong>.</li>
            </EksamenSteg>
          }
          svar={<p>Speedupen er 1,18, og forbedringen er 18 %.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <p className="t4160-merk">Øvingsoppgaver. De er ikke eksamensoppgaver.</p>
        <Svar sporsmal="40 % av programmet forbedres med faktor 4. Hva er speedupen?">
          <p>1 / (0,6 + 0,4 / 4) = 1 / 0,7 = <strong>1,43</strong>.</p>
        </Svar>
        <Svar sporsmal="20 % av programmet forbedres med faktor 5. Hva er speedupen?">
          <p>1 / (0,8 + 0,2 / 5) = 1 / 0,84 = <strong>1,19</strong>.</p>
        </Svar>
        <Svar sporsmal="10 % av programmet må kjøres sekvensielt. Hva er den største speedupen du kan få, selv med uendelig mange kjerner?">
          <p>1 / 0,10 = <strong>10</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.4" variant="tips">
          <ul>
            <li>Prosessorer har flere kjerner, fordi parallellitet mellom tråder og programmer gir mest i dag.</li>
            <li>Amdahls lov: speedup = 1 / ((1 − f) + f / s).</li>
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
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="grunn" /> Designprinsipp 1 og 2. Prinsipp 3 står i forelesning 3.</li>
          <li><KunnskapsTag type="maa" /> Oversette et uttrykk til assembly med registre.</li>
          <li><KunnskapsTag type="maa" /> Adressen i lw og sw: basisregisteret pluss offset.</li>
          <li><KunnskapsTag type="maa" /> Feltverdiene i en instruksjon i binær.</li>
          <li><KunnskapsTag type="slaa" /> Opcode-, funct3- og funct7-verdier. De står i oppgaven, ikke på referansekortet.</li>
        </ul>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 2.1–2.7. Maskinkode, formater og kontrollflyt er i forelesning 3.</p>
      </section>

      <section>
        <h3>Instruksjonssettet</h3>
        <p>Instruksjonssettet (ISA) er grensesnittet mellom programvare og maskinvare. Vi bruker <strong>RISC-V</strong>, som er en åpen standard. En aritmetisk instruksjon har én operasjon og tre operander:</p>
        <p><code>add x11, x13, x14</code> betyr: legg sammen verdiene i x13 og x14, og skriv summen til x11.</p>
        <Figur tekst="Verdiene i x13 og x14 legges sammen, og summen skrives til x11.">
          <FigurRegistre />
        </Figur>
      </section>

      <section>
        <h3>Fra uttrykk til assembly</h3>
        <p>Del uttrykket opp i delregninger. Hver operasjon blir én instruksjon, og hver variabel får sitt eget register.</p>
        <Figur tekst="f = (g + h) − (i + j). Den innerste delen blir først, og resultatet bruker sub.">
          <FigurUttrykkTre />
        </Figur>
        <Boks tittel="Metode: oversett f = (g + h) − (i + j)" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Assemblykode som gir f.</li>
            <li><strong>Velg registre</strong> for g, h, i, j og f. Registervalget er fritt, så lenge hver variabel har sitt eget.</li>
            <li><strong>Skriv delregningene:</strong> <code>add x5, x11, x12</code> gir x5 = g + h. <code>add x6, x13, x14</code> gir x6 = i + j.</li>
            <li><strong>Skriv resultatet:</strong> <code>sub x10, x5, x6</code> gir f.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>To designprinsipp</h3>
        <div className="t4160-begrep-rad">
          <div className="t4160-begrep">
            <strong>1. Regelmessighet forenkler</strong>
            <p>Alle aritmetiske instruksjoner har samme form: én operasjon og tre operander. Det gjør maskinen enklere å bygge og å forstå.</p>
          </div>
          <div className="t4160-begrep">
            <strong>2. Mindre er raskere</strong>
            <p>Det er 32 registre, x0 til x31, og hvert er 32 bit. Konstanter står i instruksjonen som en <strong>immediate</strong>, for eksempel i <code>addi</code>.</p>
          </div>
        </div>
        <p>Designprinsipp 3, kompromisset med flere instruksjonsformater, står i forelesning 3.</p>
      </section>

      <section>
        <h3>Feltene i en instruksjon</h3>
        <p>En instruksjon er et 32-bit tall. Hvert felt har sin plass. Fargene er de samme i alle figurene i faget.</p>
        <Figur tekst="add x11, x13, x14 delt i felt. rd er turkis, rs1 grønn, rs2 rosa, og opcode står alltid nederst.">
          <FigurInstruksjonsfelt />
        </Figur>
        <p>Når en oppgave spør om feltverdier, slår du opp formatet på referansekortet. Der står bitposisjonene for hvert felt.</p>
        <Figur tekst="Slik står bitposisjonene for R-format på referansekortet. Feltene under er de samme som i figuren over.">
          <FigurRefKortRFormat />
        </Figur>
        <ReferansekortKnapp sted="bit-diagrammet for R-format, som viser bit 31–25 til 6–0" />
        <Boks tittel="Metode: binære feltverdier for add x1, x2, x3" variant="tips">
          <ol>
            <li>Finn registernummeret: x1 er 1, x2 er 2, x3 er 3.</li>
            <li>Skriv hvert nummer som et 5-bit binært tall: rs1 = x2 = <code>00010</code>, rs2 = x3 = <code>00011</code>, rd = x1 = <code>00001</code>.</li>
            <li>Skriv alle bitene, også nullene foran.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Minne og adresser</h3>
        <p>Minnet er byte-adresserbart, og et 32-bit ord er fire byte. Neste ord ligger fire adresser lenger fram.</p>
        <Figur tekst="Et 32-bit ord i minnet består av fire byte. Adressen til neste ord er fire høyere.">
          <FigurOrdIMinnet />
        </Figur>
        <p><code>lw rd, imm(rs1)</code> henter et ord fra minnet. Adressen er verdien i rs1 pluss offset.</p>
        <Figur tekst="Adressen i lw x9, 8(x14): verdien i x14 pluss 8.">
          <FigurLwAdresse />
        </Figur>
        <Boks tittel="Metode: adressen i lw og sw" variant="tips">
          <ol>
            <li>Finn basisregisteret, og verdien i det.</li>
            <li>Legg til offset (tallet foran parentesen).</li>
            <li>Det er adressen. For <code>lw x9, 8(x14)</code> med x14 = 0x10000000 er adressen 0x10000008.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgave</h3>
        <EksamenBoks
          kilde="D24 oppgave 1.3: adressen i lw"
          sporsmal="Hvordan regner lw x7, 8(x6) ut adressen som skal lastes fra minnet?"
          finne={<p>Hvilken adresse lw leser fra, og hvordan den regnes ut.</p>}
          paaKortet={["Instruksjonen lw: formatet er I, og syntaksen er rd, imm(rs1). Finn den i instruksjonslisten."]}
          kunne={["Adressen er basisregisteret pluss offset"]}
          steg={
            <EksamenSteg>
              <li><strong>Basisregisteret</strong> er x6. Verdien i x6 er grunnadressen.</li>
              <li><strong>Offset</strong> er 8, tallet foran parentesen.</li>
              <li><strong>Adressen</strong> er verdien i x6 + 8.</li>
            </EksamenSteg>
          }
          svar={<p>Verdien i x6 legges til 8. Det er adressen lw leser fra.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <p className="t4160-merk">Øvingsoppgaver. De er ikke eksamensoppgaver.</p>
        <Svar sporsmal="Oversett tilbake til et uttrykk: add x5, x11, x12, add x6, x13, x14 og sub x10, x5, x6. Hvilket uttrykk gir x10?">
          <p>x5 = g + h og x6 = i + j, så x10 = x5 − x6 = <strong>(g + h) − (i + j)</strong>.</p>
        </Svar>
                <Svar sporsmal="Hva gjør add x11, x13, x14?">
          <p>Legger verdiene i x13 og x14 sammen, og lagrer summen i x11.</p>
        </Svar>
        <Svar sporsmal="x2 inneholder 0x10000000. Hvilken adresse leser lw x9, 12(x2)? Og hva er feltverdiene rs1, rd og imm i binær?">
          <p>0x10000000 + 12 = <strong>0x1000000C</strong>. rs1 = x2 = 00010. rd = x9 = 01001. imm = 12 = 0000 0000 1100.</p>
        </Svar>
        <Svar sporsmal="Hva er immediate-feltet for sw x5, -4(x6), i 12 bit?">
          <p>−4 i 12 bit: 0000 0000 0100, inverter til 1111 1111 1011, og legg til 1. Det gir <strong>1111 1111 1100</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 2.1" variant="tips">
          <ul>
            <li>Et uttrykk blir til instruksjoner med én operasjon og tre operander.</li>
            <li>Registre er raske, men det er få av dem. Minnet er større, og et ord er fire byte.</li>
            <li>Adressen i lw og sw er basisregisteret pluss offset.</li>
            <li>Formatet finner du på referansekortet. Opcode og funct-verdiene finner du i oppgaven.</li>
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
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="maa" /> Heltall som binære og heksadesimale tall, og omregning til desimal.</li>
          <li><KunnskapsTag type="maa" /> Negative heltall i to's komplement.</li>
          <li><KunnskapsTag type="maa" /> Fortegnsutvidelse, uten å endre verdien.</li>
          <li><KunnskapsTag type="grunn" /> Overflyt, og når det oppstår.</li>
          <li><KunnskapsTag type="grunn" /> Logisk og aritmetisk bitskifting. Bitvis AND og OR står i ekstraforelesning 1.</li>
        </ul>
      </section>

      <section>
        <h3>Binært og heksadesimalt</h3>
        <p>Datamaskinen bruker binære tall. Heksadesimalt er mer kompakt, fordi hvert heksasiffer tilsvarer fire bit.</p>
        <Figur tekst="0x7FB er 0111 1111 1011 i binær. Gruppér bitene i fire, fra høyre.">
          <FigurHexBit />
        </Figur>
        <HexTabell />
      </section>

      <section>
        <h3>To's komplement</h3>
        <p>Med n bit kan du representere tallene fra −2<sup>n−1</sup> til 2<sup>n−1</sup> − 1. For 8 bit er det −128 til 127. Den mest signifikante biten er <strong>fortegnsbiten</strong>. Den er 1 for negative tall.</p>
        <Figur tekst="Plassverdier i binær. 01011010 er 90.">
          <FigurPlassverdi />
        </Figur>
        <Figur tekst="Åtte bit med to's komplement. Vektene står over hver bit. 00000101 er 5, og 11111011 er −5.">
          <FigurTwosComplement />
        </Figur>
        <Figur tekst="To's komplement av −5 i 8 bit: start med 5, inverter alle bit, og legg til 1.">
          <FigurTwosComplementSteg />
        </Figur>
        <Boks tittel="Metode: fra desimal til to's komplement" variant="tips">
          <ol>
            <li>Skriv |verdien| som n-bit binært tall. For −5 i 8 bit: 0000 0101.</li>
            <li>Inverter alle bit: 1111 1010. Legg til 1: 1111 1011.</li>
            <li>Svar med antall bit. I heksadesimal er det 0xFB.</li>
          </ol>
          <p>Fra bitmønster til desimal: er fortegnsbiten 1, regner du verdien uten fortegn og trekker fra 2<sup>n</sup>. For 1111 1011: 251 − 256 = −5.</p>
        </Boks>
        <p>Skriv inn et tall og se bitmønsteret. Du kan også skrive et bitmønster og se hva det betyr:</p>
        <TallKalkulator />
      </section>

      <section>
        <h3>Fortegnsutvidelse og overflyt</h3>
        <p>Når du utvider et tall med fortegn til flere bit, kopierer du fortegnsbiten til venstre. Verdien endrer seg ikke.</p>
        <p>Hvorfor? Fortegnsbiten har vekt −2<sup>n−1</sup> i n bit. I n + 1 bit har den vekten −2<sup>n</sup>, og den gamle posisjonen får vekt +2<sup>n−1</sup>. Når fortegnsbiten brukes to ganger, blir summen −2<sup>n</sup> + 2<sup>n−1</sup> = −2<sup>n−1</sup>, altså samme verdi.</p>
        <Figur tekst="Fortegnsbiten kopieres til venstre. Verdien er −5 både i 8 og 12 bit.">
          <FigurFortegnsutvidelse />
        </Figur>
        <p>Et resultat kan bli for stort for antall bit. For 8 bit med fortegn gir 127 + 1 resultatet −128, og det er feil.</p>
        <p>Ved addisjon av to tall med samme fortegn oppstår overflyt når resultatet får motsatt fortegn. To positive tall kan gi et negativt, og to negative tall kan gi et positivt. Tall med ulikt fortegn kan ikke gi overflyt ved addisjon.</p>
        <Figur tekst="Overflyt med 8 bit og fortegn. 127 + 1 blir −128.">
          <FigurOverflyt />
        </Figur>
      </section>

      <section>
        <h3>Skift</h3>
        <p>Venstreskift med én plass er det samme som å gange med 2. Ved høyreskift fylles det inn nye bit. Logisk skift setter nye bit til 0. Aritmetisk skift kopierer fortegnsbiten.</p>
        <Figur tekst="1111 0000 er −16 med fortegn. Logisk skift gir 0011 1100, og aritmetisk gir 1111 1100.">
          <FigurSkift />
        </Figur>
      </section>

      <section>
        <h3>Eksamensoppgaver</h3>
        <EksamenBoks
          kilde="K26 oppgave 1.2 og 1.3: 0xFF6A0293"
          sporsmal="Instruksjonen 0xFF6A0293 er gitt i hex. Angi feltene i binær, og skriv instruksjonen i assembly. Felt som ikke brukes, skrives «IB»."
          finne={<p>Feltverdiene i binær, og instruksjonen i assembly.</p>}
          kunne={["Gjøre om hvert heksasiffer til fire bit", "Lese feltene fra bit 31 til 0", "Felt som ikke brukes (rs2 og func7 her), skrives «IB»"]}
          steg={
            <EksamenSteg>
              <li><strong>Binært:</strong> 1111 1111 0110 1010 0000 0010 1001 0011.</li>
              <li><strong>Opcode</strong> er bit 6–0: 0010011. Det er I-type aritmetikk. <strong>Funct3</strong> er bit 14–12: 000, og det er addi.</li>
              <li><strong>rd</strong> er bit 11–7: 00101 = x5. <strong>rs1</strong> er bit 19–15: 10100 = x20. <strong>rs2</strong> er ikke brukt, og skrives «IB».</li>
              <li><strong>Immediate</strong> er bit 31–20: 1111 1111 0110, som er −10.</li>
              <li><strong>func7</strong> finnes ikke i I-format, så det skrives «IB». rs2 er også «IB».</li>
            </EksamenSteg>
          }
          svar={<p>Instruksjonen er <code>addi x5, x20, -10</code>.</p>}
        />
        <EksamenBoks
          kilde="D25 oppgave 1.2: andi x5, x4, 0x7fb"
          sporsmal="Angi maskinkode for instruksjonen andi x5, x4, 0x7fb."
          finne={<p>Immediate-feltet, rs1 og rd i binær, og funct3.</p>}
          kunne={["Heks til binær, med fire bit per siffer", "Funct3 for andi er 111"]}
          steg={
            <EksamenSteg>
              <li><strong>Immediate:</strong> 0x7 = 0111, 0xF = 1111 og 0xB = 1011. Det gir 0111 1111 1011, som er 2043.</li>
              <li><strong>rs1 = x4</strong> er 00100, og <strong>rd = x5</strong> er 00101.</li>
            </EksamenSteg>
          }
          svar={<p>Immediate er 0111 1111 1011, rs1 er 00100, rd er 00101, og funct3 er 111.</p>}
        />
        <EksamenBoks
          kilde="D25 oppgave 1.3: sw x30, −16(x14)"
          sporsmal="Angi maskinkode for instruksjonen sw x30, −16(x14)."
          finne={<p>Immediate-feltet for −16 i 12 bit, og hvordan du kontrollerer det.</p>}
          kunne={["Negative tall i to's komplement", "Kontrollere svaret ved å regne tilbake"]}
          steg={
            <EksamenSteg>
              <li><strong>Positivt tall:</strong> 16 = 0000 0001 0000.</li>
              <li><strong>Invertert og pluss 1:</strong> 1111 1110 1111 + 1 = 1111 1111 0000.</li>
              <li><strong>Kontroll:</strong> −2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 = −16.</li>
            </EksamenSteg>
          }
          svar={<p>Immediate er 1111 1111 0000.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <p className="t4160-merk">Øvingsoppgaver. De er ikke eksamensoppgaver.</p>
        <Svar sporsmal="Hva er 0x2A i binær og i desimal?">
          <p>0010 1010, altså <strong>42</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er −3 med 8 bit, i binær og i heksadesimal?">
          <p>0000 0011 → 1111 1100 → 1111 1101. Det er <strong>1111 1101 = 0xFD</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er −7 i 12 bit, i heksadesimal?">
          <p>4096 − 7 = 4089 = 1111 1111 1001, altså <strong>0xFF9</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 0x9A5 i 12 bit med fortegn?">
          <p>0x9A5 = 2469 uten fortegn. Fortegnsbiten er 1, så verdien er 2469 − 4096 = <strong>−1627</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 100 + 50 med 8 bit to's komplement?">
          <p>0110 0100 + 0011 0010 = 1001 0110. Det er 150 uten fortegn, men −106 med fortegn. Det er <strong>overflyt</strong>, fordi 150 er utenfor −128 til 127.</p>
        </Svar>
        <Svar sporsmal="Gitt 1111 0000 (8 bit). Hva blir logisk og aritmetisk skift høyre med 2 plasser?">
          <p>Logisk: 0011 1100. Aritmetisk: <strong>1111 1100</strong>. Den aritmetiske beholder fortegnet.</p>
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

// Oversikten for forelesningen: hva du skal kunne, kunnskapstyper, eksamen, pensum, referansekortet og øvinger.
export function OversiktF2() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen handler om hvordan ytelse måles, og om de første instruksjonene i RISC-V.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 1.3:</strong> kjøretid, gjennomstrømning, The Iron Law, og forbedring i prosent.</li>
        <li><strong>Tema 1.4:</strong> hvorfor prosessorer har flere kjerner, og Amdahls lov.</li>
        <li><strong>Tema 2.1:</strong> instruksjonssettet, designprinsippene 1 og 2, registre, feltene i en instruksjon, og adressen i lw og sw.</li>
        <li><strong>Tema 2.2:</strong> binære og heksadesimale tall, to's komplement, fortegnsutvidelse, overflyt og skift.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <ul className="t4160-kunnskap-liste">
        <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
        <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
        <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
      </ul>

      <h3>Eksamensoppgaver i denne forelesningen</h3>
      <ul>
        <li><strong>T1.3:</strong> K26 oppgave 5.5.</li>
        <li><strong>T2.1:</strong> D24 oppgave 1.3.</li>
        <li><strong>T2.2:</strong> K26 oppgave 1.2, D25 oppgave 1.2 og 1.3.</li>
        <li><strong>T1.4:</strong> ingen egne eksamensoppgaver. Amdahls lov med hurtigbuffer er i forelesningen om hurtigbuffer.</li>
      </ul>

      <Boks tittel="Avvik i eksamenstabellen: sub" variant="ikke-pensum">
        <p>Tabellen i K25 og K26 oppgir funct7 = 0110000 for <code>sub</code>. RISC-V-standarden har 0100000, som er samme verdi som for <code>sra</code>.</p>
        <p>Når tabellen står i oppgaven, bruker du den som den er gitt, og skriver det du bruker. Merk avviket i besvarelsen.</p>
      </Boks>

      <Boks tittel="Delvis dekket i denne forelesningen" variant="tips">
        <ul>
          <li>Instruksjonsformater, oversettelse fra assembly til maskinkode, og minne og kontrollflyt står i forelesning 3.</li>
          <li>Designprinsipp 3 står i forelesning 3.</li>
          <li>T2.2 er også i ekstraforelesning 1. Der tar du bitvis AND og OR.</li>
        </ul>
      </Boks>

      <h3>Pensum</h3>
      <p>Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>, 2. utgave, kapittel 1.1–1.13 og 2.1–2.12. Læringsutbyttedokumentet viser at T1.3 dekkes av kapittel 1.6–1.9, T1.4 av kapittel 1.8 og 1.11, og T2.1 av kapittel 2.1–2.7.</p>

      <h3>Referansekortet</h3>
      <p>Referansekortet har registernavnene, pseudoinstruksjonene, instruksjonslisten med format, og bitposisjonene for hvert format. Det har ikke opcode-, funct3- eller funct7-verdier. De står i oppgaven.</p>
      <ReferansekortKnapp />

      <h3>Øvinger</h3>
      <ul>
        <li><strong>Teoretisk øving 1</strong> har åtte oppgavetyper, blant annet om ytelse, CPI, speedup og vektet CPI.</li>
        <li><strong>Praktiske øvinger 2.10 og 2.11</strong> dekker T2.2.</li>
        <li><strong>Øvingsforelesning 1 og 2</strong> beskriver øvingssystemet og instruksjonstypene.</li>
      </ul>
    </div>
  );
}
