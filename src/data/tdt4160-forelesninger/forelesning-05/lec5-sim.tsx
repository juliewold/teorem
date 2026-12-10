import { useState } from "react";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { ROLLE_FOR } from "../shared/farger";
import { FigurAluKontroll, FigurEnBitAlu } from "./lec5-visuelt";
import { addBits, enBitAlu, medFortegn, multiplikasjonsSteg, tilBitsMsf, type Bit } from "./lec5-logikk";

// Simuleringene i forelesning 5. Hver simulering viser krets, bitverdier, kontrollsignaler og resultat samtidig.
// Bitene klikkes direkte. Alle beregninger ligger i lec5-logikk.ts, og tegningene i lec5-visuelt.tsx.

function heks(n: number, bredde: number) {
  return "0x" + n.toString(16).toUpperCase().padStart(Math.ceil(bredde / 4), "0");
}

// Bitknapper for et tall. Klikk bytter bit. Mest signifikant bit er først.
function BitKnapper({ navn, verdi, bredde, rolle, onEndre }: { navn: string; verdi: number; bredde: number; rolle: string; onEndre: (nytt: number) => void }) {
  const bits = tilBitsMsf(verdi, bredde);
  return (
    <div className="t4160-sim-rad">
      <span className="t4160-sim-navn">{navn}</span>
      <div className="t4160-sim-bits">
        {bits.map((b, i) => {
          const pos = bredde - 1 - i;
          return (
            <button
              key={i}
              type="button"
              className="t4160-chip"
              style={b === 1 ? brikkeStil(rolle) : { background: "var(--surface)", color: "var(--muted)", border: "1px solid var(--line)" }}
              aria-label={`${navn}, bit ${pos}, verdi ${b}`}
              aria-pressed={b === 1}
              onClick={() => onEndre(verdi ^ (1 << pos))}
            >
              {b}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---- Simulering 1: 1-bit ALU ----

export function SimEnBitAlu() {
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);
  const [cin, setCin] = useState<Bit>(0);
  const [binvert, setBinvert] = useState<Bit>(0);
  const [op, setOp] = useState<0 | 1 | 2>(2);
  const s = enBitAlu(a, b, cin, binvert, op);
  const valg = ["AND", "OR", "add"] as const;
  return (
    <div className="t4160-sim">
      <FigurEnBitAlu a={a} b={b} cin={cin} binvert={binvert} op={op} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper">
          {([["a", a, setA], ["b", b, setB], ["CarryIn", cin, setCin], ["Binvert", binvert, setBinvert]] as const).map(([navn, v, sett]) => (
            <button key={navn} type="button" className="t4160-knapp" aria-pressed={v === 1} onClick={() => sett((v ? 0 : 1) as Bit)}>
              {navn} = {v}
            </button>
          ))}
        </div>
        <div className="t4160-sim-knapper" role="group" aria-label="Operation">
          {valg.map((navn, i) => (
            <button key={navn} type="button" className="t4160-knapp" aria-pressed={op === i} onClick={() => setOp(i as 0 | 1 | 2)}>
              Operation: {navn}
            </button>
          ))}
        </div>
        <p className="t4160-sim-utfall">
          Resultat <strong>{s.res}</strong>, CarryOut <strong>{s.cout}</strong>. Med Operation = add, Binvert = 1 og CarryIn = 1 gir a − b.
        </p>
      </div>
    </div>
  );
}

// ---- Simulering 2: 8-bit adder med add og sub ----

export function SimFlerbitAdder() {
  const n = 8;
  const mask = (1 << n) - 1;
  const [a, setA] = useState(0x07);
  const [b, setB] = useState(0x02);
  const [sub, setSub] = useState(false);
  const bEff = sub ? ~b & mask : b;
  const cin: Bit = sub ? 1 : 0;
  const r = addBits(a, bEff, cin, n);
  const signertA = medFortegn(n, a);
  const signertB = medFortegn(n, b);
  const signertR = medFortegn(n, r.sum);
  const forventet = sub ? signertA - signertB : signertA + signertB;
  const sjekk = forventet >= -128 && forventet <= 127 ? (signertR === forventet ? "stemmer med fortegn" : "overflyt") : "utenfor 8 bit";
  const forhandsvisninger: Array<{ navn: string; a: number; b: number; sub: boolean }> = [
    { navn: "127 + 1 (overflyt)", a: 0x7f, b: 0x01, sub: false },
    { navn: "−128 + (−1) (overflyt)", a: 0x80, b: 0xff, sub: false },
    { navn: "−1 + 1 (bærtall, ingen overflyt)", a: 0xff, b: 0x01, sub: false },
    { navn: "7 − 2", a: 0x07, b: 0x02, sub: true },
  ];
  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <BitKnapper navn="a" verdi={a} bredde={n} rolle={ROLLE_FOR.kilde} onEndre={setA} />
        <BitKnapper navn="b" verdi={b} bredde={n} rolle={ROLLE_FOR.kilde2} onEndre={setB} />
        <div className="t4160-sim-knapper" role="group" aria-label="Modus">
          <button type="button" className="t4160-knapp" aria-pressed={!sub} onClick={() => setSub(false)}>Addisjon</button>
          <button type="button" className="t4160-knapp" aria-pressed={sub} onClick={() => setSub(true)}>Subtraksjon (Bnegate og CarryIn = 1)</button>
        </div>
        <div className="t4160-sim-knapper" role="group" aria-label="Eksempler">
          {forhandsvisninger.map(f => (
            <button key={f.navn} type="button" className="t4160-knapp" onClick={() => { setA(f.a); setB(f.b); setSub(f.sub); }}>
              {f.navn}
            </button>
          ))}
        </div>
        <div className="t4160-sim-utfall">
          <p>Resultat <strong>{tilBitsMsf(r.sum, n).join("")}</strong> ({heks(r.sum, n)}). Uten fortegn: {r.sum}. Med fortegn: {signertR}.</p>
          <p>Bærtall ut fra MSB: <strong>{r.cout}</strong>. Overflyt: <strong>{r.overflyt ? "ja" : "nei"}</strong>. Bærtall ut er ikke det samme som overflyt. Med fortegn er svaret {forventet} og {sjekk}.</p>
          <p className="t4160-sim-merk">Bærtallene per bit: {r.carry.slice(0, n).map((c, i) => `c${i}=${c}`).join(", ")}</p>
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 3: ALU-kontroll ----

const OPER: Array<{ navn: string; valgt: number; sub: boolean }> = [
  { navn: "AND", valgt: 0, sub: false },
  { navn: "OR", valgt: 1, sub: false },
  { navn: "add", valgt: 2, sub: false },
  { navn: "subtract", valgt: 3, sub: true },
];

export function SimAluKontroll() {
  const n = 8;
  const mask = (1 << n) - 1;
  const [a, setA] = useState(0x0c);
  const [b, setB] = useState(0x0a);
  const [valgt, setValgt] = useState(2);
  const oper = OPER[valgt];
  const bEff = oper.sub ? ~b & mask : b;
  const cin: Bit = oper.sub ? 1 : 0;
  let res: number;
  if (valgt === 0) res = a & b;
  else if (valgt === 1) res = a | b;
  else res = addBits(a, bEff, cin, n).sum;
  const zero = res === 0 ? 1 : 0;
  return (
    <div className="t4160-sim">
      <FigurAluKontroll valgt={valgt} />
      <div className="t4160-sim-kontroll">
        <BitKnapper navn="a" verdi={a} bredde={n} rolle={ROLLE_FOR.kilde} onEndre={setA} />
        <BitKnapper navn="b" verdi={b} bredde={n} rolle={ROLLE_FOR.kilde2} onEndre={setB} />
        <div className="t4160-sim-knapper" role="group" aria-label="Operation">
          {OPER.map((o, i) => (
            <button key={o.navn} type="button" className="t4160-knapp" aria-pressed={valgt === i} onClick={() => setValgt(i)}>
              {o.navn}
            </button>
          ))}
        </div>
        <div className="t4160-sim-utfall">
          <p>Kontrollsignalene: Ainvert = 0, Bnegate = {oper.sub ? 1 : 0}, Operation = {oper.valgt >> 1}{oper.valgt & 1}. Signalveien går gjennom {valgt === 0 ? "AND-porten" : valgt === 1 ? "OR-porten" : "adderen"} til Result.</p>
          <p>Resultat <strong>{tilBitsMsf(res, n).join("")}</strong> ({heks(res, n)}). Zero = <strong>{zero}</strong>.</p>
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 4: multiplikasjon steg for steg ----

export function SimMultiplikasjon() {
  const [md, setMd] = useState(0x0a);
  const [mr, setMr] = useState(0x09);
  const [steg, setSteg] = useState(0);
  const sekvens = multiplikasjonsSteg(md, mr, 4);
  const naa = steg === 0 ? null : sekvens[steg - 1];
  const produkt = naa ? naa.produkt : 0;
  // Etter steg s er multiplicand skiftet venstre og multiplier skiftet høyre, slik lysarkene viser det.
  const multiplicandNaa = naa ? (naa.multiplicand << 1) & 0xff : md & 0xff;
  const multiplierNaa = naa ? naa.multiplier >> 1 : mr & 0xf;
  const reset = () => setSteg(0);
  return (
    <div className="t4160-sim">
      <div className="t4160-sim-kontroll">
        <BitKnapper navn="Multiplicand" verdi={md} bredde={4} rolle={ROLLE_FOR.kilde} onEndre={v => { setMd(v); reset(); }} />
        <BitKnapper navn="Multiplier" verdi={mr} bredde={4} rolle={ROLLE_FOR.kilde2} onEndre={v => { setMr(v); reset(); }} />
        <div className="t4160-sim-knapper" role="group" aria-label="Steg">
          <button type="button" className="t4160-knapp" onClick={() => setSteg(Math.max(0, steg - 1))} disabled={steg === 0}>Forrige steg</button>
          <button type="button" className="t4160-knapp" onClick={() => setSteg(Math.min(4, steg + 1))} disabled={steg === 4}>Neste steg</button>
          <button type="button" className="t4160-knapp" onClick={reset}>Start på nytt</button>
        </div>
        <div className="t4160-sim-maskin" aria-live="polite">
          <div className="t4160-sim-rad"><span className="t4160-sim-navn">Multiplicand</span><span className="t4160-sim-tall">{tilBitsMsf(multiplicandNaa, 8).join("")}</span></div>
          <div className="t4160-sim-rad"><span className="t4160-sim-navn">Multiplier</span><span className="t4160-sim-tall">{tilBitsMsf(multiplierNaa, 4).join("")}</span></div>
          <div className="t4160-sim-rad"><span className="t4160-sim-navn">Produkt</span><span className="t4160-sim-tall">{tilBitsMsf(produkt, 8).join("")}</span></div>
          <p className="t4160-sim-utfall">
            {steg === 0
              ? "Start: produktet er 0000 0000. Trykk «Neste steg»."
              : `Steg ${steg}: minste bit i multiplier er ${sekvens[steg - 1].lsb}. ${sekvens[steg - 1].leggTil ? "Multiplicand legges til produktet." : "Ingenting legges til produktet."} Multiplicand skiftes venstre, og multiplier skiftes høyre.`}
          </p>
          {steg === 4 ? <p className="t4160-sim-utfall">Ferdig: produktet er {tilBitsMsf(produkt, 8).join("")} ({produkt}).</p> : null}
        </div>
      </div>
    </div>
  );
}
