import type { ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { ChipPanel } from "../visninger/Brikker";
import type { ChipStep, ChipVariable } from "../visninger/brikkesteg";
import { chipText } from "../visninger/brikketekst";
import { chip, CODE_COLOURS, CODE_WINDOW, nameColour, roleColour } from "./farger";

const INDICES = ["i", "l", "r", "m"];
const marked = (text: string) => chipText(text, { chip, nameColour: roleColour });

/** `meanings` says what the variables mean. */
function panelVariables(vars: readonly ChipVariable[], meanings: Record<string, string>) {
  return vars.map(([name, value, role = name, isIndex = INDICES.includes(name)]) =>
    ({ name, value, nameColour: nameColour(role), look: chip(role), isIndex, meaning: meanings[name] }));
}

type Props<F> = {
  title: string;
  steps: readonly ChipStep<F>[];
  /** Without code, only the variables and the explanation are shown. */
  code?: readonly CodeLine[];
  /** The call, above the pseudocode. */
  codeTitle?: string;
  /** The figure is 700 wide. */
  figure: (view: F) => ReactNode;
  height: number;
  maxScale?: number;
  meanings: Record<string, string>;
};
/** The player for heaps and search trees. */
export function TreePlayer<F>({ title, steps, code, codeTitle, figure, height, maxScale = 1.25, meanings }: Props<F>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      figure={step => <FitFig w={700} h={height} maxScale={maxScale}>{figure(step.figure)}</FitFig>}
      code={code && (step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} next={step.next} title={codeTitle} colors={CODE_COLOURS} colorVars={CODE_WINDOW} fontSize={13} lineHeight={1.35} />)}
      variables={step => <ChipPanel variables={panelVariables(step.vars, meanings)} />}
      explanation={step => ({ heading: marked(step.heading), text: step.text && marked(step.text), answer: step.answer, finished: step.final })}
      footer={steps.some(step => step.counters.length) ? step => <StepCounters counters={step.counters} /> : undefined}
    />
  );
}
