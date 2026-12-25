import { LENGTH_COLOURS, VARIABLE_COLOURS } from "../../dynamisk-programmering/farger";
import { LengthArrowHeads } from "../../dynamisk-programmering/Piler";
import type { Prices } from "../../dynamisk-programmering/stavkapping";
import { Rod } from "../../dynamisk-programmering/Stavfigur";
import { RodTables } from "../../dynamisk-programmering/Stavtabeller";
import { columnX, ROD_TABLES } from "../../dynamisk-programmering/stavtabellmaal";
import type { BottomUpStep } from "./steg";

const { left, size, top, below } = ROD_TABLES;

/** The calculation in the step, one line at a time. */
function sumLines({ sum, r, j }: BottomUpStep, prices: Prices): { text: string; colour: string; size?: number }[] {
  if (!sum || j === null) return [];
  if (sum.kind === "answer") return [{ text: `Svar: r[${j}] = ${r[j]} kr`, colour: LENGTH_COLOURS[j] }];
  if (sum.kind === "store") return [
    { text: `r[${j}] = ${r[j]} kr`, colour: LENGTH_COLOURS[j] },
    { text: `Første bit i beste løsning: ${sum.first} cm`, colour: "var(--muted)", size: 16 },
  ];
  const { i, rest, t, before } = sum;
  return [
    { text: `p[${i}] = ${prices[i]} kr`, colour: LENGTH_COLOURS[i] },
    { text: `r[${j - i}] = ${rest} kr`, colour: LENGTH_COLOURS[j - i] },
    { text: `t = ${prices[i]} + ${rest} = ${t} kr`, colour: VARIABLE_COLOURS.t },
    { text: `${t} > ${before === -Infinity ? "−∞" : before}? ${t > before ? `ja, q blir ${t}` : `nei, q er fortsatt ${before}`}`, colour: "var(--fg)" },
  ];
}

export function BottomUpFigure({ step, prices }: { step: BottomUpStep; prices: Prices }) {
  const { r, j, source, rod, sum } = step, middle = (k: number) => columnX(k) + size / 2;
  const cells = prices.map((price, k) => (k === 0 ? { text: "–" } : { text: price, colour: LENGTH_COLOURS[k], marked: sum?.kind === "candidate" && sum.i === k }));
  return (
    <RodTables r={r} current={j} source={source} name="p" cells={cells}>
      <LengthArrowHeads id="bu-arr" />
      {source !== undefined && j !== null && (
        <path d={`M${middle(source)},${top - 4} Q${(middle(source) + middle(j)) / 2},${top - 34} ${middle(j)},${top - 4}`} style={{ fill: "none", stroke: LENGTH_COLOURS[j - source], strokeWidth: 3 }} markerEnd={`url(#bu-arr-${j - source})`} />
      )}
      {rod.n > 0 && <Rod n={rod.n} i={rod.i} x={left} y={below} />}
      {sumLines(step, prices).map(({ text, colour, size: fontSize = 18 }, k) => <text key={k} x={360} y={300 + k * 24} style={{ fontSize, fontWeight: 600, fill: colour }}>{text}</text>)}
    </RodTables>
  );
}
