import { useMemo, type ReactNode } from "react";
import { StepPlayer } from "../../../../../components/lesson/StepPlayer/StepPlayer";
import { rt } from "../../../../../components/lesson/teachingText";
import { ValueBox } from "../../visninger/ValueBox";
import { VALUE_ROLES, type ValueRole } from "../../visninger/valueRoles";
import { InsertionSortFigure } from "./Figur";
import { explainStep, nextLine } from "./forklaring";
import { INSERTION_SORT_EXAMPLE, runInsertionSort, type InsertionSortStep } from "./kjoring";
import { InsertionSortCode } from "./Kodevindu";

const BOXES: Record<string, { role: ValueRole; shape?: "index" }> = {
  i: { role: "i", shape: "index" }, j: { role: "j", shape: "index" }, key: { role: "key" }, active: { role: "j" }, A: { role: "neutral" },
};

/** Draws {{role:value}} as the box from the figure. The rest is ordinary teaching text, where the array A has its own colour. */
function withBoxes(text: string): ReactNode {
  return text.replace(/(^|[^\w\]])A\[/g, "$1[[teal:A]][").split(/(\{\{\w+:[^}]+\}\})/).map((part, index) => {
    const box = part.match(/^\{\{(\w+):([^}]+)\}\}$/);
    return box ? <ValueBox key={index} {...BOXES[box[1]]} size={30} inline>{box[2]}</ValueBox> : <span key={index}>{rt(part)}</span>;
  });
}

function Variables({ step }: { step: InsertionSortStep }) {
  return (
    <div className="insertion-sort-variables">
      {(["key", "i", "j"] as const).map(name => (
        <span key={name} style={{ color: VALUE_ROLES[name].fg }}>
          {name}<ValueBox role={name} shape={name === "key" ? "square" : "index"} size={40}>{step[name] ?? "–"}</ValueBox>
        </span>
      ))}
    </div>
  );
}

function Explanation({ step }: { step: InsertionSortStep }) {
  const { heading, text } = explainStep(step);
  return (
    <>
      <div className="insertion-sort-heading">{withBoxes(heading)}</div>
      <div className="insertion-sort-text">{withBoxes(text)}</div>
      {step.isTrue !== null && <div className="insertion-sort-answer">Svar: {step.isTrue ? "Ja" : "Nei"}</div>}
    </>
  );
}

function Counters({ step }: { step: InsertionSortStep }) {
  return (
    <>
      <div className="counters insertion-sort-counters">
        <span>Sammenligninger A[j] &gt; key <b>{step.comparisons}</b></span>
        <span>While-tester (linje 4) <b>{step.whileTests}</b></span>
        <span>Flytt <b>{step.moves}</b></span>
      </div>
      <p className="small muted insertion-sort-note">Sammenligningene teller bare når j &gt; 0. While-testene teller også testen som stopper når j = 0, og da leses ikke A[j].</p>
    </>
  );
}

/** The simulation from lecture 1. Pass another array to show another case. */
export function InsertionSortSimulation({ values = INSERTION_SORT_EXAMPLE }: { values?: readonly number[] }) {
  const steps = useMemo(() => runInsertionSort(values), [values]);
  return (
    <StepPlayer
      title="Insertion-Sort: sett inn hvert element på riktig plass"
      steps={steps}
      figure={step => <InsertionSortFigure step={step} />}
      code={step => <InsertionSortCode active={step.line ? [step.line] : []} next={nextLine(step)} />}
      variables={step => <Variables step={step} />}
      explanation={step => <Explanation step={step} />}
      footer={step => <Counters step={step} />}
    />
  );
}
