import { useState } from "react";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { ROLLE_FOR } from "../shared/farger";
import { FigurAluKontroll, FigurEnBitAlu } from "./lec5-visuelt";
import { addBits, divisjon, divisjonsSteg, enBitAlu, medFortegn, multiplikasjonsSteg, simdAdd, sltSet, tilBitsMsf, type Bit } from "./lec5-logikk";
import { SimIntro } from "../shared/simulering";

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
      <SimIntro eksempel={"En 1-bit ALU med AND, OR og add. Binvert inverterer b, og CarryIn er bærtallet inn."} gitt={"Egenvalgte verdier for a, b, CarryIn og Binvert. Ikke eksamensoppgave."} finn={"Resultatet og CarryOut for valgt operasjon. Med Binvert = 1 og CarryIn = 1 gir add a − b."} />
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
      <SimIntro eksempel={"8-bit addisjon og subtraksjon. Subtraksjon er a + ikke-b + 1: b inverteres (Bnegate), og CarryIn settes til 1."} gitt={"a og b, valgt med bitknappene, eller et av eksemplene. Ikke eksamensoppgave."} finn={"Summen i binær, heks og med fortegn. Om det blir overflyt. Bærtall ut er ikke det samme som overflyt."} />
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

// Operation-koden er 2 bit: 00 AND, 01 OR, 10 add, 11 Less (slt). Subtract er add med Bnegate = 1.
const OPER: Array<{ navn: string; valgt: number; kode: string; sub: boolean }> = [
  { navn: "AND", valgt: 0, kode: "00", sub: false },
  { navn: "OR", valgt: 1, kode: "01", sub: false },
  { navn: "add", valgt: 2, kode: "10", sub: false },
  { navn: "subtract", valgt: 3, kode: "10", sub: true },
  { navn: "slt", valgt: 4, kode: "11", sub: true },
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
  else if (valgt === 4) res = sltSet(a, b, n);
  else res = addBits(a, bEff, cin, n).sum;
  const zero = res === 0 ? 1 : 0;
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"ALU-en med operasjonene AND, OR, add, subtract og slt. slt gir 1 hvis a < b, med fortegn."} gitt={"Egenvalgte verdier for a og b, og valgt operasjon. Ikke eksamensoppgave."} finn={"Kontrollsignalene (Bnegate og Operation) og resultatet. Zero er 1 når resultatet er 0."} />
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
          <p>Kontrollsignalene: Ainvert = 0, Bnegate = {oper.sub ? 1 : 0}, Operation = {oper.kode}. Signalveien går gjennom {valgt === 0 ? "AND-porten" : valgt === 1 ? "OR-porten" : "adderen"} til Result.</p>
          {valgt === 4 ? <p>slt: adderen gir a − b. Sum-MSB xor Overflow blir Set, som går til Less i bit 0. Resultatet er 1 hvis a &lt; b med fortegn.</p> : null}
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
  // Etter steg s er multiplicand skiftet venstre og multiplier skiftet høyre, slik forelesningen viser det.
  const multiplicandNaa = naa ? (naa.multiplicand << 1) & 0xff : md & 0xff;
  const multiplierNaa = naa ? naa.multiplier >> 1 : mr & 0xf;
  const reset = () => setSteg(0);
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"Multiplikasjon 1010 × 1001 med skift-og-legg-til. Hvert steg ser på den minste biten i Multiplier."} gitt={"Multiplicand = 1010 (10) og Multiplier = 1001 (9). Oppgitt i eksamensoppgaven D25 oppgave 4.1 og 4.2."} finn={"Produktet etter hvert steg, og til slutt 0101 1010 (90)."} />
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
              ? `Start: produktet er 0000 0000. Multiplicand er ${md} og multiplier er ${mr}. Trykk «Neste steg».`
              : `Steg ${steg}: minste bit i multiplier er ${sekvens[steg - 1].lsb}. ${sekvens[steg - 1].leggTil ? `Multiplicand ${sekvens[steg - 1].multiplicand} legges til produktet: ${steg >= 2 ? sekvens[steg - 2].produkt : 0} + ${sekvens[steg - 1].multiplicand} = ${sekvens[steg - 1].produkt}.` : `Ingenting legges til, så produktet er fortsatt ${sekvens[steg - 1].produkt}.`} Hvorfor: en 1 i multiplier betyr at multiplicand er med i produktet på denne plassen. Så skiftes multiplicand venstre og multiplier høyre, så neste bit gjelder neste plass.`}
          </p>
          {steg === 4 ? <p className="t4160-sim-utfall">Ferdig: {md} · {mr} = {produkt}, og binært er det {tilBitsMsf(produkt, 8).join("")}.</p> : null}
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 5: divisjon steg for steg ----

const DIV_EKSEMPLER: Array<{ navn: string; u: number; d: number }> = [
  { navn: "104 : 14", u: 104, d: 14 },
  { navn: "100 : 13", u: 100, d: 13 },
  { navn: "47 : 5", u: 47, d: 5 },
];

// Negative tall skrives med minustegn, slik matematikken gjør det.
function tall(n: number) {
  return String(n).replace("-", "−");
}

function bin(n: number, bredde: number) {
  return tilBitsMsf(n & ((1 << bredde) - 1), bredde).join("");
}

export function SimDivisjon() {
  const n = 4;
  const [u, setU] = useState(104);
  const [d, setD] = useState(14);
  const [steg, setSteg] = useState(0);
  const reset = () => setSteg(0);
  const gyldig = d !== 0;
  const sekvens = gyldig ? divisjonsSteg(u, d, n) : [];
  const forrige = gyldig && steg > 0 ? sekvens[steg - 1] : null;
  const rest = forrige ? forrige.restEtter : u;
  const kvot = forrige ? forrige.kvotientEtter : 0;
  // Divisoren ligger i de øverste bitene og skiftes høyre hvert steg, slik forelesningen viser det.
  const skiftet = gyldig ? ((d << n) & 0xff) >> steg : 0;
  const neste = gyldig && steg < sekvens.length ? sekvens[steg] : null;
  const { kvotient, rest: slutrest } = gyldig ? divisjon(u, d, n) : { kvotient: 0, rest: 0 };
  const forStor = gyldig && kvotient > 15;
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"Heltallsdivisjon, der divisoren trekkes fra restet i hvert steg. Er differansen ikke negativ, settes kvotientbiten til 1."} gitt={"Utbytte og divisor, valgt med knappene. Standard er 104 : 14. Egen illustrasjon, ikke eksamensoppgave."} finn={"Kvotienten og resten, slik at utbytte = kvotient · divisor + rest."} />
      <div className="t4160-sim-kontroll">
        <BitKnapper navn="Utbytte" verdi={u} bredde={8} rolle={ROLLE_FOR.kilde} onEndre={v => { setU(v); reset(); }} />
        <BitKnapper navn="Divisor" verdi={d} bredde={4} rolle={ROLLE_FOR.kilde2} onEndre={v => { setD(v); reset(); }} />
        <div className="t4160-sim-knapper" role="group" aria-label="Eksempler">
          {DIV_EKSEMPLER.map(f => (
            <button key={f.navn} type="button" className="t4160-knapp" onClick={() => { setU(f.u); setD(f.d); reset(); }}>
              {f.navn}
            </button>
          ))}
        </div>
        {!gyldig ? (
          <p className="t4160-sim-utfall">Divisjon med 0 er ikke lov. Maskinvaren må gi avbrudd.</p>
        ) : (
          <>
            <div className="t4160-sim-knapper" role="group" aria-label="Steg">
              <button type="button" className="t4160-knapp" onClick={() => setSteg(Math.max(0, steg - 1))} disabled={steg === 0}>Forrige steg</button>
              <button type="button" className="t4160-knapp" onClick={() => setSteg(Math.min(sekvens.length, steg + 1))} disabled={steg === sekvens.length}>Neste steg</button>
              <button type="button" className="t4160-knapp" onClick={reset}>Start på nytt</button>
            </div>
            <div className="t4160-sim-maskin" aria-live="polite">
              <div className="t4160-sim-rad"><span className="t4160-sim-navn">Rest</span><span className="t4160-sim-tall">{bin(rest, 8)}</span><span className="t4160-sim-navn">{rest}</span></div>
              <div className="t4160-sim-rad"><span className="t4160-sim-navn">Divisor</span><span className="t4160-sim-tall">{bin(skiftet, 8)}</span><span className="t4160-sim-navn">{skiftet}</span></div>
              <div className="t4160-sim-rad"><span className="t4160-sim-navn">Kvotient</span><span className="t4160-sim-tall">{bin(kvot, 4)}</span><span className="t4160-sim-navn">{kvot & 0xf}</span></div>
              {steg === 0 ? <p className="t4160-sim-utfall">Start: rest er utbyttet, og kvotienten er 0000. Divisoren står i de øverste bitene, så den kan trekkes fra resten.</p> : null}
              {forrige ? (
                <p className="t4160-sim-utfall">
                  {`Forrige steg: ${forrige.restFor} − ${forrige.divisor} = ${tall(forrige.diff)}. ${forrige.positiv ? "Ikke negativt: Rest blir differansen, og kvotientbit er 1." : "Negativt: Rest beholdes, og kvotientbit er 0."}`}
                </p>
              ) : null}
              {neste ? (
                <p className="t4160-sim-utfall">
                  {`Neste steg: ${rest} − ${skiftet} = ${tall(neste.diff)}. ${neste.positiv ? "Ikke negativt: Rest blir differansen, og kvotientbit er 1." : "Negativt: Rest beholdes, og kvotientbit er 0."}`}
                </p>
              ) : null}
              {steg === sekvens.length ? (
                <p className="t4160-sim-utfall">
                  {`Ferdig: ${u} = ${kvotient} · ${d} + ${slutrest}. Kvotienten er ${kvotient}, og resten er ${slutrest}.`}
                </p>
              ) : null}
              {forStor ? <p className="t4160-sim-merk">Kvotienten er større enn 15 og får ikke plass i 4 bit i denne figuren.</p> : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ---- Simulering 6: SIMD ----

function hex2(n: number) {
  return n.toString(16).toUpperCase().padStart(2, "0");
}

export function SimSimd() {
  const [a, setA] = useState([0xff, 0x07, 0x10, 0x80]);
  const [b, setB] = useState([0x01, 0x08, 0x20, 0x80]);
  const [stopp, setStopp] = useState(true);
  const r = simdAdd(a, b, 8, stopp);
  const feltNavn = ["bit 7–0", "bit 15–8", "bit 23–16", "bit 31–24"];
  const verdi = (v: string) => Math.max(0, Math.min(255, Number(v) || 0));
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"SIMD: fire 8-bit felt i ett 32-bit ord, der hvert felt adderes for seg. Med SIMD stopper bærtallet mellom feltene."} gitt={"Egenvalgte felt i a og b, eller et av eksemplene. Ikke eksamensoppgave."} finn={"Summen av hvert felt, og om bærtallet fra ett felt går videre til det neste."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Modus">
          <button type="button" className="t4160-knapp" aria-pressed={stopp} onClick={() => setStopp(true)}>SIMD: fire felt, bærtallet stoppes</button>
          <button type="button" className="t4160-knapp" aria-pressed={!stopp} onClick={() => setStopp(false)}>Vanlig 32-bit addisjon</button>
        </div>
        <div className="t4160-sim-maskin">
          {feltNavn.map((navn, i) => (
            <div className="t4160-sim-rad" key={navn}>
              <span className="t4160-sim-navn">{navn}</span>
              <input type="number" min={0} max={255} value={a[i]} aria-label={`a, ${navn}`} className="t4160-sim-felt"
                onChange={e => setA(a.map((v, k) => (k === i ? verdi(e.target.value) : v)))} />
              <span className="t4160-sim-navn">+</span>
              <input type="number" min={0} max={255} value={b[i]} aria-label={`b, ${navn}`} className="t4160-sim-felt"
                onChange={e => setB(b.map((v, k) => (k === i ? verdi(e.target.value) : v)))} />
              <span className="t4160-sim-navn">=</span>
              <span className="t4160-sim-tall">{hex2(r.lanes[i])}</span>
              <span className="t4160-sim-navn">{stopp ? (r.cout[i] ? "bærtall stoppet" : "") : ""}</span>
            </div>
          ))}
        </div>
        <div className="t4160-sim-knapper" role="group" aria-label="Eksempler">
          <button type="button" className="t4160-knapp" onClick={() => { setA([0xff, 0x07, 0x10, 0x80]); setB([0x01, 0x08, 0x20, 0x80]); }}>Overløp i ett felt</button>
          <button type="button" className="t4160-knapp" onClick={() => { setA([0x10, 0x20, 0x30, 0x40]); setB([0x0a, 0x0a, 0x0a, 0x0a]); }}>Fire uavhengige felt</button>
        </div>
        <p className="t4160-sim-utfall">
          {stopp
            ? "Med SIMD regnes hvert felt for seg, og bærtallet fra ett felt går ikke videre. Alle fire addisjonene skjer i samme instruksjon."
            : `Uten SIMD er dette én 32-bit addisjon. Bærtallet fra bit 7–0 går inn i bit 15–8, og så videre. Bærtall ut fra bit 31: ${r.cout[0]}.`}
        </p>
      </div>
    </div>
  );
}
