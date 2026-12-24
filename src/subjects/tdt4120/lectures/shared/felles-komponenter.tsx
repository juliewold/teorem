// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import { LectureFold, SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// ---------- Felles komponenter ----------
// Fargekoder for variabler og begreper (brukes overalt):
// j blå · i lilla · key oransje · A og n turkis · m rosa · k grønn · c og c·g oransje/lilla · n₀ rosa
export function C(props: { c: string; children?: React.ReactNode }) { return <span className={"c-" + props.c}>{props.children}</span>; }

// Verdiboks: samme utseende som elementene i animasjonen (farge, kantlinje og avrunding).
// Brukes i forklaringer, betingelser, banner og variabler.
import { VB } from "../../../../components/lesson/ValueBox";
import { TeX } from "../../../../components/lesson/TeX";
import { rt } from "../../../../components/lesson/teachingText";
import { medNotasjon } from "../../../../components/lesson/notation";
import { mathifyRoot } from "../../../../components/lesson/mathify";
import { colorPseudo } from "../../../../components/lesson/pseudocode";
import { VAR_CLS, VARC } from "./felles-farger";
import type { VarItem } from "./felles-typer";
export { VAR_CLS, VARC };
export { VB, TeX, rt, mathifyRoot, colorPseudo };

export function useStepper(total: number, speed?: number) {
  const [i, setI] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => {
    if (!playing) return;
    if (i >= total - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setI(x => x + 1), speed || 1100);
    return () => clearTimeout(t);
  }, [playing, i, total, speed]);
  return {
    i, total, playing, setI,
    play: () => { if (i >= total - 1) setI(0); setPlaying(true); },
    pause: () => setPlaying(false),
    next: () => { setPlaying(false); setI(x => Math.min(total - 1, x + 1)); },
    prev: () => { setPlaying(false); setI(x => Math.max(0, x - 1)); },
    reset: () => { setPlaying(false); setI(0); },
  };
}

export function StepControls({ s }: { s: Omit<ReturnType<typeof useStepper>, "setI"> }) {
  return (
    <div className="ctrl">
      <button onClick={s.reset}>⏮ Nullstill</button>
      <button onClick={s.prev} disabled={s.i === 0}>◀ Ett steg tilbake</button>
      <button className={s.playing ? undefined : "primary"} onClick={s.playing ? s.pause : s.play}>
        <SimPlayLabel playing={s.playing} play="▶ Animer" />
      </button>
      <button onClick={s.next} disabled={s.i >= s.total - 1}>Ett steg frem ▶</button>
      <span className="muted small">Steg {s.i + 1}/{s.total}</span>
    </div>
  );
}

// Tabell med farget markering. marks: {idx: {top, cls}}. arcs: [{from, to, color, label}] (0-basert).
export function ArrayView({ values, marks, sortedTo, arcs, startAt }: {
  values: React.ReactNode[];
  marks?: Record<number, { top?: React.ReactNode; cls?: string; color?: string }>;
  sortedTo?: number;
  arcs?: { from: number; to: number; color: string; label?: React.ReactNode }[];
  startAt?: number;
}) {
  const m = marks || {};
  const base = startAt === undefined ? 1 : startAt;
  const pitch = 50;
  return (
    <div className="arr" role="img" aria-label={"Tabell med verdiene " + values.join(", ")}>
      {arcs && arcs.length > 0 && (
        <svg className="arcs" width={values.length * pitch} height="44" aria-hidden="true">
          {arcs.map((a, k) => {
            const x1 = a.from * pitch + 22, x2 = a.to * pitch + 22;
            const mid = (x1 + x2) / 2;
            return (
              <g key={k}>
                <path d={"M" + x1 + " 40 Q " + mid + " 2 " + x2 + " 40"} fill="none" stroke={a.color} strokeWidth="3" markerEnd="" />
                <circle cx={x2} cy="40" r="4" fill={a.color} />
                {a.label && <text x={mid} y="12" textAnchor="middle" fill={a.color} style={{ fontWeight: 600, fontSize: 12 }}>{a.label}</text>}
              </g>
            );
          })}
        </svg>
      )}
      {values.map((v, k) => {
        const mk = m[k] || {};
        const sorted = sortedTo !== undefined && k < sortedTo ? " sorted" : "";
        return (
          <div className="cell-wrap" key={k}>
            <div className="cell-top" style={{ color: mk.color || "var(--fg)" }}>{mk.top || ""}</div>
            <div className={"cell" + sorted + (mk.cls ? " " + mk.cls : "")}>{v}</div>
            <div className="cell-idx">{k + base}</div>
          </div>
        );
      })}
    </div>
  );
}

export function Pseudo({ lines, active, title }: {
  lines: { n: number | null; t: string; d?: number }[];
  active?: (number | null)[] | null;
  title?: React.ReactNode;
}) {
  const act = active || [];
  return (
    <div className="pseudo" role="region" aria-label="Pseudokode">
      {title && <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>}
      {lines.map((ln, k) => (
        <span key={k} className={"ln" + (ln.n !== null && act.indexOf(ln.n) >= 0 ? " active" : "")}
          style={{ paddingLeft: 8 + (ln.d || 0) * 22 + "px" }}>
          <span className="num">{ln.n !== null ? ln.n : ""}</span>{colorPseudo(ln.t)}
        </span>
      ))}
    </div>
  );
}

// Verdiboksens rolle ut fra variabelklassen.
const VB_ROLE_BY_CLS: Record<string, string> = { "v-p": "p", "v-r": "r", "v-q": "q", "v-x": "key", "v-L": "L", "v-Rt": "Rt", "v-j": "j", "v-i": "i", "v-key": "key", "v-m": "max", "v-k": "k", "v-ptr": "ptr", "v-n": "n", "v-A": "plain", "v-d": "d", "v-C": "C", "v-B": "B", "v-w": "plain", "v-y": "y", "v-z": "z" };

// items: [[navn, verdi, klasse]] der klasse er v-j, v-i, v-key, v-m, v-k eller v-n
export function Vars({ items, plain }: { items: readonly VarItem[]; plain?: boolean }) {
  // plain: verdien vises som farget tekst i variabelens farge, uten boks (brukes der det er bestilt).
  return (
    <div className="vars">
      {items.map((it, k) => {
        // it[4]: valgfri klasse som går foran VAR_CLS (brukes av forelesning 8). Andre kall er uendret.
        const cls = it[4] || (VAR_CLS as Record<string, string>)[it[0]] || it[2] || "";
        const val = it[1] === null || it[1] === undefined ? "–" : String(it[1]);
        return (
          <div className="var-item" key={k}>
            <span className={"var-name " + cls}>{it[0]}</span>
            {plain ? <span className={"var-name " + cls} style={{ fontVariantNumeric: "tabular-nums" }}>{val}</span> : <VB role={it[3] || VB_ROLE_BY_CLS[cls] || "plain"}>{val}</VB>}
          </div>
        );
      })}
    </div>
  );
}

export function Legend({ items }: { items: { color: string; name: React.ReactNode }[] }) {
  return (
    <div className="legend" aria-label="Forklaring til fargene">
      {items.map((it, k) => (
        <span key={k}><i style={{ background: it.color }} />{it.name}</span>
      ))}
    </div>
  );
}

// Nummerert løsning med fargede steg
export type SolutionLine = string | { m: string };
export function Steps({ steps }: { steps: SolutionLine[] }) {
  return (
    <div>
      {steps.map((s, k) => (
        <div className="step" key={k}>
          <div className="no">{k + 1}</div>
          <div>{typeof s === "string" ? rt(s) : <div className="math">{rt(s.m)}</div>}</div>
        </div>
      ))}
    </div>
  );
}

// Diagram til eksamensløsning: tabell eller søyler
export type Vis =
  | { type: "table"; head: string[]; rows: React.ReactNode[][]; hl?: number }
  | { type: "bars"; items: { label: string; value: number; color: string }[] };
export function VisBlock({ vis }: { vis?: Vis | null }) {
  if (!vis) return null;
  if (vis.type === "table") {
    return (
      <div style={{ overflowX: "auto" }}>
        <table className="tab">
          <thead><tr>{vis.head.map((h, k) => <th key={k}>{rt(h)}</th>)}</tr></thead>
          <tbody>{vis.rows.map((r, k) => <tr key={k} className={vis.hl === k ? "hl" : ""}>{r.map((c, q) => <td key={q}>{rt(String(c))}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  if (vis.type === "bars") {
    const mx = Math.max(...vis.items.map(it => it.value), 1);
    return (
      <div className="row-stack">
        {vis.items.map((it, k) => (
          <div key={k} className="row" style={{ gap: 10 }}>
            <span style={{ minWidth: 150 }}>{rt(it.label)}</span>
            <div className="bar" style={{ width: Math.max(4, (it.value / mx) * 260), background: it.color }} />
            <b style={{ color: it.color }}>{it.value}</b>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

// Tre linjer øverst i hvert tema: hva vi gjør, hvilket eksempel, og hvorfor vi lærer det.
export function TemaPlan({ hva }: { hva: React.ReactNode }) {
  return <p style={{ margin: "2px 0 12px", fontSize: 16, lineHeight: 1.5 }}>Her lærer du å {rt(hva)}</p>;
}

// Viser hvordan kjøretiden kommer ut av koden: koden, hvor mange ganger hver linje kjøres, og regningen.
// code: [[linjenummer, tekst], ...]. rows: [{ line, code, counts: [..], why }]. sums: [tekst, ...].
export function RuntimeDerivation({ title, code, cols, rows, sums, result, lineColors }: {
  title: React.ReactNode;
  code: (readonly [line: string | number, text: string])[];
  cols: React.ReactNode[];
  rows: { line: string | number; code: string; counts: React.ReactNode[]; why: React.ReactNode }[];
  sums?: React.ReactNode[];
  result: React.ReactNode;
  lineColors?: Record<string, string>;
}) {
  const lc = (k: string | number) => (lineColors && lineColors[String(k)] ? "c-" + lineColors[String(k)] : "");
  return (
    <div style={{ border: "2px solid var(--line)", borderRadius: 14, padding: "10px 12px", margin: "12px 0", background: "var(--card)" }}>
      <b>Slik finner du kjøretiden: {title}</b>
      <div className="pseudo" style={{ margin: "8px 0" }}>
        {code.map((l, k) => (
          <span key={k} className="ln"><span className={"num " + lc(l[0])} style={{ fontWeight: 600 }}>{l[0]}</span>{colorPseudo(l[1])}</span>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
      <table className="tab">
        <thead><tr><th>Linje</th><th>Kode</th>{cols.map((c, k) => <th key={k}>{c}</th>)}<th>Hvorfor</th></tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              <td><b className={lc(r.line)}>{r.line}</b></td><td style={{ whiteSpace: "pre" }}>{colorPseudo(r.code)}</td>
              {r.counts.map((c, j) => <td key={j}><span className={lc(r.line)} style={{ fontWeight: 600 }}>{rt(c)}</span></td>)}
              <td>{rt(r.why)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {sums && sums.map((t, k) => <div key={k} className="math" style={{ marginTop: 6 }}>{rt(t)}</div>)}
      <div className="rule" style={{ marginTop: 8 }}><b>Resultat:</b> {rt(result)}</div>
    </div>
  );
}

export function Why({ children }: { children: React.ReactNode }) {
  return <div className="why"><strong>Hvorfor trenger du dette?</strong><div>{children}</div></div>;
}

// Pseudokode-blokk uten nummerering (brukes i forelesning 3 og 9). Flyttet hit fra forelesning 9 for å bryte importsyklusen.
export function MstPseudo({ lines }: { lines: string[] }) {
  return (
    <div className="pseudo" style={{ margin: "8px 0", fontSize: 15 }}>
      {lines.map((l, k) => <div key={k} style={{ whiteSpace: "pre" }}>{colorPseudo(l)}</div>)}
    </div>
  );
}

// Pseudokode som i forelesningsslidene: navn, linjenummer og betingelser som på lysarket.
export function PseudoBlock({ title, lines }: { title: string; lines: readonly string[] }) {
  return (
    <div className="pseudo" style={{ marginBottom: 10 }} aria-label={title}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
      {lines.map((line, k) => (
        <span key={k} className="ln"><span className="num">{k + 1}</span>{medNotasjon(line)}</span>
      ))}
    </div>
  );
}

// Må kunne-boksen under en tema-oppsummering: hva studenten må kunne, og hvorfor det er viktig.
export function Maa({ kunne, hvorfor }: { kunne: React.ReactNode; hvorfor: React.ReactNode }) {
  return (
    <div className="rule">
      <b>Må kunne:</b> {rt(kunne)}
      <div className="muted" style={{ fontSize: 14, marginTop: 2 }}><b>Hvorfor:</b> {rt(hvorfor)}</div>
    </div>
  );
}

export function Fordyp({ tittel, children }: { tittel: React.ReactNode; children: React.ReactNode }) {
  return (
    <LectureFold title={rt(tittel)}>{children}</LectureFold>
  );
}
