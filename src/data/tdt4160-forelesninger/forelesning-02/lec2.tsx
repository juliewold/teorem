import { useState, type ReactNode } from "react";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { EksamenBoks, EksamenSteg } from "../shared/eksamen";
import { brikkeStil, ROLLE_FOR } from "../shared/farger";
import {
  FigurAmdahl,
  FigurAmdahlTidslinje,
  FigurEnergi,
  FigurIronLawSteg,
  FigurKjerner,
  FigurKjoretidOgGjennomstromning,
  FigurOverflyt,
  FigurPlassverdi,
  FigurRegistre,
  FigurTwosComplementSteg,
  FigurFortegnsutvidelse,
  FigurHexBit,
  FigurInstruksjonsfelt,
  FigurIronLaw,
  FigurKlokke,
  FigurLwAdresse,
  FigurOrdIMinnet,
  FigurSammeEndring,
  FigurTwosComplement,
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
// Hvert tema har samme rekkefølge: hva du skal kunne, enkel forklaring, visuelt, metode, eksamen, prøv selv, oppsummering.
// Eksamensreferansene er hentet fra eksamensoppgavene og sensorveiledningene. Øvingene under «Prøv selv» er egne, ikke eksamensoppgaver.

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
              <td>Lavere kjøretid er bedre. Høyere gjennomstrømning er bedre.</td>
            </tr>
            <tr>
              <td>«The Iron Law» og bruk av den til å forutsi endringer i kjøretid</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Formelen må du kunne skrive selv, og bruke den til å forutsi endringer.</td>
            </tr>
            <tr>
              <td>Ytelsesforbedring i prosent, og forskjellen fra redusert kjøretid</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>K26 oppgave 5.5 spør etter en prosentvis forbedring, og sensorene skiller den fra redusert kjøretid.</td>
            </tr>
            <tr>
              <td>Hvordan spenning og klokkefrekvens påvirker effektforbruk</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må kunne forklare sammenhengen mellom spenning, klokkefrekvens og effektforbruk.</td>
            </tr>
            <tr>
              <td>Testprogramsamlinger og hvorfor de brukes</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må vite hva en testprogramsamling er, og hvorfor den brukes.</td>
            </tr>
          </tbody>
        </table>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 1.6–1.9 (læringsutbyttedokumentet).</p>
      </section>

      <section>
        <h3>Symboler</h3>
        <p>Disse betegnelsene brukes i resten av temaet. Lær dem før du leser formlene.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Symbol</th><th>Betyr</th><th>Enhet</th></tr></thead>
          <tbody>
            <tr><td><code>T</code></td><td>Kjøretid: tiden fra programmet starter til det er ferdig</td><td>sekunder (s)</td></tr>
            <tr><td><code>I</code></td><td>Antall instruksjoner i programmet</td><td>ingen</td></tr>
            <tr><td><code>CPI</code></td><td>Klokkesykler per instruksjon i snitt</td><td>sykler per instruksjon</td></tr>
            <tr><td><code>f</code></td><td>Klokkefrekvens: hvor mange sykler per sekund</td><td>hertz (Hz), 1 GHz = 10⁹ Hz</td></tr>
            <tr><td><code>P</code></td><td>Klokkeperiode, tiden for én sykel: P = 1 / f</td><td>sekunder (s)</td></tr>
            <tr><td><code>u</code></td><td>Verdien før en endring (utgangspunktet)</td><td>samme enhet som verdien</td></tr>
            <tr><td><code>n</code></td><td>Verdien etter en endring (den nye verdien)</td><td>samme enhet som verdien</td></tr>
          </tbody>
        </table>
        <p>Enhetene forkorter seg til sekunder: <code>T = I · CPI · P</code>, der <code>P = 1 / f</code>.</p>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Kjøretid og gjennomstrømning</h4>
        <p><strong>Kjøretid</strong> er tiden fra et program starter til det er ferdig. Lavere tall er bedre. <strong>Gjennomstrømning</strong> er hvor mye arbeid som blir gjort per tidsenhet. Høyere tall er bedre.</p>
        <p>Ytelse er det motsatte av kjøretid: <strong>ytelse = 1 / T</strong>. Hvis T halveres, blir ytelsen dobbelt så høy.</p>

        <h4>Klokken</h4>
        <p>Datamaskiner er synkrone. Det betyr at tilstanden endres ved hver takt fra en klokke. Klokkeperioden <code>P</code> er tiden mellom to takter, og <strong>f = 1 / P</strong>.</p>

        <h4>The Iron Law</h4>
        <p>Kjøretiden kan regnes ut fra tre faktorer:</p>
        <ol>
          <li><strong>Antall instruksjoner</strong> <code>I</code>: hvor mange instruksjoner programmet kjører.</li>
          <li><strong>Klokkesykler per instruksjon</strong> <code>CPI</code>: hvor mange sykler hver instruksjon tar i snitt. Lavere CPI er bedre. <strong>IPC = 1 / CPI</strong> er det motsatte, og høyere IPC er bedre.</li>
          <li><strong>Sekunder per klokkesyklus</strong> <code>P</code>: klokkeperioden.</li>
        </ol>
        <p>Multipliserer du de tre, får du kjøretiden: <strong>T = I · CPI · P</strong>.</p>

        <h4>Energi og effekt</h4>
        <p><strong>Effekt</strong> er energi per sekund, målt i watt (W). <strong>Energi</strong> er effekt ganger tid, målt i joule (J), der 1 J = 1 W · s.</p>

        <h4>Testprogramsamlinger</h4>
        <p>Den grunnleggende ytelsesmålingen er kjøretiden til ekte programmer. En <strong>testprogramsamling</strong> er en samling slike programmer. Samlingen skal være representativ for en typisk arbeidslast.</p>
      </section>

      <section>
        <h3>Tre måter å si det samme på</h3>
        <p>Eksamensoppgavene bruker ordene «raskere», «forbedring» og «reduksjon» om ulike ting. Regn alltid ut det oppgaven spør etter. Eksemplet nedenfor har den opprinnelige kjøretiden u = 100 s og den nye kjøretiden n = 80 s.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Begrep</th><th>Formel</th><th>Svar</th><th>Hva det betyr</th></tr></thead>
          <tbody>
            <tr>
              <td>Redusert kjøretid</td>
              <td>u − n, eller (u − n) / u</td>
              <td>20 s, eller 20 %</td>
              <td>Programmet tar 20 % mindre tid. Dette er en reduksjon i tid.</td>
            </tr>
            <tr>
              <td>Speedup (hvor mange ganger raskere)</td>
              <td>u / n</td>
              <td>1,25</td>
              <td>Forholdet mellom to kjøretider. Speedup er et forhold uten enhet.</td>
            </tr>
            <tr>
              <td>Prosentvis ytelsesforbedring</td>
              <td>u / n − 1</td>
              <td>0,25, altså 25 %</td>
              <td>Ytelsen øker med 25 %. Dette er ikke det samme som 20 % lavere tid.</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Viktig:</strong> 20 % lavere kjøretid gir ikke 20 % bedre ytelse. Det er grunnen til at du må lese oppgaven nøye.</p>
        <Figur tekst="Figur 1: Samme endring, 100 s til 80 s. Den tapte tiden er oransje, og forholdet og prosenten er regnet ut av figuren.">
          <FigurSammeEndring />
        </Figur>
              </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 2: Kjøretid og gjennomstrømning. Én kjerne gir kortest kjøretid per program, men fire kjerner gir flest ferdige programmer per sekund. Eksempelet er illustrasjon med egne tall.">
          <FigurKjoretidOgGjennomstromning />
        </Figur>
        <Figur tekst="Figur 3: Kjøretidsformelen. Tre faktorer ganges sammen, og resultatet er kjøretiden i sekunder.">
          <FigurIronLaw />
        </Figur>
        <Figur tekst="Figur 4: Kjøretidsformelen med mellomregninger. Tallene er 2 · 10⁹ instruksjoner, CPI 1,5 og 2 GHz. Det blir 3 · 10⁹ sykler, og 1,5 sekunder.">
          <FigurIronLawSteg />
        </Figur>
        <Figur tekst="Figur 5: Klokkeperioden er tiden mellom to like punkter på klokkesignalet. Frekvensen er 1 delt på perioden.">
          <FigurKlokke />
        </Figur>
        <Figur tekst="Figur 6: Begge maskinene bruker samme energi. Maskin A har lavere effekt over lengre tid, og maskin B har høyere effekt over kortere tid.">
          <FigurEnergi />
        </Figur>
        <p>Prøv kjøretidsformelen med egne tall. Endre klokkefrekvensen og se hvordan kjøretiden endrer seg:</p>
        <YtelseKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode A: kjøretid med The Iron Law" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Kjøretid T i sekunder, eller CPI, eller f.</li>
            <li><strong>Hva er oppgitt?</strong> Skriv opp I, CPI og f. Frekvensen er ofte i GHz.</li>
            <li><strong>Antall sykler:</strong> I · CPI.</li>
            <li><strong>Formel:</strong> T = (I · CPI) / f. Du deler på f fordi P = 1 / f.</li>
            <li><strong>Enheter:</strong> 1 GHz = 10<sup>9</sup> Hz. Regn i hertz, slik at svaret blir i sekunder.</li>
            <li><strong>Svar med enhet:</strong> for eksempel «1,5 s».</li>
          </ol>
        </Boks>
        <Boks tittel="Regnemetode B: prosentvis ytelsesforbedring" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Hvor mye bedre den nye løsningen er, i prosent.</li>
            <li><strong>Hva er oppgitt?</strong> Verdien før, u, og verdien etter, n.</li>
            <li><strong>Lavere tall er bedre</strong> (kjøretid, sykler): forbedring = u / n − 1.</li>
            <li><strong>Høyere tall er bedre</strong> (gjennomstrømning): forbedring = n / u − 1.</li>
            <li><strong>Svar i prosent.</strong> Verdien går fra 35 til 31 sykler: 35 / 31 − 1 = 0,129, altså 12,9 %.</li>
          </ol>
          <p><strong>Vanlig feil:</strong> Å gå fra 35 til 31 er en reduksjon på 4/35 ≈ 11,4 % i tid, men ytelsen blir 12,9 % høyere.</p>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="K26 oppgave 5.5: forslag til optimalisering"
          sporsmal="Foreslå én optimalisering, begrunn den, og estimer den prosentvise ytelsesforbedringen."
          kunne={["Redusert kjøretid og økt ytelse er ikke det samme", "Forbedring = u / n − 1"]}
          steg={
            <EksamenSteg>
              <li>Bytt rekkefølgen på to add-instruksjoner i løkka, slik at en lesing ikke må vente. Det sparer 1 sykel per iterasjon, altså 4 sykler totalt.</li>
              <li>Ny kjøretid: 35 − 4 = 31 sykler. Forbedring: 35 / 31 − 1 = <strong>12,9 %</strong>.</li>
              <li>Kombinerer man to uavhengige optimaliseringer, blir det 35 → 28 sykler, og forbedringen blir 35 / 28 − 1 = <strong>25,0 %</strong>.</li>
            </EksamenSteg>
          }
          svar={
            <>
              <p>Sensorene påpeker at det er <strong>ikke det samme</strong> å redusere kjøretiden og å øke ytelsen. Det er akkurat forskjellen i boksen «Tre måter å si det samme på».</p>
              <p>Tallet 35 kommer fra oppgave 5.3 og 5.4, som handler om samlebånd.</p>
            </>
          }
        />
        <EksamenBoks
          kilde="D24 oppgave 5.4: speedup når en del venter på minnet"
          sporsmal="Hva blir speedupen når en del av kjøretiden venter på minnet? Oppgaven bruker Amdahls lov."
          svar={<p>Se tema 1.4 for steg for steg, med tallene fra Amdahl-kalkulatoren.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Dette er egne øvingsoppgaver, ikke eksamensoppgaver. De bruker samme metoder som Teoretisk øving 1.</p>
        <Svar sporsmal="Maskin A bruker 60 s, og maskin B bruker 72 s på samme program. Hvor mange sekunder raskere er A? Hva er speedup, og hva er den prosentvise ytelsesforbedringen?">
          <p>Differanse: 72 − 60 = <strong>12 s</strong>.</p>
          <p>Speedup: 72 / 60 = <strong>1,2</strong>. Prosentvis forbedring: 72 / 60 − 1 = 0,2 = <strong>20 %</strong>.</p>
        </Svar>
        <Svar sporsmal="Et program kjører 250 instruksjoner og bruker 400 klokkesykler. Hva er CPI?">
          <p>CPI = sykler / instruksjoner = 400 / 250 = <strong>1,6</strong>.</p>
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
            <li>Redusert tid, speedup og prosentvis forbedring er tre ulike tall. Les hva oppgaven spør etter.</li>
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
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>Hvorfor nesten alle datamaskiner i dag har flere prosessorkjerner</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Læringsutbyttedokumentet oppgir ingen spesielt relevante eksamensoppgaver for dette målet. Forklaringen trenger du for å forstå Amdahls lov.</td>
            </tr>
            <tr>
              <td>Amdahls lov for å analysere ytelsesforbedring</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Formelen må du kunne skrive selv. D24 oppgave 5.4 bruker den, og den er oppført under T1.3.</td>
            </tr>
          </tbody>
        </table>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 1.8 og 1.11 (læringsutbyttedokumentet).</p>
      </section>

      <section>
        <h3>Symboler</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Symbol</th><th>Betyr</th></tr></thead>
          <tbody>
            <tr><td><code>f</code></td><td>Andelen av den opprinnelige kjøretiden som forbedres. 40 % skrives som 0,4.</td></tr>
            <tr><td><code>s</code></td><td>Forbedringsfaktoren: hvor mange ganger raskere den delen blir.</td></tr>
            <tr><td><code>T</code></td><td>Den opprinnelige kjøretiden.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Hvorfor flere kjerner?</h4>
        <p>Lysarkene viser at ytelsesforbedringen tidligere kom fra parallellitet mellom instruksjoner. Nå kommer den først og fremst fra parallellitet mellom tråder og programmer. Derfor har nesten alle prosessorer flere kjerner.</p>

        <h4>Amdahls lov</h4>
        <p>Gevinsten av en optimalisering er begrenset av den delen du ikke optimaliserer. Lysarkene oppsummerer det som: «make the common case fast». Det betyr at du må måle først, og så optimalisere det som tar mest tid.</p>
        <p>Den nye kjøretiden er den delen som ikke forbedres, pluss den delen som forbedres delt på forbedringsfaktoren:</p>
        <p><strong>ny tid = T · (1 − f) + T · f / s</strong></p>
        <p>Speedup er den gamle tiden delt på den nye: <strong>speedup = T / ny tid = 1 / ((1 − f) + f / s)</strong>.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 7: Flere kjerner. Fire oppgaver på 4 s hver tar 16 s på én kjerne, og 4 s når de kjører samtidig.">
          <FigurKjerner />
        </Figur>
        <Figur tekst="Figur 8: Tidslinjer før og etter forbedringen. Bare multiplikasjonen er forbedret, og den blir to ganger raskere.">
          <FigurAmdahlTidslinje />
        </Figur>
        <Figur tekst="Figur 9: Quizen om Amdahls lov fra lysarkene. Multiplikasjon tar 20 s, addisjon 30 s, lesing av inndata 1 s og resten 49 s. Totalt 100 s.">
          <FigurAmdahl />
        </Figur>
        <p>Regnet ut fra quizen (totalt 100 s): multiplikasjonen 2 ganger raskere gir 90 s, altså 100 / 90 − 1 = 11 % forbedring. Addisjonen 2 ganger raskere gir 85 s, altså 18 % forbedring. Fjerner du lesingen av inndata, blir det 99 s, altså 1 % forbedring.</p>
        <p>Prøv Amdahls lov med egne tall:</p>
        <AmdahlKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode: speedup med Amdahls lov" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Speedup, ny kjøretid eller forbedring i prosent.</li>
            <li><strong>Hva er oppgitt?</strong> Andelen f som forbedres, og forbedringsfaktoren s. Hvis oppgaven gir «den delen blir 0,52 ganger så lang», er s = 1 / 0,52.</li>
            <li><strong>Formel:</strong> speedup = 1 / ((1 − f) + f / s).</li>
            <li><strong>Ny tid</strong> som andel av den gamle er (1 − f) + f / s. Gang med T hvis oppgaven spør om sekunder.</li>
            <li><strong>Svar med enhet.</strong> Speedup er et forhold uten enhet, for eksempel 1,17. Forbedring i prosent er speedup − 1.</li>
          </ol>
        </Boks>
        <Boks tittel="Viktig: den delen som ikke forbedres, setter taket" variant="tips">
          <p>Når f = 0,9 og s er svært stor, går speedupen mot 1 / (1 − f) = 10. Den delen som ikke forbedres, begrenser hvor mye du kan vinne.</p>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D24 oppgave 5.4: speedup med minneventing"
          sporsmal="30 % av kjøretiden er minneventing, og den delen blir 0,52 ganger så lang etter hurtigbufferen. Hva blir speedupen?"
          kunne={["Amdahls lov med de to delene av kjøretiden", "Forbedring = speedup − 1"]}
          steg={
            <EksamenSteg>
              <li>Gi T = 10 s. De 70 % som ikke er minneventing, er 7 s, og de er uendret.</li>
              <li>De 30 % som er minneventing, er 3 s. De blir 3 · 0,52 = 1,56 s.</li>
              <li>Ny tid: 7 + 1,56 = 8,56 s. Speedup: 10 / 8,56 = <strong>1,17</strong>.</li>
            </EksamenSteg>
          }
          svar={
            <p>Sensorveiledningen bruker formelen 0,7 · T + 0,3 · T · 0,52. Faktoren 0,52 bygger på hurtigbuffer, som ikke er i denne forelesningen. Her øver du Amdahl-delen med tallene over. Forbedringen er speedupen minus 1, altså 17 %.</p>
          }
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Egne øvingsoppgaver, ikke eksamensoppgaver.</p>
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
            <li>Prosessorer har flere kjerner fordi parallellitet mellom tråder og programmer gir mest i dag.</li>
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
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>De tre designprinsippene for instruksjonssett, og deres motivasjon</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Prinsipp 1 og 2 står i denne forelesningen. Prinsipp 3 står i forelesning 3 (se under).</td>
            </tr>
            <tr>
              <td>Oversette et enkelt høynivåuttrykk til assembly</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Du må kunne skrive et uttrykk som add og sub med registre.</td>
            </tr>
            <tr>
              <td>Adressen i en load- og store-instruksjon</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>D24 oppgave 1.3 spør om adressen i lw. Adressen er verdien i basisregisteret pluss offset.</td>
            </tr>
            <tr>
              <td>Feltverdiene i en instruksjon (rs1, rs2, rd og immediate) i binær</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>D24 oppgave 1.2 krever binære feltverdier. Bruk metoden under, ikke pugg verdiene.</td>
            </tr>
            <tr>
              <td>Opcode-, funct3- og funct7-verdier</td>
              <td><KunnskapsTag type="slaa" /></td>
              <td>Verdiene står i tabellen i oppgaven (K25, K26, D25). De står ikke på referansearket.</td>
            </tr>
          </tbody>
        </table>
        <Boks tittel="Delvis dekket i denne forelesningen" variant="tips">
          <ul>
            <li><strong>Designprinsipp 3</strong> er ikke i denne forelesningen. Det står i forelesning 3, lysark 8.</li>
            <li><strong>Oversettelse fra assembly til maskinkode, instruksjonsformater, og minne og kontrollflyt</strong> fullføres i forelesning 3.</li>
          </ul>
        </Boks>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 2.1–2.7. Maskinkode, formater og kontrollflyt er i forelesning 3.</p>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Instruksjonssettet</h4>
        <p>Instruksjonssettet (ISA) er grensesnittet mellom programvare og maskinvare. Det er datamaskinens språk. Det finnes mange ISA-er, som x86 og Arm. Vi bruker <strong>RISC-V</strong>, som er en åpen standard.</p>

        <h4>Operasjon og operander</h4>
        <p>En aritmetisk RISC-V-instruksjon har én operasjon og tre operander. Betydningen av <code>add x11, x13, x14</code> skrives slik:</p>
        <p><code>Reg[11] &lt;= Reg[13] + Reg[14]</code></p>
        <p>Det betyr: ta verdiene i x13 og x14, legg dem sammen, og skriv summen til x11. Det er én instruksjon og tre registernummer.</p>

        <h4>Designprinsipp 1: regelmessighet forenkler</h4>
        <p>Regelmessige instruksjoner er enklere å bygge og å forstå. Alle aritmetiske instruksjoner har samme form: én operasjon og tre operander.</p>

        <h4>Designprinsipp 2: mindre er raskere</h4>
        <p>Det er få registre, x0 til x31, og hvert er 32 bit. Konstanter kan stå i instruksjonen som en <strong>immediate</strong>, for eksempel i <code>addi</code>.</p>

        <h4>Designprinsipp 3: gode løsninger krever gode kompromiss</h4>
        <p>Dette prinsippet står i forelesning 3, lysark 8. R-type-instruksjoner har ikke plass til konstanter, men konstanter er vanlige. Løsningen er flere instruksjonsformater, som holdes så like som mulig, slik at maskinen kan dekode dem enkelt.</p>

        <h4>Registre og minne</h4>
        <p>Operandene ligger i registre. Minnet er byte-adresserbart, og et 32-bit ord er fire byte. Neste ord ligger fire adresser lenger fram.</p>
        <p><code>lw x9, 8(x22)</code> henter et ord fra minnet til x9, og adressen er verdien i x22 pluss 8. <code>sw x9, 8(x22)</code> gjør det motsatte.</p>
      </section>

      <section>
        <h3>Feltene i en instruksjon</h3>
        <p>En instruksjon er et tall med 32 bit. Hvert felt har sin plass, og navnene brukes i oppgavene:</p>
        <table className="t4160-tabell">
          <thead><tr><th>Felt</th><th>Hva det er</th><th>Antall bit</th></tr></thead>
          <tbody>
            <tr><td><code>opcode</code></td><td>Hovedoperasjonen. Den står alltid nederst, i bit 6 til 0.</td><td>7</td></tr>
            <tr><td><code>rd</code></td><td>Nummeret til destinasjonsregisteret</td><td>5</td></tr>
            <tr><td><code>funct3</code>, <code>funct7</code></td><td>Tilleggskoder som skiller mellom instruksjoner med samme opcode</td><td>3 og 7</td></tr>
            <tr><td><code>rs1</code>, <code>rs2</code></td><td>Nummeret til det første og andre kilderegisteret</td><td>5</td></tr>
            <tr><td><code>imm</code></td><td>Konstanten (immediate), i 2-komplement</td><td>12 i I- og S-format</td></tr>
          </tbody>
        </table>
        <p>Registernummeret er et 5-bit tall. x13 er 01101, og x20 er 10100.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 10: Et 32-bit ord i minnet består av fire byte. Adressen til neste ord er fire høyere.">
          <FigurOrdIMinnet />
        </Figur>
        <Figur tekst="Figur 11: Registre i en add-instruksjon. Verdiene i x13 og x14 legges sammen, og summen skrives til x11.">
          <FigurRegistre />
        </Figur>
        <Figur tekst="Figur 12: Feltene i add x11, x13, x14. Fargene er de samme som i F3 og F4: rd er turkis, rs1 grønn og rs2 rosa.">
          <FigurInstruksjonsfelt />
        </Figur>
        <Figur tekst="Figur 13: Adressen i lw x9, 8(x14). Basisregisteret pluss offset gir adressen i minnet.">
          <FigurLwAdresse />
        </Figur>
        <Boks tittel="Referansearket og oppgaven: hva står hvor?" variant="tips">
          <table className="t4160-tabell">
            <thead><tr><th>Hvor</th><th>Innhold</th></tr></thead>
            <tbody>
              <tr><td><strong>På referansearket</strong></td><td>Registernavn (x0–x31, ABI-navn som sp og a0), pseudoinstruksjoner, navn og format (R, I, S, SB, U, UJ) for hver instruksjon, og bitposisjonene for hvert felt.</td></tr>
              <tr><td><strong>I oppgaven</strong></td><td>Tabellen med opcode-, funct3- og funct7-verdier for instruksjonene i oppgaven.</td></tr>
              <tr><td><strong>Må du kunne selv</strong></td><td>Hex til binær, 2-komplement, regnemetoden for feltene, og hvilket format en instruksjon har.</td></tr>
            </tbody>
          </table>
          <p>Ikke pugg opcode- og funct-verdiene. Eksamen gir dem, og det viktige er å bruke tabellen riktig.</p>
        </Boks>
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Regnemetode A: oversett f = (g + h) − (i + j) til assembly" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Assemblykode som gir f.</li>
            <li><strong>Hva er oppgitt?</strong> Variablene g, h, i, j og f. Velg registre for dem.</li>
            <li><strong>Del uttrykket opp i delregninger.</strong> Hver operasjon blir én instruksjon, med tre operander.</li>
            <li><strong>Skriv instruksjonene:</strong> <code>add x5, x11, x12</code> gir x5 = g + h. <code>add x6, x13, x14</code> gir x6 = i + j. <code>sub x10, x5, x6</code> gir f.</li>
          </ol>
          <p>Registervalget er fritt, så lenge hver variabel har sitt eget register.</p>
        </Boks>
        <Boks tittel="Regnemetode B: binære feltverdier for add x1, x2, x3" variant="tips">
          <ol>
            <li>Finn registernummeret for hvert register: x1 er 1, x2 er 2, x3 er 3.</li>
            <li>Skriv nummeret som et 5-bit binært tall: rs1 = x2 = <code>00010</code>, rs2 = x3 = <code>00011</code>, rd = x1 = <code>00001</code>.</li>
            <li>Skriv ut alle bitene, også nullene foran.</li>
          </ol>
        </Boks>
        <Boks tittel="Regnemetode C: adressen i lw og sw" variant="tips">
          <ol>
            <li>Finn basisregisteret, og verdien i det.</li>
            <li>Legg til offset (tallet foran parentesen).</li>
            <li>Det er adressen. For <code>lw x9, 8(x14)</code> med x14 = 0x10000000 er adressen 0x10000008.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D24 oppgave 1.3: adressen i lw"
          sporsmal="Hva er adressen i lw når basisregisteret er x6 og offset er 8?"
          kunne={["Adressen er basisregisteret pluss offset"]}
          svar={<p>Adressen er x6 + 8. Det er svaret i sensorveiledningen.</p>}
        />
        <Boks tittel="K26, D25 og K25: tabell i oppgaven" variant="tips">
          <p>Oppgavene om maskinkode gir en tabell med opcode, funct3 og funct7 for instruksjonene i oppgaven. Tabellen i oppgaven gir verdiene. Bruk den, og lær deg ikke verdiene utenat.</p>
          <p>Maskinkode, formater og kontrollflyt er i forelesning 3.</p>
        </Boks>
        <Boks tittel="Avvik i eksamenstabellene: sub" variant="tips">
          <p>Tabellene i K25, K26 og D25 oppgir funct7 = 0110000 for <code>sub</code>. Den offisielle RISC-V-spesifikasjonen har 0100000 for <code>sub</code>, det samme som for <code>sra</code>. Lær 0100000. 0110000 er en feil i tabellen, og ikke en måte å kode <code>sub</code> på.</p>
          <p>Eksamen bruker tabellen i oppgaven. Ta avviket opp med faglærer før eksamen, slik at du vet hva som er forventet i besvarelsen.</p>
          <p>K26-sensorveiledningen sier at opcode står på referansearket. Referansekortet i emnet har ikke opcode-verdier, så den påstanden stemmer ikke med kortet.</p>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv</h3>
        <p className="t4160-merk">Egne øvingsoppgaver, ikke eksamensoppgaver.</p>
        <Svar sporsmal="Hva gjør add x11, x13, x14?">
          <p>Legger verdiene i x13 og x14 sammen, og lagrer summen i x11.</p>
        </Svar>
        <Svar sporsmal="x2 inneholder 0x10000000. Hvilken adresse leser lw x9, 12(x2)? Og hva er feltverdiene rs1, rd og imm i binær?">
          <p>0x10000000 + 12 = <strong>0x1000000C</strong>.</p>
          <p>rs1 = x2 = 00010. rd = x9 = 01001. imm = 12 = 0000 0000 1100.</p>
        </Svar>
        <Svar sporsmal="Hva er immediate-feltet for sw x5, -4(x6), i 12 bit?">
          <p>−4 i 12 bit: 0000 0000 0100 → invertert 1111 1111 1011 → pluss 1 gir <strong>1111 1111 1100</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 2.1" variant="tips">
          <ul>
            <li>Et uttrykk blir til instruksjoner med én operasjon og tre operander.</li>
            <li>Registre er raske, men det er få av dem. Minnet er større, og et ord er fire byte.</li>
            <li>Adressen i lw og sw er basisregisteret pluss offset.</li>
            <li>Opcode-tabellen står i oppgaven. Du må kunne bruke den og gjøre om tall riktig.</li>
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
              <td>K26 oppgave 1.2 og D25 oppgave 1.2 krever at du gjør om et hex-immediate til binær.</td>
            </tr>
            <tr>
              <td>Negative heltall i to's komplement</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>D25 oppgave 1.3 krever −16 i 12 bit (sw). Metoden må du kunne.</td>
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
              <td>Skift står her. Bitvis AND og OR står i ekstraforelesning 1. Det er ikke funnet egne eksamensoppgaver for skift.</td>
            </tr>
          </tbody>
        </table>
        <p className="t4160-merk">Delvis dekket i F2. Læringsutbyttedokumentet oppfører T2.2 også i ekstraforelesning 1 (E1). E1 repeterer punktene om heks, to’s komplement, fortegnsutvidelse og overflyt, og tar bitvis AND og OR.</p>
        <p className="t4160-merk">E1-lysarkene oppgir kapittel 2.4 for tema 2.2. Pensumlisten i sensorveiledningen for D25 inkluderer kapittel 2.1–2.12.</p>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Binært og heksadesimalt</h4>
        <p>Datamaskinen bruker binære tall, med sifrene 0 og 1. Heksadesimalt er mer kompakt: hvert heksasiffer tilsvarer fire bit.</p>
        <HexTabell />
        <p>Eksempel: 0x7FB = 0111 1111 1011. Gruppér bitene i grupper på fire, fra høyre, og skriv hver gruppe som ett heksasiffer.</p>

        <h4>To's komplement</h4>
        <p>Med n bit kan du representere tallene fra −2<sup>n−1</sup> til 2<sup>n−1</sup> − 1. For 8 bit er det −128 til 127. For 12 bit er det −2048 til 2047.</p>
        <p>Den mest signifikante biten er <strong>fortegnsbiten</strong>. Den er 1 hvis tallet er negativt. Verdien blir: −2<sup>n−1</sup> pluss summen av de andre bitene med vanlig vekt.</p>

        <h4>Fortegnsutvidelse</h4>
        <p>Når du utvider et tall med fortegn til flere bit, kopierer du fortegnsbiten til venstre. Verdien endrer seg ikke: −5 er 1111 1011 i 8 bit og 1111 1111 1011 i 12 bit.</p>

        <h4>Overflyt</h4>
        <p>Et resultat kan bli for stort for antall bit. For 8 bit med fortegn er 127 + 1 = 128, men 128 får ikke plass. Resultatet blir −128. Overflyt skjer når resultatet ikke får plass.</p>

        <h4>Logiske operasjoner</h4>
        <p>AND kan brukes til å maskere ut bit. Et venstreskift med én plass er det samme som å gange med 2. Logisk høyreskift setter nye bit til 0. Aritmetisk høyreskift kopierer fortegnsbiten, slik at negative tall forblir negative.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 14: Plassverdier i binær. Hver bit har verdien 2 i potens av posisjonen, og 01011010 er 90.">
          <FigurPlassverdi />
        </Figur>
        <Figur tekst="Figur 15: Åtte bit med to's komplement. 00000101 er 5, og 11111011 er −5. Vektene står over hver bit.">
          <FigurTwosComplement />
        </Figur>
        <Figur tekst="Figur 16: To's komplement av −5 i 8 bit. Start med 5, inverter alle bit, og legg til 1.">
          <FigurTwosComplementSteg />
        </Figur>
        <Figur tekst="Figur 17: Hvert heksasiffer er fire bit. 0x7FB er 0111 1111 1011.">
          <FigurHexBit />
        </Figur>
        <Figur tekst="Figur 18: Fortegnsutvidelse. Fortegnsbiten kopieres til venstre, og verdien endrer seg ikke.">
          <FigurFortegnsutvidelse />
        </Figur>
        <Figur tekst="Figur 19: Overflyt med 8 bit og fortegn. 127 + 1 blir −128, og resultatet er feil.">
          <FigurOverflyt />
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
            <li>Er den 1, regner du verdien uten fortegn og trekker fra 2<sup>n</sup>. For 1111 1011: 251 − 256 = −5.</li>
          </ol>
        </Boks>
        <Boks tittel="Regnemetode C: fra hex til binært" variant="tips">
          <ol>
            <li>Skriv hvert heksasiffer som fire bit, med tabellen over.</li>
            <li>Slå sammen gruppene i riktig rekkefølge. 0xFF6 = 1111 1111 0110.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="K26 oppgave 1.2: 0xFF6A0293"
          sporsmal="Instruksjonen er gitt i hex. Finn feltene, og skriv instruksjonen i assembly."
          kunne={["Gjøre om hvert heksasiffer til fire bit", "Lese feltene fra bit 31 til 0"]}
          steg={
            <EksamenSteg>
              <li>Gjør om til binær med tabellen over. Alle 32 bit er 1111 1111 0110 1010 0000 0010 1001 0011.</li>
              <li>Opcode er de 7 minst signifikante bitene, 0010011. Tabellen i oppgaven viser at det er addi eller ori. Funct3 (bit 14–12) er 000, så det er addi.</li>
              <li>rd er bit 11–7: 00101 = x5. rs1 er bit 19–15: 10100 = x20. Immediate er bit 31–20: 1111 1111 0110.</li>
            </EksamenSteg>
          }
          svar={
            <>
              <p>Immediate i desimal: 1111 1111 0110 er −10. Det er instruksjonen <code>addi x5, x20, -10</code>.</p>
              <p>Hvis et felt ikke brukes, skriver du strengen «IB». Oppgaven gir poeng for det.</p>
            </>
          }
        />
        <EksamenBoks
          kilde="D25 oppgave 1.2: andi x5, x4, 0x7fb"
          sporsmal="Hva er immediate-feltet og feltene rs1 og rd i andi x5, x4, 0x7fb?"
          kunne={["Heks til binær, med fire bit per siffer", "Funct3 for andi er 111"]}
          steg={
            <EksamenSteg>
              <li>0x7 = 0111, 0xf = 1111, og 0xb = 1011. Immediate er 0111 1111 1011, som er 2043.</li>
              <li>rs1 = x4 = 00100, og rd = x5 = 00101.</li>
            </EksamenSteg>
          }
          svar={<p>Funct3 for andi er 111.</p>}
        />
        <EksamenBoks
          kilde="D25 oppgave 1.3: sw x30, −16(x14)"
          sporsmal="Hva er immediate-feltet for −16 i 12 bit?"
          kunne={["Negative tall i to's komplement", "Kontrollere svaret ved å regne tilbake"]}
          steg={
            <EksamenSteg>
              <li>16 = 0000 0001 0000. Inverter til 1111 1110 1111, og legg til 1.</li>
              <li>Det gir 1111 1111 0000.</li>
            </EksamenSteg>
          }
          svar={<p>Kontroll: −2048 + 1024 + 512 + 256 + 128 + 64 + 32 + 16 = −16.</p>}
        />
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
        <Svar sporsmal="Hva er −7 i 12 bit, i heksadesimal?">
          <p>4096 − 7 = 4089 = 1111 1111 1001, altså <strong>0xFF9</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 0x9A5 i 12 bit med fortegn?">
          <p>0x9A5 = 1001 1010 0101 = 2469 uten fortegn. Fortegnsbiten er 1, så verdien er 2469 − 4096 = <strong>−1627</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 100 + 50 med 8 bit to's komplement?">
          <p>0110 0100 + 0011 0010 = 1001 0110. Det er 150 uten fortegn, men −106 med fortegn, og 150 er utenfor området −128 til 127. Det er <strong>overflyt</strong>.</p>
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

// Oversikten for forelesningen: læringsmål, eksamen, pensum, øvinger, referansearket og hva som utsettes til forelesning 3.
export function OversiktF2() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen handler om hvordan ytelse måles, og om de første instruksjonene i RISC-V.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 1.3:</strong> kjøretid, gjennomstrømning, The Iron Law, og forbedring i prosent.</li>
        <li><strong>Tema 1.4:</strong> hvorfor prosessorer har flere kjerner, og Amdahls lov.</li>
        <li><strong>Tema 2.1:</strong> instruksjonssettet, designprinsippene 1 og 2, registre, feltene i en instruksjon, og adressen i lw og sw.</li>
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

      <h3>Eksamen og læringsmål</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Eksamensoppgaver (fra læringsutbyttedokumentet)</th></tr></thead>
        <tbody>
          <tr><td>T1.3 Ytelse</td><td>K26 oppgave 5.5. D24 oppgave 5.4.</td></tr>
          <tr><td>T1.4 Parallelle datamaskiner</td><td>Ingen spesielt relevante eksamensoppgaver.</td></tr>
          <tr><td>T2.1 Instruksjoner</td><td>K26 oppgave 1, D25 oppgave 1, K25 oppgave 1, D24 oppgave 1. Mange av disse bruker tabellen i oppgaven.</td></tr>
          <tr><td>T2.2 Heltall og logiske operasjoner</td><td>K26 oppgave 1, D25 oppgave 1.</td></tr>
        </tbody>
      </table>

      <Boks tittel="Delvis dekket i F2" variant="tips">
        <ul>
          <li>T2.1: instruksjonsformater og hvorfor de er definert slik, oversettelse fra assembly til maskinkode, og lagring av instruksjoner i minnet med kontrollflyt står i forelesning 3.</li>
          <li>Designprinsipp 3 står i forelesning 3, lysark 8.</li>
          <li>T2.2 er også oppført i ekstraforelesning 1 (E1). E1 repeterer punktene 1–4, og tar bitvis AND og OR i tema 2.</li>
        </ul>
      </Boks>

      <h3>Pensum</h3>
      <p>Pensum er Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>, 2. utgave, kapittel 1.1–1.13 og 2.1–2.12, samt øvingene og forelesningene (sensorveiledningen for D25). Læringsutbyttedokumentet viser at T1.3 dekkes av kapittel 1.6–1.9, T1.4 av kapittel 1.8 og 1.11, og T2.1 av kapittel 2.1–2.7.</p>

      <h3>Referansearket</h3>
      <p>Referansearket har registernavnene, pseudoinstruksjonene, instruksjonslisten med format, og bitposisjonene for hvert format. Det har ikke opcode-, funct3- eller funct7-verdier. De står i tabellen i oppgaven.</p>

      <h3>Øvinger</h3>
      <ul>
        <li><strong>Teoretisk øving 1</strong> har åtte oppgavetyper, blant annet om ytelse, CPI, speedup og vektet CPI.</li>
        <li><strong>Praktiske øvinger 2.10 og 2.11</strong> dekker T2.2.</li>
        <li><strong>Øvingsforelesning 1 og 2</strong> beskriver øvingssystemet og instruksjonstypene.</li>
      </ul>
    </div>
  );
}
