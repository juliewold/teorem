// Felles ramme for simuleringene i forelesning 4, etter Insertion-Sort (forelesning 1) og forelesning 3.
// Venstre: figuren, skalert så den får plass i kolonnen (ingenting kuttes).
// Høyre: knapper, mørkt Mac-kodevindu med original pseudokode, variabelpanel, gul forklaringsboks og tellere.
// Variabelfargene er faste i hele forelesningen (V4), og de brukes i figur, variabelpanel, utregninger og forklaring.
import { useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";
import { mixWhite } from "../shared/felles-farger";
import type { Step4, Var4 } from "./lec4-steg";

// Fargene i siden (lys og mørk modus, via CSS-variablene i forelesninger.css).
export const V4: Record<string, string> = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)",
  x: "var(--v-n)", n: "var(--v-n)", key: "var(--v-key)", A: "var(--v-A)", B: "var(--v-B)", C: "var(--v-C)",
  d: "var(--v-d)", L: "var(--v-L)", R: "var(--v-R)",
  bøtte: "var(--v-B)", g: "var(--green)", o: "var(--orange)", b: "var(--fg)"
};
// Lysere varianter for den mørke kodevinduet (alltid mørkt, også i lys modus).
const WIN4 = {
  "--v-p": "#e0b07a", "--v-q": "#67e8f9", "--v-r": "#7ee69b", "--v-i": "#9cc6ff", "--v-j": "#ffb07a",
  "--v-k": "#f0a6fb", "--v-n": "#ffa6cf", "--v-key": "#c4a7ff", "--v-A": "#5ee0d2", "--v-B": "#a5b4fc",
  "--v-C": "#a3e635", "--v-d": "#facc15", "--v-L": "#67d4f7", "--v-R": "#ff9fb8"
} as CSSProperties;
const CODE_COL = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)",
  x: "var(--v-n)", A: "var(--v-A)", B: "var(--v-B)", C: "var(--v-C)", n: "var(--v-n)", key: "var(--v-key)",
  d: "var(--v-d)", L: "var(--v-L)", R: "var(--v-R)"
};
const INDEX_KEYS: Record<string, number> = { p: 1, q: 1, r: 1, i: 1, j: 1, k: 1, d: 1 };

// Markup i de gule boksene: {{K:verdi}} er en firkantet tallboks i farge K, og {{pK:verdi}} er en indeks-pille.
// Samme bokser og piller som i figuren og variabelpanelet (som i Insertion-Sort).
const MARK_RE = /\{\{(p?)([A-Za-z]+):([^}]*)\}\}/g;
const TXT_RE = /\[\[([A-Za-z]+):([^\]]*)\]\]/g;
function markBox(isPill: boolean, key: string, val: string, idx: number) {
  const ch = chip(key);
  return (
    <span key={"m" + idx} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: isPill ? 26 : 30, height: isPill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: isPill ? 999 : 6, border: "2px solid " + ch.border, background: ch.background, color: ch.color,
      fontWeight: 600, fontSize: isPill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
    }}>{val}</span>
  );
}
// Deler teksten i markup og vanlig tekst. Vanlig tekst kan få automatisk farge for variabelnavn (formler).
function richParts(s: string, autoColour: boolean) {
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, idx = 0;
  MARK_RE.lastIndex = 0;
  while ((m = MARK_RE.exec(s))) {
    if (m.index > last) out.push(...colourText(s.slice(last, m.index), autoColour, idx));
    out.push(markBox(m[1] === "p", m[2], m[3], idx++));
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...colourText(s.slice(last), autoColour, idx));
  return out;
}
// [[K:tekst]] er fargede variabler i tekst (for eksempel kallstripen), med samme farge som variabelpanelet.
function colourText(t: string, autoColour: boolean, base: number) {
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, idx = 0;
  TXT_RE.lastIndex = 0;
  while ((m = TXT_RE.exec(t))) {
    if (m.index > last) out.push(...plainPart(t.slice(last, m.index), autoColour, base + "t" + idx));
    out.push(<span key={"c" + base + idx++} style={{ color: V4[m[1]] || "var(--fg)", fontWeight: 600 }}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(...plainPart(t.slice(last), autoColour, base + "t" + idx));
  return out;
}
function plainPart(t: string, autoColour: boolean, base: string): ReactNode[] {
  if (!autoColour) return [t];
  // Bare variabler i matematiske uttrykk farges. En bokstav er en variabel bare når den står alene som symbol, ved siden av
  // operator, parentes, komma eller kolon, ikke når den er del av et ord. (JS sitt \b ser ikke æ, ø og å, så «på» og «i bøtte»
  // ga feil farge med \b. Derfor brukes lookbehind og lookahead med \p{L} og \p{N}.)
  const re = /(A|B|C)\[[^\]]*\]|(?<=^|[\s=<>≤≥+\-−·⇒\[(,])(p|q|r|i|j|k|x|n|d|key)(?![\p{L}\p{N}])(?=\s*(?:[=<>≤≥+\-−·⇒\])\-,?:]|$))/gu;
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, idx = 0;
  while ((m = re.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index));
    const name = m[1] ? m[1] : m[2];
    out.push(<span key={"e" + base + "-" + idx++} style={{ color: V4[name], fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}
// Formler (eq): markup og automatisk farge for variabler. Tekst (txt): bare markup, så norske ord ikke farges.
const autoEq = (s: string) => richParts(s, true);
const richTxt = (s: string) => richParts(s, false);

// Brikker: verdier (firkanter) og indekser (piller) har samme farge og stil i figur, variabelpanel og gul boks.
// Fargene er de mørke variantene fra den gule boksen (kontrast minst 4,5:1 mot lys bakgrunn). Brikkene er ugjennomsiktige
// og lyse i begge moduser, så de ser likt ut uansett tema. Én farge per variabel, ingen egne varianter.
const CHIP_C: Record<string, `#${string}`> = {
  p: "#92400e", q: "#0e7490", r: "#166534", i: "#1d4ed8", j: "#a83a0a", k: "#86198f",
  x: "#be185d", n: "#be185d", key: "#6d28d9", g: "#166534", A: "#0f766e", B: "#4338ca", C: "#3f6212",
  d: "#a04a07", L: "#0e7490", R: "#be123c", b: "#1c1917"
};
// Blanding mot hvitt, så bakgrunnen er ugjennomsiktig (en gjennomsiktig farge ville blitt mørk i mørk modus).
// Stil for en brikke med rollen key. Nøytral (b) er hvit med grå kant.
export function chip(key: string) {
  const c = CHIP_C[key] || CHIP_C.b;
  if (!CHIP_C[key] || key === "b") return { color: CHIP_C.b, border: "#78716c", background: "#ffffff" };
  return { color: c, border: c, background: mixWhite(c, 0.14) };
}

// Gul boks: fast mørk tekst i begge moduser. Variablene får brikkefargene, så teksten har samme farge som figuren.
const YELLOW_VARS = {
  "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e",
  ...Object.fromEntries(Object.entries(CHIP_C).map(([k, v]) => ["--v-" + k, v]))
} as CSSProperties;

// Variabelpanelet: navn og verdi i farge. Indekser står som piller, verdier som firkanter.
// Kallstripen: hva algoritmen tar inn, hva variablene betyr, og hva den returnerer.
// Står øverst i simuleringen, med samme tallbokser som i figuren.
export function CallHeader({ call, rows, returns }: { call: string; rows: readonly string[]; returns: string }) {
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 12px", marginBottom: 10, background: "var(--surface)" }}>
      <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 600, fontSize: 15 }}>{richTxt(call)}</div>
      {rows.map((r, k) => <div key={k} style={{ fontSize: 14, lineHeight: 1.45, marginTop: 3 }}>{richTxt(r)}</div>)}
      <div style={{ fontSize: 15, marginTop: 5, fontWeight: 600, color: "var(--green)" }}>Returnerer: {returns}</div>
    </div>
  );
}

function VarsPanel({ vars, desc }: { vars: readonly Var4[]; desc: Record<string, string> }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, key], k) => {
        const ch = chip(CHIP_C[key] ? key : name);
        const idx = INDEX_KEYS[key] || INDEX_KEYS[name];
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: V4[CHIP_C[key] ? key : name] || "var(--fg)" }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: idx ? 30 : 38, height: idx ? 26 : 34, padding: "0 8px",
              borderRadius: idx ? 999 : 8, border: "2px solid " + ch.border, color: ch.color,
              background: ch.background, fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums"
            }}>{val}</span>
            {desc[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{desc[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: én formel-linje (eq), én tekst-linje (txt), og et svar (cond).
function YellowBox({ st }: { st: Pick<Step4<unknown>, "eq" | "txt" | "cond" | "final"> }) {
  return (
    <div aria-live="polite" style={{ ...YELLOW_VARS, marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, boxSizing: "border-box", color: "#1c1917" }}>
      {st.eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{st.final && <span style={{ color: "#166534", fontWeight: 600, marginRight: 8 }}>Ferdig!</span>}{autoEq(st.eq)}</div>}
      {st.txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{richTxt(st.txt)}</div>}
      {st.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 600 }}>Svar: {st.cond}</div>}
    </div>
  );
}

// Figuren skaleres så hele bredden brukes, og så den ikke kuttes. Maks 1,25 på brede skjermer.
export function FitFig({ w, h, maxScale = 1.25, children }: { w: number; h: number; maxScale?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [S, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => setS(Math.min(maxScale, Math.max(0.35, el.clientWidth / w))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, maxScale]);
  return (
    <div ref={ref} style={{ width: "100%", height: h * S, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scale(${S})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}

// Firkantet verdiboks (verdi) og avrundet indeks-pille, med farge for rollen.
// role (for eksempel "i") gir brikkens farge, samme som i den gule boksen. Uten role brukes col, bg og bd.
type Place = { x: number; y: number; w?: number; h?: number; text: ReactNode; role?: string; col?: string; bg?: string; fs?: number; opacity?: number };
export function Sq({ x, y, w = 56, h = 56, role, col, bg, bd, text, fs, dashed = false, opacity = 1 }: Place & { bd?: string; dashed?: boolean }) {
  const fsz = fs || Math.round(Math.min(w, h) * 0.42);
  const ch = role ? chip(role) : null;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center",
      borderRadius: 8, border: `3px ${dashed ? "dashed" : "solid"} ${ch ? ch.border : bd || "var(--fg)"}`,
      background: ch ? ch.background : bg || "var(--surface)", color: ch ? ch.color : col || "var(--fg)", fontWeight: 600,
      fontSize: fsz, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}
export function Pill({ x, y, w = 34, h = 26, role, col, text, bg, opacity = 1, fs = 14 }: Place) {
  const ch = role ? chip(role) : null;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999,
      border: `2px solid ${ch ? ch.border : col || "var(--fg)"}`, background: ch ? ch.background : bg || "var(--surface)", color: ch ? ch.color : col || "var(--fg)",
      fontWeight: 600, fontSize: fs, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease"
    }}>{text}</div>
  );
}
export function Tag({ x, y, text, col, fs = 13, w, align = "center" }: { x: number; y: number; text: ReactNode; col?: string; fs?: number; w?: number; align?: "center" | "left" }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w || 120, transform: align === "center" ? "translateX(-50%)" : undefined, textAlign: "center", color: col || "var(--muted)", fontSize: fs, fontWeight: 600, whiteSpace: "nowrap" }}>{text}</div>
  );
}

// Felles ramme for en simulering.
type SimProps<F> = {
  steps: readonly Step4<F>[];
  code: readonly CodeLine[];
  title: string;
  renderFigure: (fig: F) => ReactNode;
  figH: number;
  maxScale?: number;
  codeMaxH?: number;
  /** Kallstripen over simuleringen. */
  header?: ReactNode;
  /** Hva variablene betyr. */
  desc: Record<string, string>;
};
export function Sim4<F>({ steps, code, title, renderFigure, figH, maxScale = 1.25, codeMaxH = 300, header, desc }: SimProps<F>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      {showExplanation && header}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 340px", minWidth: 0 }}>
          <FitFig w={700} h={figH} maxScale={maxScale}>{renderFigure(st.fig)}</FitFig>
        </div>
        <div style={{ flex: "0 1 380px", minWidth: 300 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
            <span className="counter" style={{ marginLeft: "auto", fontSize: 14 }}>Steg {cur + 1}/{steps.length}</span>
          </div>
          {showCode && (
            <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
              <div style={{ marginTop: 6 }}>
                <PseudocodeWindow lines={code} active={a} next={s.nxt} title={title} maxHeight={codeMaxH} colors={CODE_COL} colorVars={WIN4} fontSize="clamp(11px, 3vw, 15px)" />
              </div>
            )} />
          )}
          {/* Variabelpanel, gul boks og tellere står i samme reserverte felt, så det ikke blir tomrom mellom dem. */}
          <ReservertHoyde steg={steps} st={st} vis={s => (
            <div>
              <VarsPanel vars={s.vars} desc={desc} />
              {showExplanation && <YellowBox st={s} />}
              {s.counters.length > 0 && (
                <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
                  {s.counters.map(([name, val], k) => <span key={k} style={{ marginRight: 12 }}>{name} <b>{val}</b></span>)}
                </div>
              )}
            </div>
          )} />
        </div>
      </div>
    </section>
  );
}
