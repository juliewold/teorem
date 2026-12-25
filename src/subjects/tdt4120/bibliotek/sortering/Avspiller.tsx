import { useContext, type ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CHIP_COLOUR, chip, CODE_COLOURS, CODE_WINDOW, ON_YELLOW, VARIABLE_COLOUR } from "./brikkefarger";
import type { ChipStep, ChipVariable } from "./steg";

const INDEX_KEYS: Record<string, number> = { p: 1, q: 1, r: 1, i: 1, j: 1, k: 1, d: 1 };

// {{K:value}} is a value box in the colour of role K, and {{pK:value}} is an index pill, as in the figure and the variable panel.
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
/** Splits the text into boxes and plain text. In formulas, the variable names in the plain text get their colour. */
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
/** [[K:text]] is a variable in its colour, for example in the call header. */
function colourText(t: string, autoColour: boolean, base: number) {
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, idx = 0;
  TXT_RE.lastIndex = 0;
  while ((m = TXT_RE.exec(t))) {
    if (m.index > last) out.push(...plainPart(t.slice(last, m.index), autoColour, base + "t" + idx));
    out.push(<span key={"c" + base + idx++} style={{ color: VARIABLE_COLOUR[m[1]] || "var(--fg)", fontWeight: 600 }}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(...plainPart(t.slice(last), autoColour, base + "t" + idx));
  return out;
}
function plainPart(t: string, autoColour: boolean, base: string): ReactNode[] {
  if (!autoColour) return [t];
  // A letter is a variable only when it stands alone next to an operator, a bracket, a comma or a colon, not as a part of a word.
  // \b does not know æ, ø and å, so «på» and «i bøtte» would get a colour with it.
  const re = /(A|B|C)\[[^\]]*\]|(?<=^|[\s=<>≤≥+\-−·⇒[(,])(p|q|r|i|j|k|x|n|d|key)(?![\p{L}\p{N}])(?=\s*(?:[=<>≤≥+\-−·⇒\])\-,?:]|$))/gu;
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, idx = 0;
  while ((m = re.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index));
    const name = m[1] ? m[1] : m[2];
    out.push(<span key={"e" + base + "-" + idx++} style={{ color: VARIABLE_COLOUR[name], fontWeight: 600 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}
const formula = (s: string) => richParts(s, true);
const plain = (s: string) => richParts(s, false);

/** What the algorithm takes, what the variables mean, and what it returns. It is hidden together with the explanation, for example on flashcards. */
export function CallHeader({ call, rows, returns }: { call: string; rows: readonly string[]; returns: string }) {
  const { showExplanation } = useContext(SimulationPresentation);
  if (!showExplanation) return null;
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 12px", margin: "8px 0", background: "var(--surface)" }}>
      <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 600, fontSize: 15 }}>{plain(call)}</div>
      {rows.map((r, k) => <div key={k} style={{ fontSize: 14, lineHeight: 1.45, marginTop: 3 }}>{plain(r)}</div>)}
      <div style={{ fontSize: 15, marginTop: 5, fontWeight: 600, color: "var(--green)" }}>Returnerer: {returns}</div>
    </div>
  );
}

/** The variables in a step. Indices are pills and values are boxes. `desc` says what they mean. */
function VarsPanel({ vars, desc }: { vars: readonly ChipVariable[]; desc: Record<string, string> }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, key], k) => {
        const ch = chip(CHIP_COLOUR[key] ? key : name);
        const idx = INDEX_KEYS[key] || INDEX_KEYS[name];
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: VARIABLE_COLOUR[CHIP_COLOUR[key] ? key : name] || "var(--fg)" }}>{name}</span>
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

const onYellow = (content: ReactNode) => <span style={ON_YELLOW}>{content}</span>;

type SimProps<F> = {
  steps: readonly ChipStep<F>[];
  code: readonly CodeLine[];
  title: string;
  /** The call, above the pseudocode. */
  codeTitle: string;
  renderFigure: (fig: F) => ReactNode;
  figH: number;
  maxScale?: number;
  /** The call header above the simulation. */
  header?: ReactNode;
  /** What the variables mean. */
  desc: Record<string, string>;
};
/** The player for Randomized-Select, Counting-Sort, Radix-Sort and Bucket-Sort. The figure is 700 wide. */
export function ChipPlayer<F>({ steps, code, title, codeTitle, renderFigure, figH, maxScale = 1.25, header, desc }: SimProps<F>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      intro={header}
      figure={step => <FitFig w={700} h={figH} maxScale={maxScale}>{renderFigure(step.figure)}</FitFig>}
      code={step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} next={step.next} title={codeTitle} colors={CODE_COLOURS} colorVars={CODE_WINDOW} fontSize="clamp(11px, 3vw, 15px)" />}
      variables={step => <VarsPanel vars={step.vars} desc={desc} />}
      explanation={step => ({ heading: onYellow(formula(step.heading)), text: step.text && onYellow(plain(step.text)), answer: step.answer, finished: step.final })}
      footer={step => <StepCounters counters={step.counters} />}
    />
  );
}
