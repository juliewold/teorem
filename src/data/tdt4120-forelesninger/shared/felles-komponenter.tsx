// Migrert fra TDT4120-artifacten (10-felles-komponenter.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { AsymFig } from "./felles-asymptotisk-figur";
import { getExamCards, getLectures } from "../registry";

// ---------- Felles komponenter ----------
// Fargekoder for variabler og begreper (brukes overalt):
// j blå · i lilla · key oransje · A og n turkis · m rosa · k grønn · c og c·g oransje/lilla · n₀ rosa
export function C(props) { return <span className={"c-" + props.c}>{props.children}</span>; }

// Verdiboks: samme utseende som elementene i animasjonen (farge, kantlinje og avrunding).
// Brukes i forklaringer, betingelser, banner og variabler.
export const VB_ROLE_BY_CLS = { "v-p": "p", "v-r": "r", "v-q": "q", "v-x": "key", "v-L": "L", "v-Rt": "Rt", "v-j": "j", "v-i": "i", "v-key": "key", "v-m": "max", "v-k": "k", "v-ptr": "ptr", "v-n": "n", "v-A": "plain", "v-d": "d", "v-C": "C", "v-B": "B", "v-w": "plain", "v-y": "y", "v-z": "z" };
import { VAR_CLS, VARC } from "./felles-farger";
export { VAR_CLS, VARC };
// Ett felles fargesystem: variabelnavnet bestemmer fargen. Alle simuleringer bruker VARC (farger) og VAR_CLS (klasser).
// Fargene er definert én gang i CSS (--v-*, i p1-head.html). Endre dem der.
export function VB(props) {
  // A[indeks] i en boks: A får turkis farge som i kodepanelet, indeksen beholder rollens farge.
  const ch = props.children;
  const m = typeof ch === "string" && ch.match(/^A(\[.+\])$/);
  const content = m ? <><span className="c-teal">A</span>{m[1]}</> : ch;
  return <span className={"vb r-" + (props.role || "plain")}>{content}</span>;
}

// Rik tekst. [[farge:tekst]] gir farget tekst. {{rolle:verdi}} gir en verdiboks.
// Eksempel: {{cmp:5}} > {{key:4}} → Flytt {{moved:5}} mot høyre
// Matematikk: $...$ i tekst blir LaTeX (MathJax). TeX brukes der formelen står direkte i JSX.
// KaTeX (samme som resten av Studienotater). Ugyldig TeX vises som vanlig tekst i stedet for å krasje.
export function katexInto(el, tex, displayMode) {
  // MathJax accepts \textcolor[rgb]{r,g,b} with values 0 to 1. KaTeX needs a hex colour.
  const hex = tex.replace(/\\textcolor\[rgb\]\{([\d.]+),([\d.]+),([\d.]+)\}/g, (_m, r, g, b) =>
    "\\textcolor{#" + [r, g, b].map(v => Math.round(parseFloat(v) * 255).toString(16).padStart(2, "0")).join("") + "}");
  try { katex.render(hex, el, { throwOnError: false, displayMode }); } catch { el.textContent = tex; }
}
export function TeX({ s, block }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    katexInto(el, s, block);
  }, [s, block]);
  return <span ref={ref} className={block ? "tex-block" : "tex"} />;
}
// Vanlig tekst med Θ(…), lg n, n/2, n² gjøres om til LaTeX etter at temaet er vist.
// Simuleringer, pseudokode, eksamen og knapper hoppes over.
export const MATH_SKIP = "pre, code, input, select, textarea, svg, mjx-container, .tex, .tex-block, .pseudo, [data-sim], [aria-live], [role=status]";
export const MATH_RE = /(Θ|Ω|O)\(([^()]*)\)|(lg|log₂) ([a-z])\b|(\d+|n)\/(\d+|n)\b|(n)([²³])/g;
export function innerTex(s) {
  return s.replace(/·/g, "\\cdot ").replace(/−/g, "-").replace(/≤/g, "\\le ").replace(/≥/g, "\\ge ")
    .replace(/⌊/g, "\\lfloor ").replace(/⌋/g, "\\rfloor ").replace(/\blg\s/g, "\\lg ")
    .replace(/([a-zA-Z0-9])²/g, "$1^2").replace(/([a-zA-Z0-9])³/g, "$1^3");
}
export function mathTexOf(m) {
  if (m[1]) return "\\" + ({ "Θ": "Theta", "Ω": "Omega", "O": "mathcal{O}" })[m[1]] + "(" + innerTex(m[2]) + ")";
  if (m[3]) return (m[3] === "log₂" ? "\\log_2 " : "\\lg ") + m[4];
  if (m[5]) return "\\frac{" + m[5] + "}{" + m[6] + "}";
  return m[7] + "^{" + (m[8] === "²" ? "2" : "3") + "}";
}
export function mathifyRoot(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = []; let n;
  while ((n = walker.nextNode())) {
    if (!/[ΘΩO]\(|lg |log₂|\/|²|³/.test(n.nodeValue)) continue;
    if (n.parentElement && !n.parentElement.closest("[data-title]") && n.parentElement.closest(MATH_SKIP)) continue;
    nodes.push(n);
  }
  const fresh = [];
  nodes.forEach(node => {
    const text = node.nodeValue;
    const re = new RegExp(MATH_RE.source, "g");
    const frag = document.createDocumentFragment();
    let last = 0, m, any = false;
    while ((m = re.exec(text))) {
      any = true;
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const sp = document.createElement("span"); sp.className = "tex";
      katexInto(sp, mathTexOf(m), false);
      frag.appendChild(sp); fresh.push(sp);
      last = re.lastIndex;
    }
    if (!any) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
  void fresh;
}
// Formler (mellom $-tegn) blir LaTeX, også inni fargede ord [[farge:...]].
export function mathSplit(s, key) {
  const parts = s.split(/\$([^$]+)\$/); const out = [];
  parts.forEach((p, i) => {
    if (i % 2 === 1) out.push(<TeX key={key + "m" + i} s={p} />);
    else if (p) out.push(<React.Fragment key={key + "t" + i}>{p}</React.Fragment>);
  });
  return out;
}
export function rt(s) {
  if (typeof s !== "string") return s;
  if (s.indexOf("$") < 0 && s.indexOf("[[") < 0) return rtPlain(s);
  const toks = s.split(/(\[\[\w+:[^\]]+\]\])/);
  const out = [];
  toks.forEach((t, i) => {
    if (!t) return;
    const cm = t.match(/^\[\[(\w+):([^\]]+)\]\]$/);
    if (cm) { out.push(<span key={"c" + i} className={"c-" + cm[1]}>{mathSplit(cm[2], "c" + i)}</span>); return; }
    const parts = t.split(/\$([^$]+)\$/);
    parts.forEach((p, j) => {
      if (j % 2 === 1) out.push(<TeX key={"m" + i + "_" + j} s={p} />);
      else if (p) out.push(<React.Fragment key={"t" + i + "_" + j}>{rtPlain(p)}</React.Fragment>);
    });
  });
  return out;
}
export function rtPlain(s) {
  if (typeof s !== "string") return s;
  const out = []; const re = /\[\[(\w+):([^\]]+)\]\]|\{\{(\w+):([^}]+)\}\}/g; let last = 0; let m; let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<span key={"r" + k++} className={"c-" + m[1]}>{m[2]}</span>);
    else out.push(<VB key={"r" + k++} role={m[3]}>{m[4]}</VB>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

export function useStepper(total, speed) {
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

export function StepControls({ s }) {
  return (
    <div className="ctrl">
      <button onClick={s.reset}>⏮ Nullstill</button>
      <button onClick={s.prev} disabled={s.i === 0}>◀ Ett steg tilbake</button>
      {s.playing
        ? <button onClick={s.pause}>⏸ Pause</button>
        : <button className="primary" onClick={s.play}>▶ Animer</button>}
      <button onClick={s.next} disabled={s.i >= s.total - 1}>Ett steg frem ▶</button>
      <span className="muted small">Steg {s.i + 1}/{s.total}</span>
    </div>
  );
}

// Tabell med farget markering. marks: {idx: {top, cls}}. arcs: [{from, to, color, label}] (0-basert).
export function ArrayView({ values, marks, sortedTo, arcs, startAt }) {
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
                {a.label && <text x={mid} y="12" textAnchor="middle" fill={a.color} style={{ fontWeight: 800, fontSize: 12 }}>{a.label}</text>}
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

export const PSEUDO_COL = { p: "v-p", r: "v-r", q: "v-q", x: "v-x", L: "v-L", R: "v-Rt", j: "v-j", i: "v-i", key: "v-key", A: "v-A", n: "v-n", m: "v-m", k: "v-k", u: "v-i", v: "v-n", Q: "v-j", s: "v-A", d: "v-d", f: "v-k", time: "v-m", w: "v-w", S: "v-m", C: "v-C", B: "v-B", l: "v-L", largest: "v-m", y: "v-y", z: "v-z", root: "v-ptr" };

// Fargelegger variabler (samme farger som forklaringene), nøkkelord i fet skrift og kommentarer i grått.
// Pekere og tellere i datastrukturene (S.top, head, tail, prev, next, T.size, T.num) får egne farger.
export const PSEUDO_KW = { for: 1, to: 1, while: 1, and: 1, if: 1, else: 1, return: 1, error: 1 };
export const PSEUDO_TOK = { "S.top": "v-ptr", "Q.head": "v-ptr", "Q.tail": "v-ptr", "L.head": "v-ptr", "x.prev": "v-ptr", "x.next": "v-ptr",
  "head": "v-ptr", "tail": "v-ptr", "prev": "v-ptr", "next": "v-ptr", "top": "v-ptr",
  "T.size": "v-m", "T.num": "v-m", "Q.length": "v-m", "x.key": "",
  "π": "v-pi", "TRUE": "pk", "FALSE": "pk", "NIL": "pk", "allocate": "pk", "free": "pk", "insert": "pk", "with": "pk" };
export const PSEUDO_TOK_RE = new RegExp("(?:\\b(" + Object.keys(PSEUDO_TOK).concat(["for", "to", "while", "and", "if", "else", "return", "error", "key", "A", "i", "j", "n", "m", "k", "u", "v", "Q", "s", "d", "f", "time", "w", "S", "p", "q", "r", "x", "L", "R", "C", "B", "l", "largest", "y", "z", "root"])
  .sort((x, y) => y.length - x.length).map(t => t.replace(/[.]/g, "\\.")).join("|") + ")\\b|(π))", "g");
export function colorPseudo(text, pal) {
  if (pal) return colorPseudoPal(text, pal);
  const ci = text.indexOf("//");
  const code = ci >= 0 ? text.slice(0, ci) : text;
  const com = ci >= 0 ? text.slice(ci) : "";
  const out = [];
  let last = 0, idx = 0, m;
  PSEUDO_TOK_RE.lastIndex = 0;
  while ((m = PSEUDO_TOK_RE.exec(code))) {
    const t = m[1] || m[2];
    if (m.index > last) out.push(<span key={"t" + idx++}>{code.slice(last, m.index)}</span>);
    let cls;
    if (Object.prototype.hasOwnProperty.call(PSEUDO_TOK, t)) cls = PSEUDO_TOK[t];
    else if (PSEUDO_COL[t]) cls = PSEUDO_COL[t];
    else if (PSEUDO_KW[t]) cls = "pk";
    out.push(cls ? <span key={"t" + idx++} className={cls}>{t}</span> : <span key={"t" + idx++}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < code.length) out.push(<span key={"t" + idx++}>{code.slice(last)}</span>);
  if (com) out.push(<span key="com" className="pcom">{com}</span>);
  return out;
}

// Valgfri, lokal palett (opt-in). pal: { navn: CSS-klasse }. Nøkkelord vises i fet skrift som ellers.
export function colorPseudoPal(text, pal) {
  const esc = k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const names = Object.keys(pal).sort((a, b) => b.length - a.length);
  const all = names.concat(["for", "to", "downto", "while", "and", "or", "if", "else", "return"]);
  const re = new RegExp("(?<![A-Za-zÆØÅæøå0-9])(" + all.map(esc).join("|") + ")(?![A-Za-zÆØÅæøå0-9])", "g");
  const out = [];
  let last = 0, idx = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<span key={"t" + idx++}>{text.slice(last, m.index)}</span>);
    const t = m[1];
    out.push(<span key={"t" + idx++} className={Object.prototype.hasOwnProperty.call(pal, t) ? pal[t] : "pk"}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(<span key={"t" + idx++}>{text.slice(last)}</span>);
  return out;
}

export function Pseudo({ lines, active, title }) {
  const act = active || [];
  return (
    <div className="pseudo" role="region" aria-label="Pseudokode">
      {title && <div style={{ fontWeight: 800, marginBottom: 4 }}>{title}</div>}
      {lines.map((ln, k) => (
        <span key={k} className={"ln" + (ln.n !== null && act.indexOf(ln.n) >= 0 ? " active" : "")}
          style={{ paddingLeft: 8 + (ln.d || 0) * 22 + "px" }}>
          <span className="num">{ln.n !== null ? ln.n : ""}</span>{colorPseudo(ln.t)}
        </span>
      ))}
    </div>
  );
}

// items: [[navn, verdi, klasse]] der klasse er v-j, v-i, v-key, v-m, v-k eller v-n
export function Vars({ items, plain }) {
  // plain: verdien vises som farget tekst i variabelens farge, uten boks (brukes der det er bestilt).
  return (
    <div className="vars">
      {items.map((it, k) => {
        // it[4]: valgfri klasse som går foran VAR_CLS (brukes av forelesning 8). Andre kall er uendret.
        const cls = it[4] || VAR_CLS[it[0]] || it[2] || "";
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

export function Legend({ items }) {
  return (
    <div className="legend" aria-label="Forklaring til fargene">
      {items.map((it, k) => (
        <span key={k}><i style={{ background: it.color }} />{it.name}</span>
      ))}
    </div>
  );
}

// Nummerert løsning med fargede steg
export function Steps({ steps }) {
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
export function VisBlock({ vis }) {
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
export function TemaPlan({ hva }) {
  return <p style={{ margin: "2px 0 12px", fontSize: 16, lineHeight: 1.5 }}>Her lærer du å {rt(hva)}</p>;
}

// Viser hvordan kjøretiden kommer ut av koden: koden, hvor mange ganger hver linje kjøres, og regningen.
// code: [[linjenummer, tekst], ...]. rows: [{ line, code, counts: [..], why }]. sums: [tekst, ...].
export function RuntimeDerivation({ title, code, cols, rows, sums, result, lineColors }) {
  const lc = (k) => (lineColors && lineColors[String(k)] ? "c-" + lineColors[String(k)] : "");
  return (
    <div style={{ border: "2px solid var(--line)", borderRadius: 14, padding: "10px 12px", margin: "12px 0", background: "var(--card)", fontSize: 15, lineHeight: 1.5 }}>
      <b style={{ fontSize: 16 }}>Slik finner du kjøretiden: {title}</b>
      <div className="pseudo" style={{ margin: "8px 0" }}>
        {code.map((l, k) => (
          <span key={k} className="ln"><span className={"num " + lc(l[0])} style={{ fontWeight: 800 }}>{l[0]}</span>{colorPseudo(l[1])}</span>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ fontSize: 14 }}>
        <thead><tr><th>Linje</th><th>Kode</th>{cols.map((c, k) => <th key={k}>{c}</th>)}<th>Hvorfor</th></tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              <td><b className={lc(r.line)}>{r.line}</b></td><td style={{ whiteSpace: "pre" }}>{colorPseudo(r.code)}</td>
              {r.counts.map((c, j) => <td key={j}><span className={lc(r.line)} style={{ fontWeight: 800 }}>{rt(c)}</span></td>)}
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

export function Why({ children }) {
  return <div className="why"><strong>Hvorfor trenger du dette?</strong><div>{children}</div></div>;
}

export function SolutionBlock({ card }) {
  return (
    <div className="sol">
      {card.vis && <h4>Figur</h4>}
      {card.vis && <VisBlock vis={card.vis} />}
      {card.fig && <AsymFig {...card.fig} />}
      <h4>Steg for steg</h4>
      <Steps steps={card.steps} />
      <h4>Slik tenker du</h4>
      <ul className="plain">{card.thinking.map((t, k) => <li key={k}>{rt(t)}</li>)}</ul>
      <h4>Misforståelser bak de gale svarene</h4>
      <ul className="plain">{card.traps.map((t, k) => <li key={k}><span className="c-red">{rt(t.t)}:</span> {rt(t.why)}</li>)}</ul>
      <h4>Slik kunne du skrevet på eksamen</h4>
      <div className="answer">{rt(card.answer)}</div>
    </div>
  );
}

// Kort med flere riktige svar: avkrysningsbokser, og svaret vises etter "Sjekk svar".
export function MultiExamCard({ card }) {
  const [sel, setSel] = React.useState({});
  const [checked, setChecked] = React.useState(false);
  const allOk = card.options.every((o, k) => !!sel[k] === !!o.ok);
  const src = card.source;
  return (
    <article className="card exam" id={card.id}>
      <div className="exam-head">
        <span className="tag">{card.practice ? "Øving " + (card.ovNo || "3") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + card.oppg}</span>
        {card.support && <span className="tag" style={{ background: "var(--amber-soft)", color: "var(--amber)" }}>Støttestoff</span>}
        {card.practice && <span className="tag" style={{ background: "var(--green-soft)", color: "var(--green)" }}>Øving, ikke eksamen</span>}
        <span className="muted small">Forelesning {card.lecture} · {card.later ? card.later : "Tema " + card.theme}</span>
      </div>
      <h2>{rt(card.title)}</h2>
      <div className="orig">
        <div className="orig-label">Original oppgavetekst</div>
        {card.text.map((p, k) => <p key={k}>{rt(p)}</p>)}
        {card.code && (
          <div className="pseudo" style={{ marginTop: 8 }}>
            {card.code.map((c, k) => <span className="ln" key={k}>{colorPseudo(c)}</span>)}
          </div>
        )}
      </div>
      <p className="small muted">
        Kilde: <a href={src.oppgUrl} target="_blank" rel="noopener noreferrer">{src.oppg}</a>
        {" · "}Løsningsforslag: {src.losn}
      </p>
      {card.note && <p className="small muted">{rt(card.note)}</p>}
      <p><strong>Kryss av for alle svar som er riktige:</strong></p>
      <div className="opts">
        {card.options.map((o, k) => {
          const on = !!sel[k];
          let cls = "opt";
          if (checked) {
            if (o.ok) cls += " right";
            else if (on) cls += " wrong";
          }
          return (
            <button key={k} className={cls} disabled={checked} aria-pressed={on}
              onClick={() => setSel(prev => ({ ...prev, [k]: !prev[k] }))}>
              {on ? "☑ " : "☐ "}{rt(o.t)}
            </button>
          );
        })}
      </div>
      {!checked && (
        <div className="row" style={{ marginTop: 12 }}>
          <button onClick={() => setChecked(true)}>Sjekk svar</button>
        </div>
      )}
      {checked && (
        <div>
          <div className={"verdict " + (allOk ? "ok" : "bad")}>
            {allOk ? "Riktig! Alle svarene stemmer." : "Ikke helt. Grønne svar er riktige. Røde er valgt, men feil."}
          </div>
          <SolutionBlock card={card} />
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => { setSel({}); setChecked(false); }}>Nullstill og prøv igjen</button>
          </div>
        </div>
      )}
    </article>
  );
}

// Eksamenskortet kan åpnes og lukkes. Tittel og kilde vises når det er lukket.
export function ExamCard({ card }) {
  const tag = card.practice ? "Øving " + (card.ovNo || "3") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + card.oppg;
  return (
    <details className="exam-fold">
      <summary><span className="tag">{tag}</span><span>{rt(card.title)}</span></summary>
      {card.multi ? <MultiExamCard card={card} /> : <SingleExamCard card={card} />}
    </details>
  );
}

export function SingleExamCard({ card }) {
  const [pick, setPick] = React.useState(null);
  const right = card.options.findIndex(o => o.ok);
  const done = pick !== null;
  const ok = pick === right;
  const src = card.source;
  return (
    <article className="card exam" id={card.id}>
      <div className="exam-head">
        <span className="tag">{card.practice ? "Øving " + (card.ovNo || "2a") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + card.oppg}</span>
        {card.support && <span className="tag" style={{ background: "var(--amber-soft)", color: "var(--amber)" }}>Støttestoff</span>}
        {card.practice && <span className="tag" style={{ background: "var(--green-soft)", color: "var(--green)" }}>Øving, ikke eksamen</span>}
        <span className="muted small">Forelesning {card.lecture} · {card.later ? card.later : "Tema " + card.theme}</span>
      </div>
      <h2>{rt(card.title)}</h2>
      <div className="orig">
        <div className="orig-label">Original oppgavetekst</div>
        {card.text.map((p, k) => <p key={k}>{rt(p)}</p>)}
        {card.code && (
          <div className="pseudo" style={{ marginTop: 8 }}>
            {card.code.map((c, k) => <span className="ln" key={k}>{colorPseudo(c)}</span>)}
          </div>
        )}
      </div>
      <p className="small muted">
        Kilde: <a href={src.oppgUrl} target="_blank" rel="noopener noreferrer">{src.oppg}</a>
        {" · "}Løsningsforslag: {src.losn}
      </p>
      {card.note && <p className="small muted">{rt(card.note)}</p>}
      {card.ownOptions && <p className="small muted">Svaralternativene er laget av meg, ikke fra eksamen. Ett er riktig.</p>}
      <p><strong>Velg ett svar:</strong></p>
      <div className="opts">
        {card.options.map((o, k) => {
          let cls = "opt";
          if (done) {
            if (k === right) cls += " right";
            else if (k === pick) cls += " wrong";
          }
          return <button key={k} className={cls} disabled={done} onClick={() => setPick(k)}>{rt(o.t)}</button>;
        })}
      </div>
      {done && (
        <div>
          <div className={"verdict " + (ok ? "ok" : "bad")}>
            {ok ? "Riktig!" : "Ikke riktig. Det riktige svaret er markert med grønt."}
          </div>
          {!ok && <p className="small">Du valgte: <span className="c-red">{rt(card.options[pick].t)}</span></p>}
          <SolutionBlock card={card} />
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => setPick(null)}>Nullstill og prøv igjen</button>
          </div>
        </div>
      )}
    </article>
  );
}

// Viser eksamenskort i et tema. Samme kort gjenbrukes i eksamensbanken.
export function ExamSection({ ids, title }) {
  const all = getExamCards() || [];
  const cards = ids.map(id => all.find(c => c.id === id)).filter(Boolean);
  if (!cards.length) return null;
  return (
    <section aria-label="Eksamensoppgaver">
      <h3>{title || "Eksamensoppgaver til dette temaet"}</h3>
      <p className="muted small">Velg et svar først. Løsningen vises etterpå.</p>
      {cards.map(c => <ExamCard key={c.id} card={c} />)}
    </section>
  );
}

export function ExamBank() {
  const all = getExamCards() || [];
  const [lec, setLec] = React.useState("alle");
  const [theme, setTheme] = React.useState("alle");
  const [year, setYear] = React.useState("alle");
  const [idx, setIdx] = React.useState(0);
  const LECS = getLectures() || {};
  const THEMES = Object.keys(LECS).flatMap(k => LECS[k].themes.map(t => ({ key: k + "-" + t.id, lec: k, id: t.id, title: t.title })));
  const years = Array.from(new Set(all.map(c => c.year))).sort((a, b) => b - a);
  const list = all.filter(c =>
    (lec === "alle" || String(c.lecture) === lec) &&
    (theme === "alle" || (String(c.lecture) + "-" + String(c.theme)) === theme) &&
    (year === "alle" || String(c.year) === year));
  const cur = list[Math.min(idx, Math.max(0, list.length - 1))];
  const setFilter = (fn) => { fn(); setIdx(0); };
  return (
    <div>
      <h1>Eksamensbanken</h1>
      <p className="lead">Alle eksamenskortene samlet. Det er de samme kortene som ligger i undervisningen. Vis én oppgave om gangen.</p>
      <div className="bank-filter">
        <label>Forelesning
          <select value={lec} onChange={e => setFilter(() => setLec(e.target.value))}>
            <option value="alle">Alle tilgjengelige</option>
            {Object.keys(LECS).map(k => <option key={k} value={k}>Forelesning {LECS[k].no}: {LECS[k].title}</option>)}
          </select>
        </label>
        <label>Tema
          <select value={theme} onChange={e => setFilter(() => setTheme(e.target.value))}>
            <option value="alle">Alle temaer</option>
            {THEMES.map(t => <option key={t.key} value={t.key}>Forelesning {t.lec}, tema {t.id}: {t.title}</option>)}
          </select>
        </label>
        <label>Eksamenssett
          <select value={year} onChange={e => setFilter(() => setYear(e.target.value))}>
            <option value="alle">Alle sett</option>
            {years.map(y => <option key={y} value={String(y)}>{y}</option>)}
          </select>
        </label>
      </div>
      {list.length === 0 && <p className="card">Ingen oppgaver passer til valget.</p>}
      {cur && (
        <>
          <div className="row" style={{ justifyContent: "space-between", margin: "10px 0" }}>
            <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}>◀ Forrige oppgave</button>
            <span className="counter">Oppgave {idx + 1} av {list.length}</span>
            <button onClick={() => setIdx(i => Math.min(list.length - 1, i + 1))} disabled={idx >= list.length - 1}>Neste oppgave ▶</button>
          </div>
          <ExamCard key={cur.id} card={cur} />
        </>
      )}
    </div>
  );
}

