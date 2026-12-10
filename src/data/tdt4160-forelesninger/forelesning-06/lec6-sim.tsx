import { useState } from "react";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { INAKTIV_STIL, ROLLE_FOR } from "../shared/farger";
import { FeltBits, FigurDatasti, FigurTilstander } from "./lec6-visuelt";
import {
  DOUBLE, FORLOP, SINGLE, TILSTANDER, TILSTANDSNAVN, addisjonSteg, bitsFraFelt, brokTilBinaer, feltFraBits, klasse,
  multiplikasjonSteg, tidPerInstruksjon, tilFlyttall, verdi, cpi, fmaxGHz, enkeltsyklusLatens, flersyklusKlokke,
  type Felt, type Format, type InstruksjonsType, type Tapt,
} from "./lec6-logikk";

// Simuleringene i forelesning 6. Alle beregninger ligger i lec6-logikk.ts, og tegningene i lec6-visuelt.tsx.
// Hver simulering viser tallet på flere måter samtidig: desimal, binær, bitfelt og verdien som flyttallet har.

const KLASSE_TEKST = {
  null: "null",
  denormalisert: "denormalisert tall",
  normalt: "normalt tall",
  uendelig: "uendelig",
  NaN: "NaN (ikke et tall)",
} as const;

const TAPT_TEKST: Record<Tapt, string> = {
  ingen: "Ingenting ble kastet, så resultatet er eksakt.",
  "under halvparten": "Det som ble kastet var under halvparten av minste bit, så vi rundet ned.",
  halvveis: "Det som ble kastet var nøyaktig halvparten. Ved halvveis velges partall.",
  "over halvparten": "Det som ble kastet var over halvparten av minste bit, så vi rundet opp.",
};

function formatTall(x: number): string {
  if (Number.isNaN(x)) return "NaN";
  if (!Number.isFinite(x)) return x > 0 ? "uendelig" : "−uendelig";
  if (Object.is(x, -0)) return "−0";
  return x.toLocaleString("nb-NO", { maximumFractionDigits: 12 });
}

function lesTall(tekst: string): number | null {
  const t = tekst.trim().replace(",", ".");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

// Tallet med norsk desimalkomma. Feltet tar både punktum og komma.
function TallFelt({ navn, verdi, onEndre }: { navn: string; verdi: string; onEndre: (t: string) => void }) {
  return (
    <label className="t4160-sim-rad">
      <span className="t4160-sim-navn">{navn}</span>
      <input
        className="t4160-sim-tall"
        type="text"
        inputMode="decimal"
        value={verdi}
        onChange={e => onEndre(e.target.value)}
        aria-label={navn}
        style={{ width: 160, padding: "4px 8px", border: "1px solid var(--line)", borderRadius: 6, background: "var(--surface)", color: "var(--fg)" }}
      />
    </label>
  );
}

function FormatValg({ valgt, onEndre }: { valgt: Format; onEndre: (f: Format) => void }) {
  return (
    <div className="t4160-sim-knapper" role="group" aria-label="Flyttallsformat">
      {[SINGLE, DOUBLE].map(f => (
        <button key={f.navn} type="button" className={`t4160-knapp${valgt === f ? " is-aktiv" : ""}`} aria-pressed={valgt === f} onClick={() => onEndre(f)}>
          {f.navn}
        </button>
      ))}
    </div>
  );
}

// ---- Simulering 1: desimaltall til flyttall ----

export function SimKonvertering() {
  const [tekst, setTekst] = useState("18,5");
  const [format, setFormat] = useState<Format>(SINGLE);
  const tall = lesTall(tekst);

  if (tall === null || Number.isNaN(tall)) {
    return (
      <div className="t4160-sim">
        <div className="t4160-sim-kontroll">
          <TallFelt navn="Desimaltall" verdi={tekst} onEndre={setTekst} />
          <p className="t4160-sim-merk">Skriv et tall, for eksempel 18,5 eller −3,25.</p>
        </div>
      </div>
    );
  }

  const heltall = Math.floor(Math.abs(tall));
  const brok = Math.abs(tall) - heltall;
  const brokSteg = brokTilBinaer(brok, 12);
  const { felt, tapt } = tilFlyttall(tall, format);
  const k = klasse(felt, format);
  const heltallBits = heltall.toString(2);
  const bitsStreng = bitsFraFelt(felt, format).toString(2).padStart(1 + format.eksponentBit + format.fraksjonBit, "0");
  const verdiFlyttall = verdi(felt, format);

  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <TallFelt navn="Desimaltall" verdi={tekst} onEndre={setTekst} />
        <FormatValg valgt={format} onEndre={setFormat} />

        <div className="t4160-sim-utfall">
          <p><strong>1. Heltallsdelen:</strong> {heltall} = {heltallBits || "0"} binært.</p>
          <p><strong>2. Brøkdelen:</strong> {formatTall(brok)} gjentatt ganget med 2 gir {brokSteg.bits || "0"}.</p>
          <p><strong>3. Binært:</strong> {heltallBits || "0"},{brokSteg.bits || "0"}.</p>
          <p><strong>4. Normaliser:</strong> flytt kommaet til etter den første 1-en, og tell hvor mange plasser det ble.</p>
          <p><strong>5. Eksponent:</strong> bias {format.bias} legges til. Fraksjonen er resten etter den skjulte 1-en.</p>
        </div>

        <FeltBits x={felt} f={format} />

        <div className="t4160-sim-utfall">
          <p>Bitene: <code>{bitsStreng.slice(0, 1)} {bitsStreng.slice(1, 1 + format.eksponentBit)} {bitsStreng.slice(1 + format.eksponentBit)}</code></p>
          <p>Verdien flyttallet har: <strong>{formatTall(verdiFlyttall)}</strong> ({KLASSE_TEKST[k]}).</p>
          <p className="t4160-sim-merk">{TAPT_TEKST[tapt]}</p>
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 2: IEEE 754 for hvert bit ----

const FORHANDSVALG: { navn: string; tall: number | "uendelig" | "nan" | "denorm" }[] = [
  { navn: "18,5", tall: 18.5 },
  { navn: "−3,25", tall: -3.25 },
  { navn: "0,28125", tall: 0.28125 },
  { navn: "Uendelig", tall: "uendelig" },
  { navn: "NaN", tall: "nan" },
  { navn: "Denormalisert", tall: "denorm" },
];

function bitsFraValg(t: number | "uendelig" | "nan" | "denorm"): number {
  if (t === "uendelig") return 0x7f800000;
  if (t === "nan") return 0x7fc00000;
  if (t === "denorm") return 0x00000001;
  return Number(bitsFraFelt(tilFlyttall(t, SINGLE).felt, SINGLE));
}

export function SimIeee() {
  const [bits, setBits] = useState<number>(0x41940000);
  const felt: Felt = feltFraBits(BigInt(bits), SINGLE);
  const k = klasse(felt, SINGLE);
  const verdiFlyttall = verdi(felt, SINGLE);
  const hex = "0x" + bits.toString(16).toUpperCase().padStart(8, "0");
  const streng = bits.toString(2).padStart(32, "0");

  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Forhåndsvalg">
          {FORHANDSVALG.map(v => (
            <button key={v.navn} type="button" className="t4160-knapp" onClick={() => setBits(bitsFraValg(v.tall))}>{v.navn}</button>
          ))}
        </div>

        <div className="t4160-sim-bits" role="group" aria-label="32 bit, klikk for å endre">
          {streng.split("").map((b, i) => {
            const pos = 31 - i;
            const rolle = pos === 31 ? ROLLE_FOR.valg : pos >= 23 ? ROLLE_FOR.tilstand : ROLLE_FOR.verdi;
            return (
              <button
                key={i}
                type="button"
                className="t4160-chip"
                style={b === "1" ? brikkeStil(rolle) : INAKTIV_STIL}
                aria-label={`Bit ${pos}, verdi ${b}`}
                aria-pressed={b === "1"}
                onClick={() => setBits((bits ^ (1 << pos)) >>> 0)}
              >
                {b}
              </button>
            );
          })}
        </div>

        <FeltBits x={felt} f={SINGLE} />

        <div className="t4160-sim-utfall">
          <p>Hex: <code>{hex}</code>. Klasse: <strong>{KLASSE_TEKST[k]}</strong>.</p>
          <p>Verdi: <strong>{formatTall(verdiFlyttall)}</strong>.</p>
          {k === "normalt" && (
            <p className="t4160-sim-merk">
              Formel: (−1)<sup>{felt.s}</sup> · (1 + fraksjon) · 2<sup>{felt.eksp} − 127</sup> = (−1)<sup>{felt.s}</sup> · (1 + {(Number(felt.frac) / 2 ** 23).toString()}) · 2<sup>{felt.eksp - 127}</sup>
            </p>
          )}
          {k === "denormalisert" && <p className="t4160-sim-merk">Eksponenten er 0, så den skjulte 1-en er 0, og eksponenten regnes som 1 − 127.</p>}
          {k === "uendelig" && <p className="t4160-sim-merk">Eksponent er alle 1-ere og fraksjonen er 0.</p>}
          {k === "NaN" && <p className="t4160-sim-merk">Eksponent er alle 1-ere og fraksjonen er ikke 0.</p>}
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 3: addisjon og multiplikasjon ----

export function SimRegning() {
  const [a, setA] = useState("0,28125");
  const [b, setB] = useState("3");
  const [op, setOp] = useState<"+" | "·">("+");
  const ta = lesTall(a);
  const tb = lesTall(b);

  if (ta === null || tb === null || Number.isNaN(ta) || Number.isNaN(tb)) {
    return (
      <div className="t4160-sim">
        <div className="t4160-sim-kontroll">
          <TallFelt navn="Tall a" verdi={a} onEndre={setA} />
          <TallFelt navn="Tall b" verdi={b} onEndre={setB} />
          <p className="t4160-sim-merk">Skriv to tall for å se regningen.</p>
        </div>
      </div>
    );
  }

  const fa = tilFlyttall(ta, SINGLE).felt;
  const fb = tilFlyttall(tb, SINGLE).felt;

  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <TallFelt navn="Tall a" verdi={a} onEndre={setA} />
        <TallFelt navn="Tall b" verdi={b} onEndre={setB} />
        <div className="t4160-sim-knapper" role="group" aria-label="Operasjon">
          <button type="button" className={`t4160-knapp${op === "+" ? " is-aktiv" : ""}`} aria-pressed={op === "+"} onClick={() => setOp("+")}>a + b</button>
          <button type="button" className={`t4160-knapp${op === "·" ? " is-aktiv" : ""}`} aria-pressed={op === "·"} onClick={() => setOp("·")}>a · b</button>
        </div>

        {op === "+" ? (() => {
          const s = addisjonSteg(fa, fb, SINGLE);
          return (
            <div className="t4160-sim-utfall">
              <p><strong>1. Eksponentene:</strong> a har eksponent {s.eksponentA}, b har {s.eksponentB}.</p>
              <p><strong>2. Juster:</strong> {s.flyttes ? `den med lavest eksponent (${s.flyttes}) flyttes ${s.skift} plasser.` : "begge har samme eksponent, så ingenting må flyttes."}</p>
              <p><code>{s.justertA}</code> (a)</p>
              <p><code>{s.justertB}</code> (b)</p>
              <p><strong>3. Summen av significandene:</strong> <code>{s.sumBits}</code></p>
              <p><strong>4. Normaliser:</strong> {s.normalisering === 0 ? "ingen skift." : `${Math.abs(s.normalisering)} plass${Math.abs(s.normalisering) === 1 ? "" : "er"} mot ${s.normalisering > 0 ? "høyre" : "venstre"}.`}</p>
              <p><strong>5. Avrunding:</strong> {TAPT_TEKST[s.resultat.tapt]}</p>
              <p><strong>Resultat:</strong> <code>{formatTall(ta)} + {formatTall(tb)} = {formatTall(s.resultat.verdi)}</code></p>
              <FeltBits x={s.resultat.felt} f={SINGLE} />
            </div>
          );
        })() : (() => {
          const s = multiplikasjonSteg(fa, fb, SINGLE);
          return (
            <div className="t4160-sim-utfall">
              <p><strong>1. Eksponentene adderes:</strong> {s.eksponentA} + {s.eksponentB} = {s.eksponentSum}. Bias trekkes bare fra én gang.</p>
              <p><strong>2. Significandene multipliseres:</strong> <code>{s.produktBits}</code></p>
              <p><strong>3. Normaliser:</strong> {s.normaliseringsSkift === 0 ? "produktet er allerede 1,xxx, så ingen skift." : "produktet er 2 eller større, så det flyttes én plass."}</p>
              <p><strong>4. Avrunding:</strong> {TAPT_TEKST[s.resultat.tapt]}</p>
              <p><strong>Resultat:</strong> <code>{formatTall(ta)} · {formatTall(tb)} = {formatTall(s.resultat.verdi)}</code></p>
              <FeltBits x={s.resultat.felt} f={SINGLE} />
            </div>
          );
        })()}
      </div>
    </div>
  );
}

// ---- Simulering 4: flersykelprosessoren, én tilstand om gangen ----

const TYPER: { id: InstruksjonsType; navn: string }[] = [
  { id: "R", navn: "R-type (add, srl)" },
  { id: "lw", navn: "lw" },
  { id: "sw", navn: "sw" },
  { id: "beq", navn: "beq" },
];

export function SimFlersyklus() {
  const [type, setType] = useState<InstruksjonsType>("R");
  const [steg, setSteg] = useState(0);
  const forlop = FORLOP[type];
  const tilstand = forlop[steg];
  const navn = TILSTANDER[tilstand]?.navn ?? TILSTANDSNAVN[tilstand];
  const ord = TILSTANDER[tilstand]?.ord;

  function velg(t: InstruksjonsType) {
    setType(t);
    setSteg(0);
  }

  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Instruksjonstype">
          {TYPER.map(t => (
            <button key={t.id} type="button" className={`t4160-knapp${type === t.id ? " is-aktiv" : ""}`} aria-pressed={type === t.id} onClick={() => velg(t.id)}>{t.navn}</button>
          ))}
        </div>
        <div className="t4160-sim-knapper">
          <button type="button" className="t4160-knapp" disabled={steg === 0} onClick={() => setSteg(steg - 1)}>Forrige syklus</button>
          <button type="button" className="t4160-knapp" disabled={steg === forlop.length - 1} onClick={() => setSteg(steg + 1)}>Neste syklus</button>
          <button type="button" className="t4160-knapp" onClick={() => setSteg(0)}>Start på nytt</button>
        </div>
        <p className="t4160-sim-merk">Klokkesyklus {steg + 1} av {forlop.length}: tilstand {tilstand}, {navn}.</p>

        <FigurTilstander tilstand={tilstand} />
        <FigurDatasti tilstand={tilstand} />

        {ord ? (
          <table className="t4160-tabell">
            <thead><tr><th>Kontrollsignal</th><th>Verdi i tilstand {tilstand}</th></tr></thead>
            <tbody>
              {Object.entries(ord).map(([signal, v]) => (
                <tr key={signal}><td><code>{signal}</code></td><td><code>{String(v)}</code></td></tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="t4160-sim-merk">Kontrollordet for denne tilstanden vises ikke i denne forelesningen. Følg R-typen for å se hele kontrollordet.</p>
        )}
      </div>
    </div>
  );
}

// ---- Simulering 5: CPI og tid per instruksjon ----

const MIKSER: { navn: string; fordeling: Record<InstruksjonsType, number> }[] = [
  { navn: "Læreboken (20 % lw, 8 % sw, 62 % R, 10 % beq)", fordeling: { lw: 0.2, sw: 0.08, R: 0.62, beq: 0.1 } },
  { navn: "Bare R-type", fordeling: { lw: 0, sw: 0, R: 1, beq: 0 } },
  { navn: "Mye lw", fordeling: { lw: 0.5, sw: 0.1, R: 0.3, beq: 0.1 } },
];

export function SimYtelse() {
  const [valgt, setValgt] = useState(0);
  const m = MIKSER[valgt];
  const { enkelt, flersykel } = tidPerInstruksjon(m.fordeling);
  const cpiVerdi = cpi(m.fordeling);
  const enkeltSyklus = Math.max(...(Object.keys(m.fordeling) as InstruksjonsType[]).filter(t => m.fordeling[t] > 0).map(enkeltsyklusLatens));
  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Instruksjonsfordeling">
          {MIKSER.map((x, i) => (
            <button key={x.navn} type="button" className={`t4160-knapp${valgt === i ? " is-aktiv" : ""}`} aria-pressed={valgt === i} onClick={() => setValgt(i)}>{x.navn}</button>
          ))}
        </div>
        <table className="t4160-tabell">
          <thead><tr><th>Prosessor</th><th>Klokkeperiode</th><th>Sykler per instruksjon</th><th>Tid per instruksjon</th></tr></thead>
          <tbody>
            <tr><td>Enkeltsyklus</td><td>{enkeltSyklus} ps</td><td>1</td><td>{formatTall(enkelt)} ps</td></tr>
            <tr><td>Flersykel</td><td>{flersyklusKlokke()} ps</td><td>{formatTall(cpiVerdi)}</td><td>{formatTall(flersykel)} ps</td></tr>
          </tbody>
        </table>
        <p className="t4160-sim-merk">
          Maksfrekvens i enkeltsyklus: {fmaxGHz(enkeltSyklus).toFixed(2)} GHz (med 200 ps slack, som i forelesningen). Dette er en forenklet sammenligning uten overhead for registre og multipleksere.
        </p>
      </div>
    </div>
  );
}
