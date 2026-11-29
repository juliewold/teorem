// @ts-nocheck
// RELAX (forelesning 10). Oppbygd etter den godkjente Insertion-Sort-simuleringen (forelesning 1):
//   gul forklaringsboks med formel og innsatte verdier, variabelpanel med én linje per variabel,
//   en ny rad når verdiene endres (utviklingen følges nedover), og fast pseudokode.
// Farger: u er sky, v er indigo, d er amber, π er lilla, og kantvekten w er mørk.
// Nodekopiene i forklaringen har samme farge som nodene i grafen.
import * as React from "react";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { rt } from "../shared/felles-komponenter";
import { useSteps } from "../shared/felles-algoritmeboard";
import { SpGraph, SPC } from "./lec10-sim";

export const RLX_POS = { s: { x: 55, y: 145 }, a: { x: 200, y: 50 }, b: { x: 345, y: 145 } };
export const RLX_NAMES = ["s", "a", "b"];
export const RLX_EDGES = [["s", "a", 5], ["a", "b", 2], ["s", "b", 10]];

export const RELAX_CODE = [
  { hdr: true, t: "RELAX(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)" },
  { n: "3", ln: 3, t: "  v.π = u" }
];
const PAL = { u: "c-u8", v: "c-v8", d: "c-d8", "π": "c-pi8" };

const dvOf = x => (x === Infinity ? "∞" : String(x));
const ROLE = { u: SPC.u, v: SPC.v, n: "#0f9488" };

// Nodekopi: en liten sirkel med nodens navn, i rollens farge (samme som i grafen).
function NodeCopy({ role, name }) {
  const c = ROLE[role];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", border: "2px solid " + c, color: c, fontWeight: 800, fontSize: 14, margin: "0 2px", verticalAlign: "middle", boxSizing: "border-box" }}>{name}</span>
  );
}

// Forklaringen: ⟨u:s⟩ er en nodekopi med navnet s i u-farge. Vanlig tekst går gjennom rt (formler og farger).
function relRich(str) {
  if (!str) return null;
  return str.split(/(⟨[uvn]:[^⟩]+⟩)/).map((p, i) => {
    const m = p.match(/^⟨([uvn]):([^⟩]+)⟩$/);
    if (m) return <NodeCopy key={i} role={m[1]} name={m[2]} />;
    return <React.Fragment key={i}>{rt(p)}</React.Fragment>;
  });
}

// ---------- Stegene og radene ----------
export function relaxSim() {
  const d = { s: 0, a: Infinity, b: Infinity };
  const pi = { s: null, a: null, b: null };
  const rows = [];
  const steps = [];
  let U = null, V = null, W = null, E = null;
  const addRow = changed => rows.push({ d: { ...d }, pi: { ...pi }, changed });
  const push = o => steps.push(Object.assign({
    row: rows.length - 1, U, V, E, line: null, eq: "", txt: "", cond: null,
    u: U || "–", v: V || "–", w: W === null ? "–" : String(W),
    ud: U ? dvOf(d[U]) : "–", vd: V ? dvOf(d[V]) : "–", vp: V ? (pi[V] || "–") : "–"
  }, o));
  addRow(null);
  push({
    eq: "[[indigo:v]].[[d:d]] > [[sky:u]].[[d:d]] + w(u, v)",
    txt: "Den generelle testen. Vi kjører den for hver kant u → v, én kant om gangen."
  });
  function check(u, v, w) {
    U = u; V = v; W = w; E = u + "-" + v;
    const du = d[u], dvv = d[v], sum = du + w, bedre = sum < dvv;
    push({
      line: "1",
      eq: `⟨v:${v}⟩.[[d:d]] = ${dvOf(dvv)} > ⟨u:${u}⟩.[[d:d]] + w = ${dvOf(du)} + ${w} = ${dvOf(sum)}?`,
      cond: bedre ? "Ja" : "Nei",
      txt: bedre ? `${dvOf(dvv)} er større enn ${dvOf(sum)}, så kanten gir en kortere vei til ${v}.` : `${dvOf(sum)} er ikke mindre enn ${dvOf(dvv)}. Ingen endring.`
    });
    if (!bedre) return;
    d[v] = sum;
    addRow({ node: v, what: "d" });
    push({
      line: "2",
      eq: `⟨v:${v}⟩.[[d:d]] = ⟨u:${u}⟩.[[d:d]] + w = ${dvOf(du)} + ${w} = ${dvOf(sum)}`,
      txt: `Ny, kortere avstand til ${v}. Det er den verdien som lagres.`
    });
    pi[v] = u;
    addRow({ node: v, what: "π" });
    push({
      line: "3",
      eq: `⟨v:${v}⟩.[[purple:π]] = ⟨u:${u}⟩`,
      txt: `Forgjengeren til ${v} er nå ${u}. Pilen ${u} → ${v} er med i treet.`
    });
  }
  check("s", "a", 5);
  check("s", "b", 10);
  check("a", "b", 2);
  check("s", "b", 10);
  U = null; V = null; W = null; E = null;
  push({
    eq: "Ferdig: ⟨n:b⟩.d = ⟨n:a⟩.d + w = 5 + 2 = 7",
    txt: "Alle kantene er sjekket. Korteste vei til ⟨n:b⟩ er ⟨n:s⟩ → ⟨n:a⟩ → ⟨n:b⟩, og π-pilene viser treet."
  });
  return { steps, rows };
}

const DATA = relaxSim();
export const RLX_STEPS = DATA.steps;
export const RLX_ROWS = DATA.rows;

// ---------- Figuren ----------
const CW = 64;        // bredde per kolonne, som i Insertion-Sort
const CELL_H = 74;    // høyde per rad, med plass til π under verdien
const ARROW = 0;

// Grafen øverst i venstre kolonne: samme noder, kanter og markeringer som i tekst og pseudokode.
function RelGraph({ st }) {
  const d = {}, pi = {};
  const row = RLX_ROWS[st.row];
  RLX_NAMES.forEach(n => { d[n] = row.d[n]; pi[n] = row.pi[n]; });
  const nodes = RLX_NAMES.map(n => ({
    id: n, x: RLX_POS[n].x, y: RLX_POS[n].y, state: d[n] !== Infinity ? "g" : "w",
    ringU: st.U === n, ringV: st.V === n, sub: "d=" + dvOf(d[n]), pi: pi[n] || null
  }));
  const edges = RLX_EDGES.map(([a, b, w]) => ({ u: a, v: b, w, kind: st.E === a + "-" + b ? "cur" : pi[b] === a ? "tree" : "plain" }));
  return <SpGraph nodes={nodes} edges={edges} W={420} H={230} />;
}

// Radene: én rad per endring, med d-verdiene i bokser som i Insertion-Sort. Fremtidige rader reserverer plass.
function RelRows({ st }) {
  const frame = col => ({ position: "absolute", left: "50%", marginLeft: -24, top: 2, width: 48, height: 48, boxSizing: "border-box", border: `2px dashed ${col}`, borderRadius: 10 });
  const box = changed => ({ position: "absolute", left: "50%", marginLeft: -20, top: 6, width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, border: `2px solid ${changed ? SPC.d : "var(--fg)"}`, background: "var(--surface)", color: changed ? SPC.d : "var(--fg)", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" });
  const grid = { position: "relative", display: "grid", gridTemplateColumns: `repeat(${RLX_NAMES.length}, ${CW}px)`, height: CELL_H };
  return (
    <div aria-label="Verdiene nedover" style={{ width: RLX_NAMES.length * CW, maxWidth: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${RLX_NAMES.length}, ${CW}px)`, fontSize: 14, fontWeight: 800, color: "var(--muted)", height: 20 }}>
        {RLX_NAMES.map(n => <div key={n} style={{ textAlign: "center" }}>{n}</div>)}
      </div>
      {RLX_ROWS.map((r, idx) => {
        const on = idx === st.row;
        return (
          <div key={idx} data-active={on ? "1" : undefined} style={{ position: "relative", visibility: idx <= st.row ? "visible" : "hidden" }}>
            <div style={grid}>
              {RLX_NAMES.map(n => {
                const k = n;
                const isU = on && st.U === k, isV = on && st.V === k;
                const changed = r.changed && r.changed.node === k && r.changed.what === "d" && on;
                const piChanged = r.changed && r.changed.node === k && r.changed.what === "π" && on;
                return (
                  <div key={k} style={{ position: "relative" }}>
                    {isU && <div style={frame(SPC.u)} />}
                    {isV && <div style={frame(SPC.v)} />}
                    <div style={box(changed)}>{dvOf(r.d[k])}</div>
                    <div style={{ position: "absolute", left: 0, right: 0, top: 52, textAlign: "center", fontSize: 13, fontWeight: 800, color: piChanged ? SPC.pi : "var(--muted)" }}>
                      π = {r.pi[k] || "–"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Variabelpanelet: én linje per variabel, navn og verdi i samme farge. Tankestrek når verdien ikke er satt.
function RelVars({ st }) {
  const line = (name, val, col) => <div style={{ fontSize: 16, fontWeight: 800, color: col }}>{name} = {val}</div>;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
      {line("u", st.u, SPC.u)}
      {line("v", st.v, SPC.v)}
      {line("w", st.w, "#334155")}
      {line("u.d", st.ud, SPC.d)}
      {line("v.d", st.vd, SPC.d)}
      {line("v.π", st.vp, SPC.pi)}
    </div>
  );
}

const CODE_H = 150;
const MIN_EXPL = 104;

export function SimRelax() {
  const S = useSteps(RLX_STEPS.length);
  const cur = Math.min(S.i, RLX_STEPS.length - 1);
  const st = RLX_STEPS[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>RELAX: er det kortere å komme til v via u?</b>
        <span className="counter">Steg {cur + 1}/{RLX_STEPS.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <RelGraph st={st} />
          <div style={{ marginTop: 6 }}>
            <RelRows st={st} />
          </div>
        </div>
        <div style={{ flex: "0 1 340px", minWidth: 280 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= RLX_STEPS.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <div style={{ marginTop: 8, height: CODE_H }}>
            <CodePanel lines={RELAX_CODE} active={active} next={[]} pal={PAL} />
          </div>
          <RelVars st={st} />
          <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: MIN_EXPL, boxSizing: "border-box" }} aria-live="polite">
            <div style={{ fontSize: 17, fontWeight: 800 }}>{relRich(st.eq)}</div>
            {st.txt && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{relRich(st.txt)}</div>}
            {st.cond && <div className="small" style={{ marginTop: 2, fontWeight: 800 }}>Svar: {st.cond}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
