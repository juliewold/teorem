import { useState, type ReactNode } from "react";
import { Boks, KunnskapsTag, Svar } from "../shared/innhold";
import { EksamenSteg } from "../shared/eksamen";
import { Oppgavekort } from "../shared/oppgavekort";
import { ReferansekortKnapp } from "../shared/referansekort";
import { brikkeStil, ROLLE_FOR, type Rolle } from "../shared/farger";
import { ForelesningOversikt, type OversiktSeksjon } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import {
  FigurAmdahlOversikt,
  FigurBitOperasjonerOversikt,
  FigurFelterOversikt,
  FigurIronLawOversikt,
  FigurKjernerOversikt,
  FigurLwOversikt,
  FigurRegistreOversikt,
  FigurSammenhengF2,
  FigurTallOversikt,
  FigurToKomplementOversikt,
} from "./oversikt-figur";
import {
  FigurAmdahl,
  FigurAmdahlTak,
  FigurAmdahlTidslinje,
  FigurEnergi,
  FigurFortegnsutvidelse,
  FigurHexBit,
  FigurInstruksjonsfelt,
  FigurFraInstruksjonTilSekund,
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
  FigurTwosTrinn,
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
// Hvert tema følger samme rekkefølge som forelesning 1: figur først, kort tekst, metode, eksamensoppgaver og prøv selv.

const norsk = (n: number, desimaler = 4) => n.toLocaleString("nb-NO", { maximumFractionDigits: desimaler });

// Tallet som skrives i feltet. Komma og punktum er begge lov som desimaltegn.
function lesTall(tekst: string): number {
  if (tekst.trim() === "") return NaN;
  return Number(tekst.trim().replace(",", "."));
}

// Figur uten fast bildetekst. Bildeteksten brukes bare når figuren trenger en forklaring som ikke står i den.
function Figur({ children, tekst }: { children: ReactNode; tekst?: string }) {
  return (
    <figure className="t4160-figur-wrap">
      {children}
      {tekst && <figcaption>{tekst}</figcaption>}
    </figure>
  );
}

function Felt({ tittel, children }: { tittel: string; children: ReactNode }) {
  return <label>{tittel}{children}</label>;
}

// Resultatene vises som fargede brikker, i samme farger som figurene. Hver brikke har ett tall.
function Resultat({ brikker }: { brikker: Array<{ navn: string; verdi: string; rolle: Rolle }> }) {
  return (
    <div className="t4160-konverter-brikker">
      {brikker.map(b => (
        <div key={b.navn} className="t4160-konverter-brikke" style={brikkeStil(b.rolle)}>
          <span>{b.navn}</span>
          <strong>{b.verdi}</strong>
        </div>
      ))}
    </div>
  );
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
        <Felt tittel="Instruksjoner (I)">
          <input type="text" inputMode="decimal" value={instruksjoner} onChange={e => setInstruksjoner(e.target.value)} />
        </Felt>
        <Felt tittel="CPI">
          <input type="text" inputMode="decimal" value={cpi} onChange={e => setCpi(e.target.value)} />
        </Felt>
        <Felt tittel="Frekvens f (GHz)">
          <input type="text" inputMode="decimal" value={ghz} onChange={e => setGhz(e.target.value)} />
        </Felt>
      </div>
      {gyldig ? (
        <>
          <Resultat brikker={[
            { navn: "Klokkeperiode", verdi: `${norsk(klokkeperiodeSekund(f) * 1e12, 2)} ps`, rolle: ROLLE_FOR.tilstand },
            { navn: "Sykler", verdi: norsk(i * c, 0), rolle: ROLLE_FOR.valg },
            { navn: "Kjøretid", verdi: `${norsk(kjoretidSekund(i, c, f), 4)} s`, rolle: ROLLE_FOR.verdi },
          ]} />
          <p className="t4160-merk">T = I · CPI / f = {norsk(i, 0)} · {norsk(c)} / ({norsk(f)} · 10<sup>9</sup> Hz)</p>
        </>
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
        <>
          <Resultat brikker={[
            { navn: "Ny kjøretid", verdi: `${norsk(amdahlNyTid(t, a, s), 2)} s`, rolle: ROLLE_FOR.tilstand },
            { navn: "Speedup", verdi: norsk(amdahlSpeedup(a, s), 3), rolle: ROLLE_FOR.verdi },
            { navn: "Ytelsesforbedring", verdi: `${norsk((amdahlSpeedup(a, s) - 1) * 100, 1)} %`, rolle: ROLLE_FOR.valg },
          ]} />
          <p className="t4160-merk">Ny tid = T · (1 − f) + T · f / s</p>
        </>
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
        <Resultat brikker={[
          { navn: `Binært (${bits} bit)`, verdi: bitmonster.replace(/(.{4})(?=.)/g, "$1 "), rolle: ROLLE_FOR.verdi },
          { navn: "Heksadesimalt", verdi: `0x${bitsTilHex(bitmonster)}`, rolle: ROLLE_FOR.kilde },
        ]} />
      ) : (
        <p>{norsk(omfang.min, 0)} til {norsk(omfang.maks, 0)} får plass i {bits} bit. Velg flere bit, eller bruk et mindre tall.</p>
      )}

      <div className="t4160-konverter-felt" style={{ marginTop: 12 }}>
        <Felt tittel="Bitmønster (kun 0 og 1)">
          <input type="text" inputMode="numeric" value={mønster} onChange={e => setMønster(e.target.value.replace(/\s/g, ""))} />
        </Felt>
      </div>
      {mønsterGyldig ? (
        <Resultat brikker={[
          { navn: "Med fortegn", verdi: norsk(mønsterVerdi, 0), rolle: ROLLE_FOR.valg },
          { navn: "Uten fortegn", verdi: norsk(parseInt(mønster, 2), 0), rolle: ROLLE_FOR.kilde },
        ]} />
      ) : (
        <p>Skriv bare 0 og 1, for eksempel 11111011.</p>
      )}
    </div>
  );
}

// To's komplement steg for steg. Knappene står på samme sted hele tiden, også når en knapp er deaktivert.
const TWOS_TRINN = [
  "Skriv 5 med 8 bit: 0000 0101.",
  "Inverter alle bit: hver 0 blir 1, og hver 1 blir 0. Det gir 1111 1010.",
  "Legg til 1: 1111 1010 + 1 = 1111 1011, og det er −5.",
];

function TwosTrinn() {
  const [steg, setSteg] = useState(0);
  const siste = TWOS_TRINN.length - 1;
  return (
    <div className="t4160-sim">
      <FigurTwosTrinn steg={steg} />
      <p className="t4160-sim-linje t4160-trinn-tekst">{TWOS_TRINN[steg]}</p>
      <div className="t4160-sim-knapper">
        <button type="button" className="t4160-knapp" onClick={() => setSteg(0)} disabled={steg === 0}>Start på nytt</button>
        <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige</button>
        <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.min(siste, s + 1))} disabled={steg === siste}>Neste steg</button>
        <span className="t4160-merk">Steg {steg + 1}/{siste + 1}</span>
      </div>
    </div>
  );
}

// ---------- Hjelpere for temaene ----------

// Ett kort per begrep eller formel: nummer, tittel, og innhold under.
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
    <div className="t4160-rad">
      <Figur tekst={tekst}>{figur}</Figur>
      <div className="t4160-rad-tekst">{children}</div>
    </div>
  );
}

// Formelen står alene, med variablene under. Fargene er de samme som i figurene: I er instruksjoner, CPI er valg, og f og P er tilstand.
function Formel({ children }: { children: ReactNode }) {
  return <p className="t4160-formel">{children}</p>;
}

function Variabler({ liste }: { liste: Array<{ symbol: string; betydning: string; rolle: Rolle }> }) {
  return (
    <ul className="t4160-variabler">
      {liste.map(v => (
        <li key={v.symbol}>
          <span className="t4160-chip" style={brikkeStil(v.rolle)}>{v.symbol}</span>
          <span>{v.betydning}</span>
        </li>
      ))}
    </ul>
  );
}

// Utregning der hver linje er ett steg, og svaret står i en egen, uthevet rute.
function Regning({ linjer, svar }: { linjer: ReactNode[]; svar: ReactNode }) {
  return (
    <div className="t4160-regning">
      {linjer.map((linje, i) => <div key={i} className="t4160-regning-linje">{linje}</div>)}
      <div className="t4160-regning-svar">{svar}</div>
    </div>
  );
}

// ---------- Tema 1.3: Ytelse ----------

export function Tema13() {
  return (
    <div className="t4160-tema t4160-f2">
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

      <Kort nr={1} tittel="Kjøretid og gjennomstrømning">
        <Rad figur={<FigurKjoretidOgGjennomstromning />} tekst="Én kjerne gir kortest kjøretid per program. Fire kjerner gir flest ferdige programmer per sekund. Tallene er egne eksempler.">
          <p><strong>Kjøretid</strong> er tiden ett program bruker fra start til ferdig. Lavere er bedre.</p>
          <p><strong>Gjennomstrømning</strong> er hvor mange oppgaver som blir ferdige per tidsenhet. Høyere er bedre.</p>
          <p><strong>Velg metrikk etter oppgaven.</strong> Ett program: bruk kjøretid. Mange uavhengige oppgaver: bruk gjennomstrømning.</p>
        </Rad>
      </Kort>

      <Kort nr={2} tittel="Klokkefrekvens og klokkeperiode">
        <Rad figur={<FigurKlokke />} tekst="Klokkeperioden P er tiden mellom to like punkter. Frekvensen er 1 delt på perioden.">
          <p>Klokken gir et fast takt, og hvert takt er én <strong>klokkesyklus</strong>. Frekvensen f er antall takt per sekund. Klokkeperioden P er tiden for ett takt.</p>
          <Variabler liste={[
            { symbol: "f", betydning: "klokkefrekvens, i hertz (Hz). 1 GHz = 10⁹ Hz.", rolle: ROLLE_FOR.tilstand },
            { symbol: "P", betydning: "klokkeperiode, i sekunder per sykel.", rolle: ROLLE_FOR.tilstand },
          ]} />
          <Formel>P = 1 / f</Formel>
          <Regning
            linjer={[
              <span key="a">Oppgitt: f = 2 GHz = 2 · 10⁹ Hz.</span>,
              <span key="b">P = 1 / (2 · 10⁹ Hz) = 0,5 · 10⁻⁹ s</span>,
            ]}
            svar={<span>P = 0,5 ns</span>}
          />
        </Rad>
      </Kort>

      <Kort nr={3} tittel="Klokkesykler">
        <p>Et program bruker I instruksjoner. Hver instruksjon bruker i snitt CPI klokkesykler. Antall sykler blir derfor I · CPI.</p>
        <Variabler liste={[
          { symbol: "I", betydning: "antall instruksjoner i programmet (ingen enhet).", rolle: ROLLE_FOR.instruksjon },
          { symbol: "CPI", betydning: "klokkesykler per instruksjon, i snitt.", rolle: ROLLE_FOR.valg },
          { symbol: "sykler", betydning: "totalt antall klokkesykler (ingen enhet).", rolle: ROLLE_FOR.kilde },
        ]} />
        <Formel>sykler = I · CPI</Formel>
        <Regning
          linjer={[
            <span key="a">Oppgitt: I = 2 · 10⁹ og CPI = 1,5.</span>,
            <span key="b">sykler = 2 · 10⁹ instruksjoner · 1,5 sykler per instruksjon</span>,
            <span key="c">Enheten «instruksjoner» forkortes bort.</span>,
          ]}
          svar={<span>3 · 10⁹ sykler</span>}
        />
      </Kort>

      <Kort nr={4} tittel="CPI og IPC">
        <p><strong>CPI</strong> er sykler delt på instruksjoner, altså gjennomsnittet: hvor mange sykler en instruksjon bruker i snitt.</p>
        <p><strong>IPC</strong> er det motsatte: instruksjoner delt på sykler. IPC = 1 / CPI. Lav CPI er bra, og høy IPC er bra.</p>
        <Regning
          linjer={[
            <span key="a">Et program kjører 250 instruksjoner på 400 sykler.</span>,
            <span key="b">CPI = 400 sykler / 250 instruksjoner = 1,6 sykler per instruksjon</span>,
            <span key="c">IPC = 250 instruksjoner / 400 sykler = 0,625 instruksjoner per sykel</span>,
            <span key="d">Kontroll: 1 / 1,6 = 0,625.</span>,
          ]}
          svar={<span>CPI = 1,6 og IPC = 0,625</span>}
        />
      </Kort>

      <Kort nr={5} tittel="The Iron Law: kjøretid i sekunder">
        <Rad figur={<FigurFraInstruksjonTilSekund />} tekst="Tre tall ganges sammen. Enhetene forkortes bort, og det som er igjen, er sekunder.">
          <p>Vi vil finne kjøretiden T i sekunder. Iron Law sier at tiden er antall instruksjoner, ganget med CPI, ganget med klokkeperioden.</p>
        </Rad>
        <Variabler liste={[
          { symbol: "T", betydning: "kjøretid, i sekunder.", rolle: ROLLE_FOR.verdi },
          { symbol: "I", betydning: "antall instruksjoner.", rolle: ROLLE_FOR.instruksjon },
          { symbol: "CPI", betydning: "sykler per instruksjon, i snitt.", rolle: ROLLE_FOR.valg },
          { symbol: "P", betydning: "klokkeperiode, i sekunder per sykel. P = 1 / f.", rolle: ROLLE_FOR.tilstand },
        ]} />
        <Formel>T = I · CPI · P, der P = 1 / f</Formel>
        <Regning
          linjer={[
            <span key="a">Oppgitt: I = 2 · 10⁹, CPI = 1,5 og f = 2 GHz.</span>,
            <span key="b">Steg 1, klokkeperiode: P = 1 / (2 · 10⁹ Hz) = 0,5 · 10⁻⁹ s</span>,
            <span key="c">Steg 2, sykler: I · CPI = 2 · 10⁹ · 1,5 = 3 · 10⁹ sykler</span>,
            <span key="d">Steg 3, tid: 3 · 10⁹ sykler · 0,5 · 10⁻⁹ s per sykel = 1,5 s</span>,
          ]}
          svar={<span>T = 1,5 s</span>}
        />
        <p>Hver faktor virker på samme måte. Halver du én av dem, halveres T.</p>
        <YtelseKalkulator />
      </Kort>

      <Kort nr={6} tittel="Tre begreper som ser like ut">
        <p>Samme endring, fra u = 100 s til n = 80 s.</p>
        <Figur>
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
      </Kort>

      <Kort nr={7} tittel="Energi og effekt">
        <Rad figur={<FigurEnergi />} tekst="Begge maskinene bruker 12 J. Maskin A har lavere effekt over lengre tid, og maskin B har høyere effekt over kortere tid.">
          <p><strong>Energi</strong> E er effekt ganger tid. <strong>Effekt</strong> er hvor fort energien brukes, i watt (W). Enheter: 1 J = 1 W · s.</p>
          <p className="t4160-merk">Effekt skrives i ord her, fordi P står for klokkeperiode.</p>
        </Rad>
        <Formel>Energi = effekt · tid</Formel>
        <Regning
          linjer={[
            <span key="a">Maskin A: 2 W · 6 s = 12 J</span>,
            <span key="b">Maskin B: 3 W · 4 s = 12 J</span>,
          ]}
          svar={<span>Samme energi, men ulik effekt</span>}
        />
        <p>Effekten som går med når transistorene skifter, avhenger av kapasitans C (farad), spenning V (volt) og klokkefrekvens f (hertz).</p>
        <Formel>Effekt ∝ ½ · C · V² · f</Formel>
        <p>∝ betyr «er proporsjonal med». ½ er en fast konstant. Dobbel klokkefrekvens gir dobbel effekt, og dobbel spenning gir fire ganger så mye effekt.</p>
        <p><strong>Eksempel fra læreboken:</strong> C, V og f er alle 15 % lavere.</p>
        <Regning
          linjer={[
            <span key="a">Forholdet for C: 0,85</span>,
            <span key="b">Forholdet for V²: 0,85²</span>,
            <span key="c">Forholdet for f: 0,85</span>,
            <span key="d">Samlet: 0,85 · 0,85² · 0,85 = 0,85⁴ ≈ 0,52</span>,
          ]}
          svar={<span>Omtrent halvparten av effekten</span>}
        />
        <p>Lavere spenning gir mest, men det er vanskelig å gå lenger ned, fordi transistorene da begynner å lekke strøm.</p>
        <details className="t4160-utvid">
          <summary>Utvidelse: hva skjer med energien per program?</summary>
          <div className="t4160-utvid-innhold">
            <p>Et program bruker tiden t = I · CPI · P. Setter vi inn effekt = ½ · C · V² · f og P = 1 / f i energi = effekt · tid, faller f ut:</p>
            <p><strong>Energi = ½ · C · V² · I · CPI</strong></p>
            <p>Lavere klokkefrekvens gir lavere effekt, men lenger tid, og energien per program blir den samme. Lavere spenning reduserer energien per program.</p>
          </div>
        </details>
      </Kort>

      <Kort nr={8} tittel="Testprogramsamlinger">
        <p>Den viktigste ytelsesmålingen er kjøretiden til ekte programmer. En <strong>testprogramsamling</strong> er en samling representative programmer, som brukes til å sammenligne maskiner på samme grunnlag.</p>
      </Kort>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Kjøretid med The Iron Law" variant="tips">
          <ol>
            <li><strong>Hva spør oppgaven etter?</strong> Kjøretid T, CPI eller f.</li>
            <li><strong>Sykler:</strong> I · CPI.</li>
            <li><strong>Tid:</strong> T = (I · CPI) / f. Enheter: 1 GHz = 10⁹ Hz.</li>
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
        <Oppgavekort
          kilde="K26 oppgave 5.5: forslag til optimalisering"
          tittel="Optimalisering av samlebåndsprogram"
          oppgave={<p>Foreslå én optimalisering som reduserer kjøretiden. Begrunn den, og estimer den prosentvise ytelsesforbedringen. Oppgaven bruker samlebåndsprogrammet fra oppgave 5.1–5.4. Programmet tar 35 klokkesykler (oppgave 5.3).</p>}
          kunne={["Redusert kjøretid og økt ytelse er ikke det samme", "Forbedring = u / n − 1"]}
          losning={
            <EksamenSteg>
              <li><strong>Optimalisering:</strong> bytt rekkefølgen på de to add-instruksjonene i løkka, slik at vi unngår «load-use»-faren: en instruksjon må ikke bruke verdien fra lw rett etter at den er lastet. Det sparer 1 sykel i hver av de 4 iterasjonene, altså 4 sykler totalt.</li>
              <li><strong>Ny kjøretid:</strong> 35 − 4 = 31 sykler. Forbedring: 35 / 31 − 1 = <strong>12,9 %</strong>.</li>
              <li><strong>To uavhengige optimaliseringer:</strong> 4 sykler fra omorganiseringen og 3 sykler fra en komparator i ID gir 35 − 4 − 3 = 28 sykler. Forbedring: 35 / 28 − 1 = <strong>25,0 %</strong>.</li>
            </EksamenSteg>
          }
          svar={
            <>
              <p>Foreslå å bytte rekkefølgen på add-instruksjonene. Det sparer 4 sykler, og ytelsen øker med 12,9 %.</p>
              <p>Faglæreren påpeker at det er <strong>ikke det samme</strong> å redusere kjøretiden og å øke ytelsen.</p>
            </>
          }
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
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
        <Svar sporsmal="En maskin bruker effekt 4 W i 10 s. Hvor mye energi bruker den?">
          <p>Energi = 4 W · 10 s = <strong>40 J</strong>.</p>
        </Svar>
      </section>

      <section>
        <div className="t4160-husk">
          <div><strong>T = I · CPI · P</strong>, der P = 1 / f</div>
          <div>Redusert tid, speedup og prosentvis forbedring er tre ulike tall</div>
          <div>Energi = effekt · tid. Effekt ∝ C · V² · f</div>
        </div>
      </section>
    </div>
  );
}

// ---------- Tema 1.4: Parallelle datamaskiner og Amdahls lov ----------

export function Tema14() {
  return (
    <div className="t4160-tema t4160-f2">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="grunn" /> Hvorfor nesten alle datamaskiner i dag har flere prosessorkjerner.</li>
          <li><KunnskapsTag type="maa" /> Amdahls lov, og bruk av den til å regne ut speedup.</li>
        </ul>
        <p className="t4160-merk">Pensum: Patterson og Hennessy, kapittel 1.8 og 1.11. D24 oppgave 5.4 bruker Amdahls lov, men krever i tillegg hurtigbufferlatens fra forelesningen om hurtigbuffer.</p>
      </section>

      <Kort nr={1} tittel="Hvorfor flere kjerner?">
        <Rad figur={<FigurKjerner />} tekst="Fire oppgaver på 4 s hver tar 16 s på én kjerne, og 4 s når de kjører samtidig på fire kjerner.">
          <p>Ytelsen kommer nå fra parallellitet mellom tråder og programmer, ikke bare mellom instruksjoner.</p>
        </Rad>
      </Kort>

      <Kort nr={2} tittel="Amdahls lov: speedup for hele programmet">
        <p>Vi vil finne speedupen for hele programmet når bare én del av det blir raskere. Gevinsten er begrenset av den delen du ikke forbedrer.</p>
        <Variabler liste={[
          { symbol: "T", betydning: "opprinnelig kjøretid, i sekunder.", rolle: ROLLE_FOR.verdi },
          { symbol: "f", betydning: "andelen av T som forbedres, som brøk. 40 % skrives som 0,4.", rolle: ROLLE_FOR.tilstand },
          { symbol: "s", betydning: "forbedringsfaktoren for den delen. s = 4 betyr fire ganger så raskt.", rolle: ROLLE_FOR.valg },
          { symbol: "speedup", betydning: "T / ny tid. Et forhold uten enhet.", rolle: ROLLE_FOR.kilde },
        ]} />
        <Formel>speedup = 1 / ((1 − f) + f / s)</Formel>
        <Rad figur={<FigurAmdahlTidslinje />} tekst="Bare multiplikasjonen er forbedret, og den blir to ganger raskere. Den grå delen er uendret.">
          <p>Uendret del er 1 − f. Den forbedrede delen tar f / s av den gamle tiden.</p>
        </Rad>
        <Regning
          linjer={[
            <span key="a">Oppgitt: 40 % (f = 0,4) forbedres fire ganger (s = 4).</span>,
            <span key="b">Uendret del: 1 − 0,4 = 0,6 av T</span>,
            <span key="c">Forbedret del: 0,4 / 4 = 0,1 av T</span>,
            <span key="d">Ny tid: 0,6 + 0,1 = 0,7 av T</span>,
          ]}
          svar={<span>Speedup = 1 / 0,7 = 1,43, altså 43 % bedre</span>}
        />
      </Kort>

      <Kort nr={3} tittel="Hvilken del gir mest?">
        <p>Eksempel: programmet tar 100 s. Multiplikasjon tar 20 s, addisjon 30 s, lesing av inndata 1 s, og resten 49 s.</p>
        <Rad figur={<FigurAmdahl />}>
          <Regning
            linjer={[
              <span key="a">Multiplikasjon 2 ganger raskere: f = 0,2, s = 2</span>,
              <span key="b">Ny tid: 100 · 0,8 + 100 · 0,2 / 2 = 80 + 10 = 90 s</span>,
              <span key="c">Speedup: 100 / 90 = 1,11</span>,
            ]}
            svar={<span>11 % bedre</span>}
          />
          <Regning
            linjer={[
              <span key="a">Addisjon 2 ganger raskere: f = 0,3, s = 2</span>,
              <span key="b">Ny tid: 100 · 0,7 + 100 · 0,3 / 2 = 70 + 15 = 85 s</span>,
              <span key="c">Speedup: 100 / 85 = 1,18</span>,
            ]}
            svar={<span>18 % bedre</span>}
          />
          <Regning
            linjer={[
              <span key="a">Fjerner lesingen av inndata: 1 s borte</span>,
              <span key="b">Ny tid: 99 s, og speedup 100 / 99 = 1,01</span>,
            ]}
            svar={<span>1 % bedre</span>}
          />
        </Rad>
        <p><strong>Lærdommen:</strong> det som teller, er andelen f av totaltiden. Addisjonen er 30 % av tiden og multiplikasjonen 20 %, så å forbedre addisjonen gir mest.</p>
        <p className="t4160-merk">Prinsippet kalles «make the common case fast»: mål først, og optimaliser deretter det som tar mest tid.</p>
        <AmdahlKalkulator />
      </Kort>

      <Kort nr={4} tittel="Grensen: hvor mye kan du vinne?">
        <Rad figur={<FigurAmdahlTak />} tekst="Med 90 % forbedret blir speedupen aldri større enn 10, selv om s går mot uendelig.">
          <p>Den uforbedrede delen er 0,1 av T. Den blir aldri kortere, så ny tid er minst 0,1 · T.</p>
          <Regning
            linjer={[
              <span key="a">1 / ((1 − 0,9) + 0,9 / s)</span>,
              <span key="b">Når s går mot uendelig, går 0,9 / s mot 0.</span>,
              <span key="c">Speedup går mot 1 / 0,1 = 10.</span>,
            ]}
            svar={<span>Største speedup er 1 / (1 − f)</span>}
          />
        </Rad>
      </Kort>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Speedup med Amdahls lov" variant="tips">
          <ol>
            <li><strong>Hva er oppgitt?</strong> Andelen f som forbedres og forbedringsfaktoren s. Hvis den delen blir 0,52 ganger så lang, er s = 1 / 0,52.</li>
            <li><strong>Formel:</strong> speedup = 1 / ((1 − f) + f / s).</li>
            <li><strong>Svar med enhet.</strong> Speedup er et forhold, for eksempel 1,17. Forbedring i prosent er speedup − 1.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Illustrasjon</h3>
        <Oppgavekort
          kilde="Illustrasjon med egne tall"
          tittel="30 % av kjøretiden blir to ganger raskere"
          type="illustrasjon"
          oppgave={<p>Hva er speedupen, og hva er forbedringen i prosent?</p>}
          kunne={["Amdahls lov med f og s", "Forbedring = speedup − 1"]}
          losning={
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
        <h3>Prøv selv</h3>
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
        <div className="t4160-husk">
          <div>Prosessorer har flere kjerner, fordi parallellitet mellom tråder og programmer gir mest i dag</div>
          <div>Amdahls lov: speedup = 1 / ((1 − f) + f / s)</div>
          <div>Den delen som ikke forbedres, begrenser hvor mye du kan vinne</div>
        </div>
      </section>
    </div>
  );
}

// ---------- Tema 2.1: Instruksjonssett og RISC-V ----------

export function Tema21() {
  return (
    <div className="t4160-tema t4160-f2">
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

      <Kort nr={1} tittel="Instruksjonssettet">
        <Rad figur={<FigurRegistre />} tekst="add x11, x13, x14: verdiene i x13 og x14 legges sammen, og summen skrives til x11.">
          <p>Instruksjonssettet (ISA) er grensesnittet mellom programvare og maskinvare. Vi bruker <strong>RISC-V</strong>, som er en åpen standard.</p>
          <p>En aritmetisk instruksjon har én operasjon og tre operander.</p>
        </Rad>
      </Kort>

      <Kort nr={2} tittel="Fra uttrykk til assembly">
        <Rad figur={<FigurUttrykkTre />} tekst="f = (g + h) − (i + j). Den innerste delen blir først, og resultatet bruker sub.">
          <Boks tittel="Metode: oversett f = (g + h) − (i + j)" variant="tips">
            <ol>
              <li><strong>Velg registre</strong> for g, h, i, j og f. Registervalget er fritt, så lenge hver variabel har sitt eget.</li>
              <li><strong>Delregninger:</strong> <code>add x5, x11, x12</code> gir x5 = g + h. <code>add x6, x13, x14</code> gir x6 = i + j.</li>
              <li><strong>Resultatet:</strong> <code>sub x10, x5, x6</code> gir f.</li>
            </ol>
          </Boks>
        </Rad>
      </Kort>

      <Kort nr={3} tittel="To designprinsipp">
        <div className="t4160-begrep-rad">
          <div className="t4160-begrep">
            <strong>1. Regelmessighet forenkler</strong>
            <p>Alle aritmetiske instruksjoner har samme form: én operasjon og tre operander.</p>
          </div>
          <div className="t4160-begrep">
            <strong>2. Mindre er raskere</strong>
            <p>32 registre, x0 til x31, og hvert er 32 bit. Konstanter står i instruksjonen som en <strong>immediate</strong>, for eksempel i <code>addi</code>.</p>
          </div>
        </div>
        <p>Designprinsipp 3, kompromisset med flere instruksjonsformater, står i forelesning 3.</p>
      </Kort>

      <Kort nr={4} tittel="Feltene i en instruksjon">
        <p>En instruksjon er et 32-bit tall. Hvert felt har sin plass, og fargene er de samme i alle figurene i faget.</p>
        <Figur tekst="add x11, x13, x14 delt i felt. rd er turkis, rs1 grønn, rs2 rosa, og opcode står alltid nederst.">
          <FigurInstruksjonsfelt />
        </Figur>
        <Rad figur={<FigurRefKortRFormat />} tekst="R-format på referansekortet. Feltene er de samme som i figuren over.">
          <ReferansekortKnapp sted="bit-diagrammet for R-format, som viser bit 31–25 til 6–0" />
        </Rad>
        <Boks tittel="Metode: binære feltverdier for add x1, x2, x3" variant="tips">
          <ol>
            <li>Finn registernummeret: x1 er 1, x2 er 2, x3 er 3.</li>
            <li>Skriv hvert nummer som et 5-bit binært tall: rs1 = x2 = <code>00010</code>, rs2 = x3 = <code>00011</code>, rd = x1 = <code>00001</code>.</li>
            <li>Skriv alle bitene, også nullene foran.</li>
          </ol>
        </Boks>
      </Kort>

      <Kort nr={5} tittel="Minne og adresser">
        <p>Minnet er byte-adresserbart, og et 32-bit ord er fire byte. Neste ord ligger fire adresser lenger fram.</p>
        <Rad figur={<FigurOrdIMinnet />} tekst="Et 32-bit ord i minnet består av fire byte. Adressen til neste ord er fire høyere.">
          <p>Hvert ord tar fire adresser.</p>
        </Rad>
        <Rad figur={<FigurLwAdresse />} tekst="Adressen i lw x9, 8(x14): verdien i x14 pluss 8.">
          <Boks tittel="Metode: adressen i lw og sw" variant="tips">
            <ol>
              <li>Finn basisregisteret, og verdien i det. Legg til offset (tallet foran parentesen).</li>
              <li>For <code>lw x9, 8(x14)</code> med x14 = 0x10000000 er adressen 0x10000008.</li>
            </ol>
          </Boks>
        </Rad>
      </Kort>

      <section>
        <h3>Eksamensoppgave</h3>
        <Oppgavekort
          kilde="D24 oppgave 1.3: adressen i lw"
          tittel="Adressen i lw"
          oppgave={<>
            <p>Hvordan regner lw x7, 8(x6) ut adressen som skal lastes fra minnet?</p>
            <p className="t4160-merk">Formatet for lw står i instruksjonslisten på referansekortet.</p>
          </>}
          kunne={["Adressen er basisregisteret pluss offset"]}
          losning={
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
        <h3>Prøv selv</h3>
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
        <div className="t4160-husk">
          <div>Et uttrykk blir til instruksjoner med én operasjon og tre operander</div>
          <div>Adressen i lw og sw er basisregisteret pluss offset</div>
          <div>Formatet finner du på referansekortet. Opcode og funct-verdiene finner du i oppgaven</div>
        </div>
      </section>

      <Boks tittel="Avvik i eksamenstabellen: sub" variant="ikke-pensum">
        <p>Tabellen i K25 og K26 oppgir funct7 = 0110000 for <code>sub</code>. RISC-V-standarden har 0100000, som er samme verdi som for <code>sra</code>.</p>
        <p>Når tabellen står i oppgaven, bruker du den som den er gitt, og skriver det du bruker. Merk avviket i besvarelsen.</p>
      </Boks>

      <Boks tittel="Står i forelesning 3" variant="tips">
        <p>Instruksjonsformatene, oversettelse fra assembly til maskinkode, og hvordan instruksjoner lagres i minnet og brukes til kontrollflyt.</p>
      </Boks>
    </div>
  );
}

// ---------- Tema 2.2: Heltall og logiske operasjoner ----------

export function Tema22() {
  return (
    <div className="t4160-tema t4160-f2">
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

      <Kort nr={1} tittel="Binært og heksadesimalt">
        <Rad figur={<FigurHexBit />} tekst="0x7FB er 0111 1111 1011 i binær. Gruppér bitene i fire, fra høyre.">
          <p>Hvert heksasiffer tilsvarer fire bit.</p>
        </Rad>
        <Svar sporsmal="Heksadesimal tabell (0–F)">
          <HexTabell />
        </Svar>
      </Kort>

      <Kort nr={2} tittel="To's komplement">
        <p>Med n bit kan du representere tallene fra −2<sup>n−1</sup> til 2<sup>n−1</sup> − 1. For 8 bit er det −128 til 127. Den mest signifikante biten er <strong>fortegnsbiten</strong>. Den er 1 for negative tall.</p>
        <Rad figur={<FigurPlassverdi />} tekst="Plassverdier i binær. 01011010 er 90.">
          <p>Hver bit har en plassverdi, og verdien er summen av plassverdiene der biten er 1.</p>
        </Rad>
        <Rad figur={<FigurTwosComplement />} tekst="Åtte bit med to's komplement. Vektene står over hver bit. 00000101 er 5, og 11111011 er −5.">
          <Boks tittel="Metode: fra desimal til to's komplement" variant="tips">
            <ol>
              <li>Skriv |verdien| som n-bit binært tall, og inverter alle bit.</li>
              <li>Legg til 1. For −5 i 8 bit: 0000 0101 → 1111 1010 → 1111 1011, som er 0xFB.</li>
            </ol>
            <p>Fra bitmønster til desimal: er fortegnsbiten 1, regner du verdien uten fortegn og trekker fra 2<sup>n</sup>. For 1111 1011: 251 − 256 = −5.</p>
          </Boks>
        </Rad>
        <TwosTrinn />
        <TallKalkulator />
      </Kort>

      <Kort nr={3} tittel="Fortegnsutvidelse og overflyt">
        <p>Når du utvider et tall med fortegn til flere bit, kopierer du fortegnsbiten til venstre. Verdien endrer seg ikke.</p>
        <p>Hvorfor? Fortegnsbiten har vekt −2<sup>n−1</sup> i n bit. I n + 1 bit har den vekten −2<sup>n</sup>, og den gamle posisjonen får vekt +2<sup>n−1</sup>. Når fortegnsbiten brukes to ganger, blir summen −2<sup>n</sup> + 2<sup>n−1</sup> = −2<sup>n−1</sup>, altså samme verdi.</p>
        <Rad figur={<FigurFortegnsutvidelse />} tekst="Fortegnsbiten kopieres til venstre. Verdien er −5 både i 8 og 12 bit.">
          <p>Eksempel: 11111011 er −5 i 8 bit. Kopier fortegnsbiten fire ganger, så blir det 1111 1111 1011 i 12 bit, og verdien er fortsatt −5.</p>
        </Rad>
        <p>Ved addisjon av to tall med samme fortegn oppstår overflyt når resultatet får motsatt fortegn. Tall med ulikt fortegn kan ikke gi overflyt ved addisjon. For 8 bit med fortegn gir 127 + 1 resultatet −128.</p>
        <Rad figur={<FigurOverflyt />} tekst="Overflyt med 8 bit og fortegn. 127 + 1 blir −128.">
          <p>Overflyt betyr at resultatet ikke får plass i antall bit du har.</p>
        </Rad>
      </Kort>

      <Kort nr={4} tittel="Skift">
        <p>Venstreskift med én plass er det samme som å gange med 2. Ved høyreskift setter logisk skift nye bit til 0. Aritmetisk skift kopierer fortegnsbiten.</p>
        <Rad figur={<FigurSkift />} tekst="1111 0000 er −16 med fortegn. Logisk skift gir 0011 1100, og aritmetisk gir 1111 1100.">
          <p>Logisk skift brukes for tall uten fortegn. Aritmetisk skift brukes for tall med fortegn.</p>
        </Rad>
      </Kort>

      <section>
        <h3>Eksamensoppgaver</h3>
        <Oppgavekort
          kilde="K26 oppgave 1.2 og 1.3: 0xFF6A0293"
          tittel="Instruksjonen 0xFF6A0293"
          oppgave={<p>Instruksjonen 0xFF6A0293 er gitt i hex. Angi feltene i binær, og skriv instruksjonen i assembly. Felt som ikke brukes, skrives «IB».</p>}
          kunne={["Gjøre om hvert heksasiffer til fire bit", "Lese feltene fra bit 31 til 0", "Felt som ikke brukes (rs2 her), skrives «IB»"]}
          losning={
            <EksamenSteg>
              <li><strong>Binært:</strong> 1111 1111 0110 1010 0000 0010 1001 0011.</li>
              <li><strong>Opcode</strong> er bit 6–0: 0010011. Det er I-type aritmetikk. <strong>Funct3</strong> er bit 14–12: 000, og det er addi.</li>
              <li><strong>rd</strong> er bit 11–7: 00101 = x5. <strong>rs1</strong> er bit 19–15: 10100 = x20. <strong>rs2</strong> er ikke brukt, og skrives «IB».</li>
              <li><strong>Immediate</strong> er bit 31–20: 1111 1111 0110, som er −10.</li>
            </EksamenSteg>
          }
          svar={<p>Instruksjonen er <code>addi x5, x20, -10</code>.</p>}
        />
        <Oppgavekort
          kilde="D25 oppgave 1.2: andi x5, x4, 0x7fb"
          tittel="andi med heksadesimal konstant"
          oppgave={<p>Angi maskinkode for instruksjonen andi x5, x4, 0x7fb.</p>}
          kunne={["Heks til binær, med fire bit per siffer", "Funct3 for andi er 111"]}
          losning={
            <EksamenSteg>
              <li><strong>Immediate:</strong> 0x7 = 0111, 0xF = 1111 og 0xB = 1011. Det gir 0111 1111 1011, som er 2043.</li>
              <li><strong>rs1 = x4</strong> er 00100, og <strong>rd = x5</strong> er 00101.</li>
            </EksamenSteg>
          }
          svar={<p>Immediate er 0111 1111 1011, rs1 er 00100, rd er 00101, og funct3 er 111.</p>}
        />
        <Oppgavekort
          kilde="D25 oppgave 1.3: sw x30, −16(x14)"
          tittel="sw med negativ offset"
          oppgave={<p>Angi maskinkode for instruksjonen sw x30, −16(x14). Kontroller immediate-feltet for −16 i 12 bit.</p>}
          kunne={["Negative tall i to's komplement", "Kontrollere svaret ved å regne tilbake"]}
          losning={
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
        <h3>Prøv selv</h3>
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
        <div className="t4160-husk">
          <div>Hex: fire bit per siffer. Desimal med fortegn: to's komplement</div>
          <div>Negativt tall: skriv |verdien|, inverter, og legg til 1</div>
          <div>Fortegnsutvidelse kopierer fortegnsbiten, og verdien er den samme</div>
        </div>
      </section>

      <Boks tittel="Videre i ekstraforelesning 1" variant="tips">
        <p>Ekstraforelesning 1 repeterer T2.2 og tar bitvis AND og OR.</p>
      </Boks>
    </div>
  );
}

// Introduksjonen til hele forelesningen. Den forklarer begrepene før de brukes, og sier hvordan forelesningen bygger på forelesning 1.
const INTRO_F2 = (
  <>
    <p>Et program er en liste med instruksjoner. En <strong>instruksjon</strong> er én operasjon, for eksempel å legge sammen to tall. Denne forelesningen svarer på tre spørsmål: hvor lang tid et program bruker, hvordan vi kan gjøre det raskere, og hvordan instruksjonene og tallene ser ut for maskinen.</p>
    <p><strong>Hvorfor er det viktig?</strong> Før du kan gjøre et program raskere, må du vite hva som tar tid. Alt maskinen lagrer og regner med, er binære tall, altså tall som bare består av 0 og 1.</p>
    <p><strong>Hva bygger den på?</strong> Forelesning 1 viste at datamaskinen henter instruksjoner fra minnet og utfører dem. Nå ser vi på hva som bestemmer hvor raskt det skjer.</p>
  </>
);

// En introduksjon til hvert tema, i forelesningens rekkefølge. Den detaljerte gjennomgangen kommer etter lenken.
const OVERSIKT_SEKSJONER_F2: OversiktSeksjon[] = [
  {
    id: 1,
    label: "1.3",
    title: "Ytelse",
    children: (
      <>
        <p><strong>Ytelse</strong> er hvor raskt datamaskinen gjør en oppgave. Vi måler det på to måter:</p>
        <ul>
          <li><strong>Kjøretid</strong> er tiden ett program bruker fra start til slutt. Lavere er bedre.</li>
          <li><strong>Gjennomstrømning</strong> er hvor mye arbeid som blir ferdig per tidsenhet, for eksempel antall programmer per time. Høyere er bedre.</li>
        </ul>
        <p>Gjennomstrømning kan øke uten at ett program blir raskere, for eksempel når flere programmer kjører samtidig. Derfor må vi velge mål etter oppgaven. For å sammenligne maskiner bruker vi en <strong>testprogramsamling</strong> (benchmark). Det er et sett programmer som kjøres likt på alle maskinene, og de bør ligne den vanlige bruken av maskinen.</p>
        <p>Kjøretiden kan vi regne ut med <strong>The Iron Law</strong>:</p>
        <FigurIronLawOversikt />
        <ul>
          <li><strong>I</strong> er antall instruksjoner i programmet. Det bestemmes av programmet og av kompilatoren, som oversetter det til instruksjoner.</li>
          <li><strong>CPI</strong> er gjennomsnittlig antall klokkesykler per instruksjon. Det bestemmes av hvordan prosessoren er bygget. Det omvendte, 1/CPI, kalles IPC (instruksjoner per sykel).</li>
          <li><strong>P</strong> er tiden for én klokkesyklus. Klokka styrer prosessoren, og hver klokkesyklus er ett tikk i klokka. Klokkefrekvensen f er antall sykler per sekund, og P = 1 / f. 2 GHz betyr 2 milliarder sykler per sekund, så P = 0,5 ns.</li>
        </ul>
        <p>Hvis CPI halveres og alt annet er likt, halveres kjøretiden: 1,5 s blir 0,75 s. Høyere klokkefrekvens er heller ikke gratis. Effektforbruket er proporsjonalt med ½ · C · V² · f, der C er kapasitans, V er spenningen og f er klokkefrekvensen. Det er en av grunnene til at dagens prosessorer har flere kjerner i stedet for høyere klokkefrekvens. Det tar vi i neste tema.</p>
      </>
    ),
  },
  {
    id: 2,
    label: "1.4",
    title: "Parallelle datamaskiner og Amdahls lov",
    children: (
      <>
        <p>En <strong>prosessorkjerne</strong> er en egen del av prosessoren som kan utføre et program. En prosessor med fire kjerner kan kjøre fire oppgaver samtidig. Å dele opp et program slik at delene kan kjøres samtidig, kalles <strong>parallellisering</strong>.</p>
        <FigurKjernerOversikt />
        <p>Flere kjerner kan gjøre programmer raskere, men ikke alt kan parallelliseres. Den delen som må kjøres i rekkefølge (den <strong>serielle</strong> delen), blir ikke raskere. Gevinsten av en forbedring er alltid begrenset av den delen du ikke forbedrer. <strong>Amdahls lov</strong> viser hvor mye hele programmet blir raskere når en del av det forbedres. <strong>Speedup</strong> er hvor mange ganger raskere programmet blir:</p>
        <p className="t4160-ov-formel">Speedup = 1 / ((1 − f) + f / s)</p>
        <ul>
          <li><strong>f</strong> er andelen av kjøretiden som kan forbedres.</li>
          <li><strong>s</strong> er hvor mange ganger den delen blir raskere, for eksempel antall kjerner.</li>
        </ul>
        <FigurAmdahlOversikt />
        <p>Med fire kjerner blir ikke programmet fire ganger raskere. Her er f = 0,8 og s = 4, så speedupen er 1 / (0,2 + 0,8 / 4) = 2,5. Selv med uendelig mange kjerner er speedupen høyst 1 / (1 − f) = 5. Jo større den serielle delen er, desto mindre gir flere kjerner.</p>
      </>
    ),
  },
  {
    id: 3,
    label: "2.1",
    title: "Instruksjonssett og RISC-V",
    children: (
      <>
        <p>Alle instruksjonene en prosessor forstår, utgjør et <strong>instruksjonssett</strong>. <strong>RISC-V</strong> er et åpent instruksjonssett med enkle, like instruksjoner. Det er det vi bruker i faget.</p>
        <p>Instruksjonene jobber mest med <strong>registre</strong>. Et register er en liten og rask lagringsplass inne i prosessoren. RISC-V har 32 registre på 32 bit, fra x0 til x31.</p>
        <FigurRegistreOversikt />
        <p>Formatet er <code>add rd, rs1, rs2</code>: én operasjon og tre registre. <strong>rd</strong> er registeret resultatet skrives til. <strong>rs1</strong> og <strong>rs2</strong> er registrene som leses.</p>
        <p>Hver instruksjon er 32 bit. Hvert felt har en fast plass, så maskinen kan lese instruksjonen med én gang. <code>opcode</code> sier hvilken type operasjon det er. <code>funct3</code> og <code>funct7</code> velger den nøyaktige operasjonen.</p>
        <FigurFelterOversikt />
        <p>Registrene er få, så data som ikke trengs akkurat nå, ligger i <strong>minnet</strong>. Et <strong>ord</strong> er 32 bit, altså fire byte. <strong>lw</strong> (load word) henter et ord fra minnet til et register, og <strong>sw</strong> (store word) skriver et register til minnet. Adressen er innholdet i et register pluss en konstant. Adresser skrives ofte med 0x foran, som betyr heksadesimalt (se 2.2).</p>
        <FigurLwOversikt />
        <p>Designprinsippene for instruksjonssettet gir enkle og raske instruksjoner:</p>
        <ul>
          <li><strong>Regelmessighet forenkler:</strong> like instruksjoner har lik oppbygning, og det gjør dem enklere å bygge og bruke.</li>
          <li><strong>Mindre er raskere:</strong> få registre er raskere å bruke enn mange, fordi det tar kortere tid å lese dem.</li>
        </ul>
        <p>Det tredje designprinsippet, gode løsninger krever gode kompromisser, står i forelesning 3.</p>
        <p>Et høynivåspråk som C oversettes av en kompilator til <strong>assembly</strong>. Assembly er en tekstlig form for instruksjonene, der hver linje normalt er én instruksjon. Assembly oversettes videre til <strong>maskinkode</strong>, som er tallene maskinen faktisk leser.</p>
      </>
    ),
  },
  {
    id: 4,
    label: "2.2",
    title: "Heltall og logiske operasjoner",
    children: (
      <>
        <p>Datamaskinen lagrer alt som <strong>bit</strong>, og en bit er enten 0 eller 1. Grunntallet forteller hvor mange sifre systemet bruker. Et <strong>binært</strong> tall har grunntall 2, og hver plass er en potens av 2. Plassene telles fra høyre, og den første plassen er 2⁰ = 1. Et <strong>heksadesimalt</strong> tall har grunntall 16. Det bruker sifrene 0–9 og A–F, og fire bit er ett heksadesimalt siffer.</p>
        <FigurTallOversikt />
        <p>Negative tall skrives i <strong>to's komplement</strong>. Den første biten til venstre er <strong>fortegnsbiten</strong>, og den har negativ verdi. For å finne −5 med 8 bit skriver vi 5 som 0000 0101, snur alle bitene til 1111 1010, og legger til 1. Da får vi 1111 1011.</p>
        <FigurToKomplementOversikt />
        <p><strong>Fortegnsutvidelse</strong> betyr at fortegnsbiten kopieres til venstre når vi går til flere bit. Verdien endres ikke. <strong>Overflyt</strong> oppstår når resultatet ikke får plass i antall bit vi har. Med 8 bit kan vi vise −128 til 127, så 100 + 50 gir et feil svar.</p>
        <p>Logiske operasjoner virker bit for bit. <strong>AND</strong> gir 1 bare der begge bitene er 1. Vi bruker det til å velge ut bit med en <strong>maske</strong>, som er et tallmønster for hvilke bit vi vil beholde. <strong>OR</strong> gir 1 der minst én av bitene er 1, og vi bruker det til å sette bit til 1. <strong>Skift</strong> flytter bitene, og ett skift til venstre gir det dobbelte av tallet. Ved skift til høyre må vi velge hva som kommer inn til venstre. Logisk skift setter 0, mens aritmetisk skift kopierer fortegnsbiten, slik at negative tall forblir negative.</p>
        <FigurBitOperasjonerOversikt />
      </>
    ),
  },
];

// Oversikten for forelesningen: introduksjon, en pedagogisk introduksjon til hvert tema, en avsluttende figur,
// og sammenleggbare seksjoner for læringsmål, pensum, referansekort, eksamensoppgaver, øvinger og kunnskapstyper.
export function OversiktF2() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f2`}
      intro={INTRO_F2}
      seksjoner={OVERSIKT_SEKSJONER_F2}
      avslutning={<FigurSammenhengF2 />}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f2}
      supplerende={[
        {
          tittel: "Pensum",
          children: (
            <p>Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>. Læringsutbyttet peker til kapittel 1.6–1.9 for T1.3, kapittel 1.8 og 1.11 for T1.4, og kapittel 2.1–2.7 for T2.1. Lysarkene for tema 2.2 viser til kapittel 2.4 og 2.6.</p>
          ),
        },
        {
          tittel: "Referansekort",
          children: (
            <>
              <p>Referansekortet viser registernavnene, pseudoinstruksjonene, instruksjonslisten med format, og bitposisjonene i hvert format. Det har ikke verdiene for opcode, funct3 og funct7.</p>
              <ReferansekortKnapp />
            </>
          ),
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T1.3:</strong> K26 oppgave 5.5 og D24 oppgave 5.4. Begge handler om å analysere ytelsesforbedring.</li>
              <li><strong>T1.4:</strong> ingen spesielt relevante eksamensoppgaver.</li>
              <li><strong>T2.1:</strong> K26 oppgave 1, D25 oppgave 1, K25 oppgave 1, D24 oppgave 1, K24 oppgave 1 og D22 oppgave 11. D22 bruker et annet instruksjonssett, men oppgavetypen er relevant.</li>
              <li><strong>T2.2:</strong> K26 oppgave 1 og D25 oppgave 1.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoretisk øving 1</strong> (T1.3) har åtte oppgaver om hvor mye raskere en maskin er, CPI, klokkeperiode og The Iron Law. Den rettes automatisk, og du må ha alle riktige.</li>
              <li><strong>Oppgaver i boka:</strong> 1.6, 1.7 og 1.9 for T1.3, 1.10 og 1.16 for T1.4, 2.1–2.4, 2.12 og 2.13 for T2.1, og 2.10 og 2.11 for T2.2.</li>
              <li><strong>Praktiske øvinger</strong> dekker T2.1 og T2.2. Der skriver dere RISC-V-assembly i Ripes.</li>
              <li><strong>Øvingsforelesning 1</strong> går gjennom øvingssystemet og bruk av Ripes. <strong>Øvingsforelesning 2</strong> går gjennom instruksjonstypene i RISC-V: beregning, minne og kontrollflyt.</li>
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
