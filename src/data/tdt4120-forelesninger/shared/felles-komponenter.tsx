// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import * as React from "react";
import { LectureFold, SimPlayLabel } from "../../../components/lecture/LectureContent/LectureContent";
import katex from "katex";
import "katex/dist/katex.min.css";
import { AsymFig } from "./felles-asymptotisk-figur";
import { examQuestionNumber } from "../eksamen/examBankData";
import { ExamBankRating } from "../eksamen/examBankProgress";
import { getExamCards } from "./registry-hook";
import { checkBankAnswer, getBankSolution } from "../eksamen/examBankServer";
import { AuthContext } from "../../../context/AuthContext/AuthContext";

// ---------- Felles komponenter ----------
// Fargekoder for variabler og begreper (brukes overalt):
// j blå · i lilla · key oransje · A og n turkis · m rosa · k grønn · c og c·g oransje/lilla · n₀ rosa
export function C(props) { return <span className={"c-" + props.c}>{props.children}</span>; }

// Verdiboks: samme utseende som elementene i animasjonen (farge, kantlinje og avrunding).
// Brukes i forklaringer, betingelser, banner og variabler.
import { VB, TeX, rt, rtPlain, mathSplit, mathifyRoot, katexInto, innerTex, mathTexOf, MATH_SKIP, MATH_RE, VB_ROLE_BY_CLS, medNotasjon } from "./felles-tekst";
import { VAR_CLS, VARC } from "./felles-farger";
export { VAR_CLS, VARC };
export { VB, TeX, rt, rtPlain, mathSplit, mathifyRoot, katexInto, innerTex, mathTexOf, MATH_SKIP, MATH_RE, VB_ROLE_BY_CLS };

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
      <button className={s.playing ? undefined : "primary"} onClick={s.playing ? s.pause : s.play}>
        <SimPlayLabel playing={s.playing} play="▶ Animer" />
      </button>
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
  // Linjer med senket eller hevet skrift deles først, så merkene ikke vises som tegn.
  const biter = medNotasjon(text, (tekst, key) => <React.Fragment key={key}>{colorPseudoBit(tekst, pal)}</React.Fragment>);
  return biter;
}
function colorPseudoBit(text, pal) {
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
    <div style={{ border: "2px solid var(--line)", borderRadius: 14, padding: "10px 12px", margin: "12px 0", background: "var(--card)" }}>
      <b>Slik finner du kjøretiden: {title}</b>
      <div className="pseudo" style={{ margin: "8px 0" }}>
        {code.map((l, k) => (
          <span key={k} className="ln"><span className={"num " + lc(l[0])} style={{ fontWeight: 800 }}>{l[0]}</span>{colorPseudo(l[1])}</span>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
      <table className="tab">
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

// Løsningsforslaget kommer fra databasen. Klientkoden har ikke løsningsfeltene.
export function SolutionBlock({ solution }) {
  const s = solution;
  return (
    <div className="sol">
      {s.note && <p className="small muted">{rt(s.note)}</p>}
      {s.vis && <h4>Figur</h4>}
      {s.vis && <VisBlock vis={s.vis} />}
      {s.fig && <AsymFig {...s.fig} />}
      <h4>Steg for steg</h4>
      <Steps steps={s.steps ?? []} />
      {s.thinking && s.thinking.length > 0 && (
        <>
          <h4>Slik tenker du</h4>
          <ul className="plain">{s.thinking.map((t, k) => <li key={k}>{rt(t)}</li>)}</ul>
        </>
      )}
      {s.traps && s.traps.length > 0 && (
        <>
          <h4>Misforståelser bak de gale svarene</h4>
          <ul className="plain">{s.traps.map((t, k) => <li key={k}><span className="c-red">{rt(t.t)}:</span> {rt(t.why)}</li>)}</ul>
        </>
      )}
      <h4>Slik kunne du skrevet på eksamen</h4>
      <div className="answer">{rt(s.answer ?? "")}</div>
    </div>
  );
}

// Henter løsningsforslaget for ett kort når det vises. Feil vises som en kort melding.
export function BankSolution({ cardId }) {
  const [state, setState] = React.useState({ status: "loading", solution: null });
  React.useEffect(() => {
    let alive = true;
    setState({ status: "loading", solution: null });
    getBankSolution(cardId).then(
      solution => { if (alive) setState({ status: "ready", solution }); },
      error => { if (alive) setState({ status: "error", solution: null, message: error?.message }); },
    );
    return () => { alive = false; };
  }, [cardId]);
  if (state.status === "loading") return <p className="small muted">Laster løsningsforslaget…</p>;
  if (state.status === "error") return <p className="small c-red">{state.message || "Løsningsforslaget kunne ikke lastes. Prøv igjen."}</p>;
  return <SolutionBlock solution={state.solution} />;
}

// Kort med flere riktige svar: avkrysningsbokser, og svaret vises etter "Sjekk svar".
function ExamSource({ source }) {
  const archiveUrl = name => /^\d{4}\.(aug|nov|des)\.tdt4120\.(oppg|losn)\.no\.pdf$/.test(name)
    ? "https://algdat.idi.ntnu.no/arkiv/" + name : undefined;
  const questionUrl = archiveUrl(source.oppg) ?? source.oppgUrl;
  const solutionUrl = archiveUrl(source.losn);
  return (
    <p className="small muted">
      Kilde: <a href={questionUrl} target="_blank" rel="noopener noreferrer">{source.oppg}</a>
      {" · "}Løsningsforslag: {solutionUrl
        ? <a href={solutionUrl} target="_blank" rel="noopener noreferrer">{source.losn}</a>
        : source.losn}
    </p>
  );
}

// Header of an exam card. Inside a fold the source label and title already sit in the summary, so only
// the badges remain, and the lecture and topic line only where the card is shown outside its own topic.
function ExamHead({ card, inFold, showTopic }) {
  const label = card.practice ? "Øving " + (card.ovNo || "3") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + examQuestionNumber(card);
  const badges = <>
    {card.support && <span className="tag" style={{ background: "var(--amber-soft)", color: "var(--amber)" }}>Støttestoff</span>}
    {card.practice && <span className="tag" style={{ background: "var(--green-soft)", color: "color-mix(in srgb, var(--green) 85%, var(--fg))" }}>Øving, ikke eksamen</span>}
  </>;
  const topic = <span className="muted small">Forelesning {card.lecture} · {card.later ? card.later : "Tema " + (card.temaNummer ?? card.theme)}</span>;
  if (!inFold) {
    return (
      <>
        <div className="exam-head"><span className="tag">{label}</span>{badges}{topic}</div>
        <h2>{rt(card.title)}</h2>
      </>
    );
  }
  if (!card.support && !card.practice && !showTopic) return null;
  return <div className="exam-head">{badges}{showTopic && topic}</div>;
}

function MultiExamCardView({ card, standalone = false, className = "", inFold = false, showTopic = false }) {
  const [sel, setSel] = React.useState({});
  const [verdict, setVerdict] = React.useState(null);
  const [checking, setChecking] = React.useState(false);
  const [checkError, setCheckError] = React.useState("");
  const [showSolution, setShowSolution] = React.useState(false);
  const checked = verdict !== null;
  const correct = new Set(verdict ? verdict.correctChoices : []);
  const allOk = checked && verdict.correct;
  const check = async () => {
    setChecking(true);
    setCheckError("");
    try {
      const chosen = card.options.map((_, k) => k).filter(k => !!sel[k]);
      setVerdict(await checkBankAnswer(card.id, chosen));
    } catch (error) {
      setCheckError(error.message);
    } finally {
      setChecking(false);
    }
  };
  const src = card.source;
  return (
    <article className={["card exam", className].filter(Boolean).join(" ")} id={card.id}>
      <ExamHead card={card} inFold={inFold} showTopic={showTopic} />
      <div className="orig">
        <div className="orig-label">Original oppgavetekst</div>
        {card.text.map((p, k) => <p key={k}>{rt(p)}</p>)}
        {card.figure && <div className="exam-fig" style={{ margin: "8px 0", maxWidth: 420 }}>{card.figure}</div>}
        {card.code && (
          <div className="pseudo" style={{ marginTop: 8 }}>
            {card.code.map((c, k) => <span className="ln" key={k}>{colorPseudo(c)}</span>)}
          </div>
        )}
      </div>
      <ExamSource source={src} />
      {card.note && <p className="small muted">{rt(noteWithoutOptionOrigin(card))}</p>}
      <p><strong>Kryss av for alle svar som er riktige:</strong></p>
      <div className="opts">
        {card.options.map((o, k) => {
          const on = !!sel[k];
          let cls = "opt";
          if (checked) {
            if (correct.has(k)) cls += " right";
            else if (on) cls += " wrong";
          }
          return (
            <button key={k} className={cls} disabled={checked || checking} aria-pressed={on}
              onClick={() => setSel(prev => ({ ...prev, [k]: !prev[k] }))}>
              {on ? "☑ " : "☐ "}{rt(o.t)}
            </button>
          );
        })}
      </div>
      {!checked && (
        <div className="row" style={{ marginTop: 12 }}>
          <button onClick={check} disabled={checking}>Sjekk svar</button>
          {checkError && <p className="small c-red">{checkError}</p>}
        </div>
      )}
      {checked && (
        <div>
          <div className={"verdict " + (allOk ? "ok" : "bad")}>
            {allOk ? "Riktig! Alle svarene stemmer." : "Ikke helt. Grønne svar er riktige. Røde er valgt, men feil."}
          </div>
          <BankSolution cardId={card.id} />
          {!standalone && <ExamBankRating card={card} />}
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => { setSel({}); setVerdict(null); setShowSolution(false); }}>Nullstill og prøv igjen</button>
          </div>
        </div>
      )}
      {standalone && !checked && (
        <button type="button" aria-expanded={showSolution} onClick={() => setShowSolution(value => !value)}>
          {showSolution ? "Skjul løsningsforslag" : "Vis løsningsforslag"}
        </button>
      )}
      {!checked && showSolution && <BankSolution cardId={card.id} />}
    </article>
  );
}

// Svarstatus hører til én oppgave og én innlogget bruker. Nøkkelen nullstiller visningen ved oppgavebytte
// og brukerskifte, slik at en gammel kontroll eller et gammelt løsningsforslag ikke blir stående.
function useExamCardKey(card) {
  const user = React.useContext(AuthContext).user;
  return card.id + ":" + (user?.id ?? "anonym");
}

export function MultiExamCard(props) {
  const key = useExamCardKey(props.card);
  return <MultiExamCardView key={key} {...props} />;
}

export function SingleExamCard(props) {
  const key = useExamCardKey(props.card);
  return <SingleExamCardView key={key} {...props} />;
}

// Eksamenskortet kan åpnes og lukkes. Tittel og kilde vises når det er lukket.
export function ExamCard({ card, open = false, standalone = false, className = "", showTopic = false }) {
  const inFold = !standalone;
  const content = card.multi ? <MultiExamCard card={card} standalone={standalone} className={className} inFold={inFold} showTopic={showTopic} /> : <SingleExamCard card={card} standalone={standalone} className={className} inFold={inFold} showTopic={showTopic} />;
  if (standalone) return content;
  const tag = card.practice ? "Øving " + (card.ovNo || "3") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + examQuestionNumber(card);
  return (
    <LectureFold className="exam-fold" tag={tag} title={rt(card.title)} open={open}>{content}</LectureFold>
  );
}

// Kortene skriver ofte «Alternativene er skrevet for denne repetisjonen.» i notatet. Når kortet har ownOptions,
// sier den egen linjen det samme, så setningen fjernes fra notatet for ikke å gjenta den.
export function noteWithoutOptionOrigin(card) {
  if (!card.ownOptions || typeof card.note !== "string") return card.note;
  return card.note.replace(/\s*Alternativene er skrevet for denne repetisjonen\.?/g, "").trim() || card.note;
}

function SingleExamCardView({ card, standalone = false, className = "", inFold = false, showTopic = false }) {
  const [pick, setPick] = React.useState(null);
  const [verdict, setVerdict] = React.useState(null);
  const [checking, setChecking] = React.useState(false);
  const [checkError, setCheckError] = React.useState("");
  const [showSolution, setShowSolution] = React.useState(false);
  const done = verdict !== null;
  const right = done && verdict.correctChoices.length ? verdict.correctChoices[0] : -1;
  const ok = done && verdict.correct;
  const choose = async (k) => {
    setPick(k);
    setChecking(true);
    setCheckError("");
    try {
      setVerdict(await checkBankAnswer(card.id, [k]));
    } catch (error) {
      setPick(null);
      setCheckError(error.message);
    } finally {
      setChecking(false);
    }
  };
  const src = card.source;
  return (
    <article className={["card exam", className].filter(Boolean).join(" ")} id={card.id}>
      <ExamHead card={card} inFold={inFold} showTopic={showTopic} />
      <div className="orig">
        <div className="orig-label">Original oppgavetekst</div>
        {card.text.map((p, k) => <p key={k}>{rt(p)}</p>)}
        {card.figure && <div className="exam-fig" style={{ margin: "8px 0", maxWidth: 420 }}>{card.figure}</div>}
        {card.code && (
          <div className="pseudo" style={{ marginTop: 8 }}>
            {card.code.map((c, k) => <span className="ln" key={k}>{colorPseudo(c)}</span>)}
          </div>
        )}
      </div>
      <ExamSource source={src} />
      {card.note && <p className="small muted">{rt(noteWithoutOptionOrigin(card))}</p>}
      {card.ownOptions && <p className="small muted">Svaralternativene er utarbeidet av Teorem og er ikke fra den originale eksamenen. Ett alternativ er riktig.</p>}
      <p><strong>Velg ett svar:</strong></p>
      <div className="opts">
        {card.options.map((o, k) => {
          let cls = "opt";
          if (done) {
            if (k === right) cls += " right";
            else if (k === pick) cls += " wrong";
          }
          return <button key={k} className={cls} disabled={done || checking} onClick={() => choose(k)}>{rt(o.t)}</button>;
        })}
      </div>
      {checkError && <p className="small c-red">{checkError}</p>}
      {done && (
        <div>
          <div className={"verdict " + (ok ? "ok" : "bad")}>
            {ok ? "Riktig!" : "Ikke riktig. Det riktige svaret er markert med grønt."}
          </div>
          {!ok && <p className="small">Du valgte: <span className="c-red">{rt(card.options[pick].t)}</span></p>}
          <BankSolution cardId={card.id} />
          {!standalone && <ExamBankRating card={card} />}
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => { setPick(null); setVerdict(null); setShowSolution(false); }}>Nullstill og prøv igjen</button>
          </div>
        </div>
      )}
      {standalone && !done && (
        <button type="button" aria-expanded={showSolution} onClick={() => setShowSolution(value => !value)}>
          {showSolution ? "Skjul løsningsforslag" : "Vis løsningsforslag"}
        </button>
      )}
      {!done && showSolution && <BankSolution cardId={card.id} />}
    </article>
  );
}

// Viser eksamenskort i et tema. Samme kort gjenbrukes i eksamensbanken.
export function ExamSection({ ids, title, lecture }) {
  const all = getExamCards() || [];
  const cards = ids.map(id => all.find(c => c.id === id && (lecture == null || String(c.lecture) === String(lecture)))).filter(Boolean);
  if (!cards.length) return null;
  return (
    <section aria-label="Eksamensoppgaver">
      <h3>{title || "Eksamensoppgaver til dette temaet"}</h3>
      <p className="muted small">Velg et svar først. Løsningen vises etterpå.</p>
      {cards.map(c => <ExamCard key={c.id} card={c} />)}
    </section>
  );
}



// Pseudokode-blokk uten nummerering (brukes i forelesning 3 og 9). Flyttet hit fra forelesning 9 for å bryte importsyklusen.
export function MstPseudo({ lines }) {
  return (
    <div className="pseudo" style={{ margin: "8px 0", fontSize: 15 }}>
      {lines.map((l, k) => <div key={k} style={{ whiteSpace: "pre" }}>{colorPseudo(l)}</div>)}
    </div>
  );
}
