// Statiske figurer for forelesning 7. Begreper uten prosess, så de er ikke simuleringer (standarden, punkt 6).
// Tallene følger lærebokens og lysarkenes eksempler, eller er valgt av Teorem for å vise én idé (mynter, tidslinjer).
import type { CSSProperties } from "react";
import { CL } from "../shared/felles-algoritmefigurer";
import { chip7, txt7 } from "./lec7-farger";
import { Sekk as Sekk6, sekkH, type SekkDel } from "../forelesning-06/lec6-ryggsekk";

const frame = { border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: "10px 12px", margin: "10px 0" };
const rowLbl = { fontSize: 14, fontWeight: 600, marginBottom: 4 };

// Mynter fra Øving 7, spørsmål 18 (1, 15, 30, 45, 50, 60, 100). Beløpet er 65, og det er den minste summen der grådig tar feil.
// Grådig tar 60 først (størst under 65), og må så ta fem 1-kroner: 6 mynter. Optimalt er 50 og 15: 2 mynter.
export function CoinFig() {
  const coin = (v: number, col: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 46, height: 46, borderRadius: "50%", border: "3px solid " + col, color: col, fontWeight: 600, fontSize: 18, background: "var(--surface)" }}>{v}</span>
  );
  const row = (label: string, vals: number[], col: string, note: string) => (
    <div style={{ marginBottom: 12 }}>
      <div style={{ ...rowLbl, color: col }}>{label}</div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {vals.map((v, i) => <span key={i}>{coin(v, col)}</span>)}
        <span style={{ marginLeft: 8, fontSize: 15, fontWeight: 600 }}>{note}</span>
      </div>
    </div>
  );
  return (
    <div style={frame} role="img" aria-label="Betal 65 kr. Grådig velger 60, 1, 1, 1, 1 og 1: seks mynter. Best er 50 og 15: to mynter.">
      {row("Grådig: størst mynt først", [60, 1, 1, 1, 1, 1], "var(--t7-i)", "= 65 kr, med 6 mynter")}
      {row("Best: 50 og 15", [50, 15], "var(--t7-ok)", "= 65 kr, med 2 mynter")}
    </div>
  );
}

type Bar = { s: number; f: number; label: string; kind: "ok" | "ny" | "bort" };
// Tidslinjer med rader og barer. Hver bar har start, slutt, etikett og type: ok (valgt), ny (byttet inn), bort (ikke valgt).
function TimeRows({ rows, max }: { rows: { label: string; bars: Bar[] }[]; max: number }) {
  const pct = (t: number) => (t / max) * 100;
  const barStyle = (kind: Bar["kind"]): CSSProperties => {
    if (kind === "ny") return { background: CL.cur, border: "2px solid " + CL.cur, color: "#1c1917" };
    if (kind === "ok") return { background: CL.ok, border: "2px solid " + CL.ok, color: "#052e16" };
    return { background: "transparent", border: "2px dashed #94a3b8", color: "var(--muted)" };
  };
  return (
    <div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ marginBottom: 12 }}>
          <div style={rowLbl}>{r.label}</div>
          <div style={{ position: "relative", height: 28 * Math.max(1, r.bars.length) + 4 }}>
            {r.bars.map((b, bi) => (
              <div key={bi} style={{ position: "absolute", top: bi * 28 + 2, left: pct(b.s) + "%", width: pct(b.f - b.s) + "%", height: 22, boxSizing: "border-box", borderRadius: 6, display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap", ...barStyle(b.kind) }}>
                <span style={{ fontSize: 12, lineHeight: 1, fontWeight: 600, paddingLeft: 5 }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ position: "relative", height: 18, marginLeft: 0, marginRight: 0 }}>
        {Array.from({ length: max / 2 + 1 }, (_, k) => k * 2).map(t => (
          <div key={t} style={{ position: "absolute", left: pct(t) + "%", transform: "translateX(-50%)", fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

// Bytteargumentet for aktivitetsutvelgelse. Optimal løsning med a2 (slutt kl. 5), og så byttes a2 med a1 (slutt kl. 4).
// Begge har fire aktiviteter, og ingen overlapper. Dermed kan vi alltid velge den som slutter først.
export function ExchangeFig() {
  return (
    <div style={frame} role="img" aria-label="Bytte a2 mot a1 i en optimal løsning">
      <TimeRows max={16} rows={[
        { label: "Optimal løsning med a2 (4 aktiviteter)", bars: [
          { s: 3, f: 5, label: "a2", kind: "ny" },
          { s: 5, f: 7, label: "a4", kind: "ok" },
          { s: 8, f: 11, label: "a8", kind: "ok" },
          { s: 12, f: 16, label: "a11", kind: "ok" }
        ] },
        { label: "Etter bytte: a1 i stedet for a2 (fortsatt 4)", bars: [
          { s: 1, f: 4, label: "a1", kind: "ny" },
          { s: 5, f: 7, label: "a4", kind: "ok" },
          { s: 8, f: 11, label: "a8", kind: "ok" },
          { s: 12, f: 16, label: "a11", kind: "ok" }
        ] }
      ]} />
    </div>
  );
}

// To motseksempler mot grådige regler: kortest først, og tidligst start først. Den grådige regelen velger én aktivitet,
// og den optimale løsningen har to. Rader med samme farge og form er samme rolle: valgt (grønn), forkastet (stiplet).
export function ActCounterFig() {
  return (
    <div style={frame} role="img" aria-label="Kortest først gir én aktivitet, optimalt gir to. Tidligst start gir én aktivitet, optimalt gir to.">
      <TimeRows max={12} rows={[
        { label: "«Kortest først»: M (lengde 4) blokkerer både L og R", bars: [
          { s: 0, f: 5, label: "L", kind: "bort" },
          { s: 4, f: 8, label: "M", kind: "ok" },
          { s: 7, f: 12, label: "R", kind: "bort" }
        ] },
        { label: "Optimalt: L og R, som ikke overlapper", bars: [
          { s: 0, f: 5, label: "L", kind: "ok" },
          { s: 7, f: 12, label: "R", kind: "ok" }
        ] },
        { label: "«Tidligst start»: A (lang) blokkerer både B og C", bars: [
          { s: 0, f: 10, label: "A", kind: "ok" },
          { s: 1, f: 3, label: "B", kind: "bort" },
          { s: 4, f: 6, label: "C", kind: "bort" }
        ] },
        { label: "Optimalt: B og C, som ikke overlapper", bars: [
          { s: 1, f: 3, label: "B", kind: "ok" },
          { s: 4, f: 6, label: "C", kind: "ok" }
        ] }
      ]} />
    </div>
  );
}

// Byttet i Huffman-korrekthet. Kostnaden for et tre er summen av frekvens · dybde. Den vanlige F (35) bør stå grunt.
// Figuren viser to små trær med samme tegn: F øverst og A nederst, eller byttet om.
function Nivaa({ tegn, dybde, col }: { tegn: string; dybde: number; col: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, marginRight: 10 }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: "50%", border: "3px solid " + col, color: col, fontWeight: 600, fontSize: 16 }}>{tegn}</span>
      <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>dybde {dybde}</span>
    </span>
  );
}
const RIKTIG = "var(--theme-v-ok, #15803d)", BYTTET = "var(--theme-v-bad, #dc2626)";
export function HuffBytteFig() {
  return (
    <div style={frame} role="img" aria-label="Den vanlige bokstaven skal stå grunt, og den sjeldne dypt">
      <div style={{ ...rowLbl, marginBottom: 6 }}>Samme tegn, to plasseringer. Kostnad = frekvens · dybde, summert.</div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ ...rowLbl, color: RIKTIG }}>Riktig: D (35) grunt, A (5) dypt</div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <Nivaa tegn="D" dybde={1} col={RIKTIG} /><Nivaa tegn="A" dybde={3} col={RIKTIG} />
          <span style={{ fontWeight: 600, fontSize: 16 }}>35 · 1 + 5 · 3 = 50</span>
        </div>
      </div>
      <div>
        <div style={{ ...rowLbl, color: BYTTET }}>Byttet: A (5) grunt, D (35) dypt</div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <Nivaa tegn="A" dybde={1} col={BYTTET} /><Nivaa tegn="D" dybde={3} col={BYTTET} />
          <span style={{ fontWeight: 600, fontSize: 16 }}>5 · 1 + 35 · 3 = 110</span>
        </div>
      </div>
    </div>
  );
}

// Huffman: problemet før algoritmen. Fire tegn med ulik frekvens. Fast lengde gir 2 bit per tegn: 61 · 2 = 122 bit.
// Variabel lengde gir kort kode til de vanlige tegnene: 101 bit. Bredden på hver del er antall bit (frekvens · kodelengde).
type Tegn = readonly [tegn: string, frekvens: number, bit: number];
export function HuffProblemFig() {
  const tegn: Tegn[] = [["A", 5, 3], ["B", 9, 3], ["C", 12, 2], ["D", 35, 1]];
  const fast = tegn.map(([t, f]): Tegn => [t, f, 2]);
  const x0 = 40, scale = 4;
  const deler = (liste: readonly Tegn[]) => {
    let x = x0;
    return liste.map(([t, f, l]) => {
      const w = f * l * scale;
      const el = (
        <g key={t}>
          <rect x={x} y={0} width={w} height={44} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />
          <text x={x + w / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>{t}</text>
        </g>
      );
      x += w;
      return el;
    });
  };
  return (
    <svg viewBox="0 0 680 230" width="680" height="230" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Fast og variabel kodelengde for fire tegn med ulik frekvens">
      <text x="20" y="24" style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>Frekvens: A 5, B 9, C 12, D 35. Totalt 61 tegn.</text>
      <text x="20" y="74" style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>Fast lengde: 2 bit per tegn = 122 bit</text>
      <g transform="translate(0,84)">{deler(fast)}</g>
      <text x="20" y="160" style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>Variabel lengde: D får 1 bit, og de sjeldne får lange koder = 101 bit</text>
      <g transform="translate(0,170)">{deler(tegn)}</g>
      <text x="20" y="226" style={{ fontSize: 15, fontWeight: 600, fill: "var(--muted)" }}>Hver rute har bredde = frekvens · kodelengde. Den vanlige D blir kort, og det sparer mest.</text>
    </svg>
  );
}

// Antenner (eksamen 2026 aug., oppgave 19): k antenner på punkter langs en tunnel, med størst mulig minste avstand d.
// Test for en gitt d: velg første punkt, og deretter første punkt som er minst d lenger fram. Figuren viser d = 3 og d = 4.
export function AntenneFig() {
  const punkter = [1, 2, 4, 6, 7, 9];
  const k = 3, m = 10;
  const x0 = 60, sc = 48;
  const xOf = (v: number) => x0 + v * sc;
  const grådig = (d: number) => {
    const valgt = [punkter[0]];
    for (const p of punkter.slice(1)) if (p - valgt[valgt.length - 1] >= d) valgt.push(p);
    return valgt;
  };
  const rader = [3, 4].map(d => ({ d, valgt: grådig(d), ok: grådig(d).length >= k }));
  return (
    <svg viewBox="0 0 680 230" width="680" height="230" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Grådig test av antenneplasseringer for d = 3 og d = 4 med k = 3">
      <text x="20" y="24" style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>Tunnelen er {m} m lang. Vi vil ha k = {k} antenner.</text>
      {rader.map((r, j) => {
        const y = 80 + j * 72;
        return (
          <g key={r.d}>
            <text x="20" y={y + 4} style={{ fontSize: 16, fontWeight: 600, fill: "var(--fg)" }}>d = {r.d}</text>
            <line x1={xOf(0)} y1={y} x2={xOf(m)} y2={y} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
            {punkter.map(p => {
              const on = r.valgt.includes(p);
              return <circle key={p} cx={xOf(p)} cy={y} r={9} style={{ fill: on ? "var(--surface)" : "transparent", stroke: on ? "var(--fg)" : "var(--muted)", strokeWidth: on ? 3 : 1.6, strokeDasharray: on ? undefined : "4 3" }} />;
            })}
            {punkter.map(p => <text key={"t" + p} x={xOf(p)} y={y + 28} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--muted)" }}>{p}</text>)}
            <text x={xOf(m) + 12} y={y + 5} style={{ fontSize: 15, fontWeight: 600, fill: r.ok ? "var(--fg)" : "var(--t7-bad)" }}>{r.valgt.length} antenner: {r.ok ? "ok" : "for få"}</text>
          </g>
        );
      })}
      <text x="20" y="218" style={{ fontSize: 15, fontWeight: 600, fill: "var(--muted)" }}>Største d som fungerer er 3. Binærsøk over d finner den.</text>
    </svg>
  );
}

// Tre sekker med kapasitet 4 kg, med de samme gjenstandene som i forelesning 6 (vekter 2, 3, 4 og verdier 3, 4, 5), men med W = 4 her.
// Sekkene er tegnet med Sekk fra forelesning 6, så de har samme håndtak, stropper og stablede gjenstander.
// Gjenstand 2 vises under som en stripet stripe på 3 kg: 2 kg er med, og 1 kg blir igjen.
const farge7 = (n: number) => chip7("g" + n).border;
const tekst7 = (n: number) => txt7("g" + n);
const etikett7 = (d: SekkDel) => (d.del ? [`Gj. ${d.i}`, `${d.w} av ${d.av} kg`] : [`Gj. ${d.i}`, `${d.w} kg`]);

export function RyggsekkForskjellFig() {
  const kolonner = [
    { tittel: "0–1, grådig", deler: [{ i: 1, w: 2, av: 2 }], verdi: "3 kr", merk: ["Gjenstand 2 og 3", "får ikke plass"] },
    { tittel: "0–1, best", deler: [{ i: 3, w: 4, av: 4 }], verdi: "5 kr", merk: ["Tar bare", "gjenstand 3"] },
    { tittel: "Fraksjonell, grådig", deler: [{ i: 1, w: 2, av: 2 }, { i: 2, w: 2, av: 3, del: true }], verdi: "5,67 kr", merk: ["Gjenstand 2:", "2 av 3 kg"] },
  ];
  const SEKK_X = 34, SEKK_Y = 66, B = SEKK_Y + sekkH(4);
  const c2 = farge7(2);
  return (
    <div style={frame}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8, justifyItems: "center" }}>
        {kolonner.map((k, ki) => (
          <svg key={ki} viewBox="0 0 200 384" style={{ display: "block", width: "100%", maxWidth: 240, height: "auto", overflow: "visible" }} role="img" aria-label={`${k.tittel}: ${k.verdi}`}>
            <text x={100} y="24" textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: "var(--fg)" }}>{k.tittel}</text>
            <Sekk6 x={SEKK_X} y={SEKK_Y} kap={4} deler={k.deler} farge={farge7} tekstFarge={tekst7} etikett={etikett7} enhetTekst=" kg" id={"rf7-" + ki} />
            <text x={100} y={B + 62} textAnchor="middle" style={{ fontSize: 18, fontWeight: 600, fill: "var(--fg)" }}>{k.verdi}</text>
            <text x={100} y={B + 84} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--muted)" }}>{k.merk[0]}</text>
            <text x={100} y={B + 101} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--muted)" }}>{k.merk[1]}</text>
          </svg>
        ))}
      </div>
      <div style={{ marginTop: 12, maxWidth: 480 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>Gjenstand 2 er 3 kg og kan deles: 2 kg tas med, 1 kg blir igjen</div>
        <div style={{ display: "flex", height: 28 }}>
          <div style={{ flex: 2, borderRadius: "6px 0 0 6px", border: `2px solid ${c2}`, borderRight: "none", background: `repeating-linear-gradient(45deg, color-mix(in srgb, ${c2} 22%, transparent) 0 4px, ${c2} 4px 7px)` }} />
          <div style={{ flex: 1, borderRadius: "0 6px 6px 0", border: `2px dashed ${c2}` }} />
        </div>
        <div style={{ display: "flex", fontSize: 13, fontWeight: 600, marginTop: 4 }}>
          <div style={{ flex: 2, textAlign: "center" }}>2 kg med i sekken</div>
          <div style={{ flex: 1, textAlign: "center", color: "var(--muted)" }}>1 kg igjen</div>
        </div>
      </div>
      <p style={{ fontSize: 13, color: "var(--muted)", margin: "10px 0 0" }}>Sekken rommer 4 kg. Hver gjenstand er høy etter vekten sin.</p>
    </div>
  );
}
