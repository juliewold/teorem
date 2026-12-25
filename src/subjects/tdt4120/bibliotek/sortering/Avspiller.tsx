import { useContext, type ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CHIP_COLOUR, chip, CODE_COLOURS, CODE_WINDOW, ON_YELLOW, VARIABLE_COLOUR } from "./brikkefarger";
import { ChipPanel } from "../visninger/Brikker";
import type { ChipStep, ChipVariable } from "../visninger/brikkesteg";
import { chipText } from "../visninger/brikketekst";

const INDICES = ["p", "q", "r", "i", "j", "k", "d"];

/** In formulas, the variable names get their colour without a mark. */
function colourNames(t: string, base: string): ReactNode[] {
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
const nameColour = (name: string) => VARIABLE_COLOUR[name] || "var(--fg)";
const formula = (s: string) => chipText(s, { chip, nameColour, plain: colourNames });
const plain = (s: string) => chipText(s, { chip, nameColour });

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

/** `desc` says what the variables mean. */
function panelVariables(vars: readonly ChipVariable[], desc: Record<string, string>) {
  return vars.map(([name, value, key = name]) => {
    const role = CHIP_COLOUR[key] ? key : name;
    return { name, value, nameColour: nameColour(role), look: chip(role), isIndex: INDICES.includes(key) || INDICES.includes(name), meaning: desc[name] };
  });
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
      variables={step => <ChipPanel variables={panelVariables(step.vars, desc)} />}
      explanation={step => ({ heading: onYellow(formula(step.heading)), text: step.text && onYellow(plain(step.text)), answer: step.answer, finished: step.final })}
      footer={step => <StepCounters counters={step.counters} />}
    />
  );
}
