// Binærsøk (forelesning 3), etter Insertion-Sort-standarden.
// Én horisontal rad med tallboksene. Søkeområdet [p..r] er tydelig, og elementene utenfor dimmes.
// Farger: p brun, q turkis, r grønn, v indigo, A[q] turkis (samme i figur, pseudokode, variabelpanel og gul boks).
import { Fragment, useContext, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { BS_A, BS_V, BS_CODE } from "../shared/felles-simuleringer-clrs";
import type { CodeLine, NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// Farger for variablene. I kodevinduet brukes lysere varianter, siden vinduet alltid er mørkt.
const BS_VARC: Record<string, string> = { p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", v: "var(--v-B)", A: "var(--v-A)" };
// Lys fyllfarge for hver variabel, brukt i tallbokser, piller og variabelpanelet.
const BS_SOFT: Record<string, string> = { p: "rgba(146, 64, 14, 0.16)", q: "rgba(14, 116, 144, 0.16)", r: "rgba(22, 163, 74, 0.16)", v: "rgba(79, 70, 229, 0.16)", A: "rgba(15, 148, 136, 0.16)" };
const BS_WIN = { "--v-p": "#e0b07a", "--v-q": "#67e8f9", "--v-r": "#7ee69b", "--v-B": "#a5b4fc", "--v-A": "#5ee0d2" } as CSSProperties;

/** Name, value and colour in the variable panel. */
type Variable = [name: string, value: number, colour: string];
type Step = {
  p: number; r: number; q: number | null; found: number | null;
  line: string | null; nxt: NextLine[]; eq: string; txt: string; cond: string;
  vars: Variable[]; counters: [string, number][];
};

/** The iterative version (Bisect′). */
export const BISECT_ITERATIVE_CODE: CodeLine[] = [
  "while p ≤ r", "  q = ⌊(p + r)/2⌋", "  if v == A[q]", "    return q", "  else if v < A[q]", "    r = q − 1", "  else p = q + 1", "return nil",
].map((t, k) => ({ n: String(k + 1), ln: k + 1, t }));

// Steg for steg. Hvert steg har p, r, q, found, og tekst som bruker de samme fargene som figuren.
function searchSteps(A: number[], v: number): Step[] {
  const n = A.length, out: Step[] = [];
  let p = 1, r = n, q: number | null = null, cmp = 0, found: number | null = null;
  const varsNow = () => {
    const l: Variable[] = [["p", p, BS_VARC.p], ["r", r, BS_VARC.r]];
    if (q !== null) { l.push(["q", q, BS_VARC.q]); l.push(["A[q]", A[q - 1], BS_VARC.A]); }
    l.push(["v", v, BS_VARC.v]);
    return l;
  };
  const push = (o: Partial<Step>) => out.push({
    p, r, q, found, line: null, nxt: [], eq: "", txt: "", cond: "", vars: varsNow(),
    counters: [["Sammenligninger", cmp]], ...o,
  });

  push({ eq: `Vi leter etter [[v:v]] = [[vv:${v}]] i den sorterte tabellen.`, txt: `Hele tabellen er søkeområdet til å begynne med: plass [[ip:1]] til [[ir:${n}]].` });

  for (;;) {
    q = null;
    if (p > r) {
      push({ line: "8", eq: "return nil", txt: "Søkeområdet er tomt. Vi har sjekket alle plasser, så v står ikke i A.", cond: "" });
      return out;
    }
    push({
      line: "1", eq: `[[p:p]] ≤ [[r:r]]?   [[ip:${p}]] ≤ [[ir:${r}]]`,
      txt: `Søkeområdet er plass [[ip:${p}]] til [[ir:${r}]]. Så lenge p ≤ r er det minst ett tall igjen.`,
      cond: "Ja", nxt: [{ n: "2", c: "ja", tag: "sant → finn midten" }]
    });
    q = Math.floor((p + r) / 2);
    push({
      line: "2", eq: `[[q:q]] = ⌊([[p:p]] + [[r:r]]) / 2⌋ = ⌊([[ip:${p}]] + [[ir:${r}]]) / 2⌋ = [[iq:${q}]]`,
      txt: `Midten er plass [[iq:${q}]]. Tallet der er [[vq:${A[q - 1]}]].`
    });
    cmp++;
    const Aq = A[q - 1];
    const eq = v === Aq;
    push({
      line: "3", eq: `[[v:v]] == A[[[q:q]]]?   [[vv:${v}]] == [[vq:${Aq}]]?`,
      txt: eq ? `[[vq:${Aq}]] er [[vv:${v}]]. Vi har funnet v.` : `[[vq:${Aq}]] er ikke [[vv:${v}]]. Vi må lete videre.`,
      cond: eq ? "Ja" : "Nei",
      nxt: eq ? [{ n: "4", c: "ja", tag: "sant → return q" }] : [{ n: "5", c: "nei", tag: "usant → sjekk mindre eller større" }]
    });
    if (eq) {
      found = q;
      push({ line: "4", eq: `return [[q:q]] = ${q}`, txt: `v står på plass [[iq:${q}]].`, cond: "" });
      return out;
    }
    const lt = v < Aq;
    push({
      line: "5", eq: `[[v:v]] < A[[[q:q]]]?   [[vv:${v}]] < [[vq:${Aq}]]?`,
      txt: lt
        ? `[[vv:${v}]] er mindre enn [[vq:${Aq}]]. Hvis v finnes, må den ligge til venstre for plass [[iq:${q}]].`
        : `[[vv:${v}]] er større enn [[vq:${Aq}]]. Hvis v finnes, må den ligge til høyre for plass [[iq:${q}]].`,
      cond: lt ? "Ja" : "Nei",
      nxt: lt ? [{ n: "6", c: "ja", tag: "sant → søk til venstre" }] : [{ n: "7", c: "nei", tag: "usant → søk til høyre" }]
    });
    if (lt) {
      const qOld = q, rOld = r;
      r = q - 1; q = null;
      push({
        line: "6", eq: `BISECT(A, [[p:p]], [[q:${qOld}]] − 1, v): [[r:r]] = ${qOld} − 1 = ${r}`,
        txt: `Plass [[iq:${qOld}]] til [[ir:${rOld}]] er ikke lenger i søkeområdet. Det er ${rOld - qOld + 1} plasser som fjernes.`
      });
    } else {
      const qOld = q, pOld = p;
      p = q + 1; q = null;
      push({
        line: "7", eq: `BISECT(A, [[q:${qOld}]] + 1, [[r:r]], v): [[p:p]] = ${qOld} + 1 = ${p}`,
        txt: `Plass [[ip:${pOld}]] til [[iq:${qOld}]] er ikke lenger i søkeområdet. Det er ${qOld - pOld + 1} plasser som fjernes.`
      });
    }
  }
}

const BS_STEPS = searchSteps(BS_A, BS_V);

// Plassene i figuren
const CELL = 84;   // størrelse på tallboksen
const GAP = 14;    // luft mellom boksene
const FIG_W = BS_A.length * CELL + (BS_A.length - 1) * GAP;   // 680

// Tekst i forklaringen: [[p:…]] er farget variabeltekst, [[ip:…]] er indeks i variabelens farge, [[vv:…]] er verdi.
function rb(s: string): ReactNode {
  const parts = s.split(/(\[\[[a-z]+:[^\]]*\]\])/g);
  return parts.map((t, k) => {
    const m = t.match(/^\[\[([a-z]+):([^\]]*)\]\]$/);
    if (!m) return <Fragment key={k}>{t}</Fragment>;
    const kind = m[1], val = m[2];
    if (kind === "p" || kind === "q" || kind === "r" || kind === "v") return <span key={k} style={{ color: BS_VARC[kind], fontWeight: 600 }}>{val}</span>;
    if (kind === "ip" || kind === "iq" || kind === "ir") {
      const col = BS_VARC[kind.slice(1)];
      return <span key={k} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 28, height: 24, padding: "0 8px", margin: "0 2px", borderRadius: 999, border: "2px solid " + col, background: BS_SOFT[kind.slice(1)], color: col, fontWeight: 600, fontSize: 14, verticalAlign: "middle", boxSizing: "border-box" }}>{val}</span>;
    }
    // Verdier: firkanter
    const st = kind === "vv" ? { border: "var(--v-B)", bg: BS_SOFT.v, fg: "var(--v-B)" }
      : kind === "vq" ? { border: "var(--v-q)", bg: BS_SOFT.q, fg: "var(--v-q)" }
      : kind === "vg" ? { border: "var(--green)", bg: "var(--green-soft)", fg: "var(--green)" }
      : { border: "var(--fg)", bg: "var(--surface)", fg: "var(--fg)" };
    return <span key={k} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 28, height: 28, padding: "0 6px", margin: "0 2px", borderRadius: 6, border: "2px solid " + st.border, background: st.bg, color: st.fg, fontWeight: 600, fontSize: 15, verticalAlign: "middle", boxSizing: "border-box" }}>{val}</span>;
  });
}

// Figuren: én rad. Søkeområdet er tydelig, og elementene utenfor dimmes. Pilen peker fra v til midten.
function BsFigure({ st, A }: { st: Step; A: number[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [S, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // Skalaen settes med én gang etter første layout, så figuren ikke endrer høyde etter at den er vist.
    setS(Math.min(1.2, Math.max(0.4, el.clientWidth / FIG_W)));
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => setS(Math.min(1.2, Math.max(0.4, el.clientWidth / FIG_W))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = 240;
  const CT = 84;   // y-posisjon til tallboksene
  const x = (k: number) => k * (CELL + GAP);
  const inRange = (idx: number) => idx >= st.p && idx <= st.r && st.p <= st.r;
  const { q: qIdx, found } = st;
  const pieces: ReactNode[] = [];
  // Pil fra v til midten, når vi sammenligner
  if (qIdx !== null && (st.line === "3" || st.line === "5")) {
    const x1 = 62, y1 = 52, x2 = x(qIdx - 1) + CELL / 2, y2 = CT - 6;
    pieces.push(<path key="arr" d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 10} ${x2} ${y2}`} fill="none" stroke="var(--v-B)" strokeWidth="3" markerEnd="url(#bs-arr)" />);
  }
  return (
    <div ref={ref} style={{ width: "100%", height: H * S, overflow: "hidden" }} aria-label="Binærsøk: én rad med tall">
      <div style={{ position: "relative", width: FIG_W, height: H, transform: `scale(${S})`, transformOrigin: "top left" }}>
        <svg width={FIG_W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="bs-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--v-B)" />
            </marker>
          </defs>
          {pieces}
        </svg>
        {/* Søkeverdien v som en farget tallboks */}
          <div style={{ position: "absolute", left: 0, top: 0, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontWeight: 600, fontSize: 22, color: "var(--v-B)" }}>v</span>
            <span style={{ width: 62, height: 50, boxSizing: "border-box", border: "3px solid var(--v-B)", borderRadius: 10, background: BS_SOFT.v, color: "var(--v-B)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 24 }}>{BS_V}</span>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>søkeverdi</span>
          </div>
        {/* Søkeområdet: en tynn bøyle over de aktive elementene */}
        {st.p <= st.r && (
          <div style={{ position: "absolute", left: x(st.p - 1) - 4, top: CT + CELL + 72, width: x(st.r - 1) + CELL - x(st.p - 1) + 8, height: 14, boxSizing: "border-box", borderLeft: "3px solid var(--muted)", borderRight: "3px solid var(--muted)", borderBottom: "3px solid var(--muted)", borderRadius: "0 0 10px 10px" }} />
        )}
        {A.map((val, k) => {
          const idx = k + 1;
          const inR = inRange(idx);
          const isQ = qIdx === idx && found === null;
          const isF = found === idx;
          const base: CSSProperties = { position: "absolute", left: x(k), top: CT, width: CELL, height: CELL, boxSizing: "border-box", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 30, transition: "all .35s ease" };
          let style: CSSProperties;
          if (isF) style = { ...base, border: "4px solid var(--green)", background: "var(--green-soft)", color: "var(--green)" };
          else if (isQ) style = { ...base, border: "4px solid var(--v-q)", background: "rgba(14,116,144,0.16)", color: "var(--v-q)" };
          else if (inR) style = { ...base, border: "3px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" };
          else style = { ...base, border: "2px solid var(--line)", background: "transparent", color: "var(--muted)", opacity: 0.35 };
          return <div key={"b" + k} style={style}>{val}</div>;
        })}
        {/* Indeksmarkører: avrundede piller under tallboksene */}
        {A.map((_, k) => (
          <div key={"ix" + k} style={{ position: "absolute", left: x(k) + CELL / 2 - 16, top: CT + CELL + 10, width: 32, height: 24, boxSizing: "border-box", borderRadius: 999, border: "2px solid var(--muted)", color: "var(--muted)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600 }}>{k + 1}</div>
        ))}
        {/* p, q og r under indeksene, i sine egne farger */}
        {A.map((_, k) => {
          const idx = k + 1;
          const tags: [string, string][] = [];
          if (st.p === idx && st.p <= st.r) tags.push(["p", BS_VARC.p]);
          if (qIdx === idx) tags.push(["q", BS_VARC.q]);
          if (st.r === idx && st.p <= st.r) tags.push(["r", BS_VARC.r]);
          if (!tags.length) return null;
          return (
            <div key={"tg" + k} style={{ position: "absolute", left: Math.max(0, Math.min(FIG_W - 124, x(k) + CELL / 2 - 62)), width: 124, top: CT + CELL + 38, display: "flex", justifyContent: "center", gap: 4 }}>
              {tags.map(([nm, col], j) => (
                <span key={j} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 26, height: 26, padding: "0 6px", borderRadius: 7, border: "2px solid " + col, color: col, fontWeight: 600, fontSize: 16, background: "var(--surface)", boxSizing: "border-box" }}>{nm}</span>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Den gule forklaringsboksen, med fargede tall (rb). Den har alltid lys bakgrunn, så tekst og farger er mørke i begge moduser.
const YELLOW_VARS = { "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e", "--v-B": "#4338ca", "--v-q": "#0e7490", "--v-p": "#92400e", "--v-r": "#15803d", "--v-A": "#0f766e", "--green": "#15803d", "--green-soft": "#dcfce7" } as CSSProperties;
function ExplB({ st }: { st: Step }) {
  return (
    <div style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: 120, boxSizing: "border-box", color: "#1c1917", ...YELLOW_VARS }} aria-live="polite">
      {st.eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.45 }}>{rb(st.eq)}</div>}
      {st.txt && <div style={{ fontSize: 16, marginTop: 4, lineHeight: 1.5 }}>{rb(st.txt)}</div>}
      {st.cond && <div style={{ fontSize: 15, marginTop: 4, fontWeight: 600 }}>Svar: {st.cond}</div>}
    </div>
  );
}

// Variabelpanelet: samme farger som i figuren.
function VarsB({ vars }: { vars: Variable[] }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, col], k) => {
        const isIdx = name === "p" || name === "q" || name === "r";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 16, color: col }}>{name}</span>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: isIdx ? 32 : 40, height: isIdx ? 28 : 36, padding: "0 8px", borderRadius: isIdx ? 999 : 8, border: "2px solid " + col, color: col, background: BS_SOFT[name === "A[q]" ? "A" : name], fontWeight: 600, fontSize: 16 }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

export function SimBinary({ example }: { example?: "first" | "last" } = {}) {
  const steps = useMemo(() => {
    if (!example) return BS_STEPS;
    const target = example === "first" ? BS_A[Math.floor((BS_A.length - 1) / 2)] : BS_A[BS_A.length - 1];
    return searchSteps(BS_A, target);
  }, [example]);
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 32, padding: "4px 10px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 12, margin: "12px 0" }}>
      <div style={{ display: "flex", justifyContent: "center", padding: "6px 0 4px" }}>
        <div style={{ width: "100%", maxWidth: FIG_W + 40 }}>
          <ReservertHoyde steg={steps} st={st} vis={x => <BsFigure st={x} A={BS_A} />} />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
            <span className="counter" style={{ marginLeft: "auto", fontSize: 14 }}>Steg {cur + 1}/{steps.length}</span>
          </div>
          {showCode && (
            <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
              <div style={{ marginTop: 8 }}>
                <PseudocodeWindow lines={BS_CODE} active={a} next={s.nxt} title="BISECT(A, p, r, v)" maxHeight={300} colors={BS_VARC} colorVars={BS_WIN} fontSize="clamp(11px, 3.1vw, 15px)" />
              </div>
            )} />
          )}
        </div>
        <div style={{ flex: "1 1 340px", minWidth: "min(100%, 290px)" }}>
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsB vars={s.vars} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <ExplB st={s} />} />}
          <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
            {st.counters.map(([name, val], k) => <span key={k} style={{ marginRight: 12 }}>{name} <b>{val}</b></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
