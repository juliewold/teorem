import { useId, useLayoutEffect, useRef, useState } from "react";
import { ValueBox } from "../../visninger/ValueBox";
import { VALUE_ROLES, type ValueRole } from "../../visninger/valueRoles";
import type { InsertionSortStep } from "./kjoring";
import "./insertion-sort.css";

const CELL = 96;
const GAP = 12;
const KEY_WIDTH = 150; // Room for key on the left.
const ROW_TOP = 90; // Room above the row for the pointers and the arrow.
const HEIGHT = ROW_TOP + CELL + 44;

const left = (position: number) => KEY_WIDTH + (position - 1) * (CELL + GAP);
const inRow = (x: number) => ({ position: "absolute", top: ROW_TOP, left: x }) as const;

function roleAt(step: InsertionSortStep, position: number): ValueRole {
  if (step.active === position) return "j";
  if (step.inserted === position) return "key";
  return position <= step.sorted ? "sorted" : "neutral";
}

function Pointer({ name, position }: { name: "i" | "j"; position: number }) {
  return <div className="insertion-sort-pointer" style={{ left: left(position), width: CELL }}><ValueBox role={name} shape="index" size={40}>{name}</ValueBox></div>;
}

function MoveArrow({ from, to, width }: { from: number; to: number; width: number }) {
  const id = useId();
  const start = left(from) + CELL / 2, end = left(to) + CELL / 2, middle = (start + end) / 2;
  return (
    <svg className="insertion-sort-arrow" width={width} height={ROW_TOP} aria-hidden="true">
      <defs>
        <marker id={id} markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L12,6 L0,12 z" fill="var(--fg)" />
        </marker>
      </defs>
      <path d={`M ${start} ${ROW_TOP - 10} Q ${middle} ${ROW_TOP - 60} ${end} ${ROW_TOP - 12}`} fill="none" stroke="var(--fg)" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id})`} />
      <text x={middle} y={ROW_TOP - 66} textAnchor="middle" fontSize="18" fontWeight="600" fill="var(--fg)">flytt</text>
    </svg>
  );
}

/** The array on one row. Values are squares and positions are pills. A value keeps its element between steps, so it slides. */
export function InsertionSortFigure({ step }: { step: InsertionSortStep }) {
  const { cells, ids, key, i, j, sorted, move } = step;
  const width = left(cells.length) + CELL + 16;
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Shrinks to fit a narrow column. It never grows past its natural size.
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setScale(Math.min(1, element.clientWidth / width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className="insertion-sort-figure" style={{ height: HEIGHT * scale }}>
      <div role="group" aria-label="Arrayet på én rad" style={{ width, height: HEIGHT, transform: `scale(${scale})` }}>
        <div className="insertion-sort-key" style={{ width: CELL, color: VALUE_ROLES.key.fg }}>key</div>
        {key !== null && <ValueBox role="key" size={CELL} style={inRow(0)}>{key}</ValueBox>}
        <div className="insertion-sort-sorted" style={{ left: left(1) - 8, top: ROW_TOP - 8, width: left(sorted) - left(1) + CELL + 16, height: CELL + 16 }} />
        {i !== null && <div className="insertion-sort-current" style={{ left: left(i) - 6, top: ROW_TOP - 6, width: CELL + 12, height: CELL + 12 }} />}
        {i !== null && <Pointer name="i" position={i} />}
        {j !== null && j > 0 && <Pointer name="j" position={j} />}
        {cells.map((value, index) => value === null
          ? <ValueBox key="hole" role={i === index + 1 ? "i" : "muted"} dashed={i !== index + 1} size={CELL} style={inRow(left(index + 1))} aria-label="tomt hull" />
          : <ValueBox key={`element-${ids[index]}`} role={roleAt(step, index + 1)} size={CELL} style={inRow(left(index + 1))}>{value}</ValueBox>)}
        {move && <MoveArrow {...move} width={width} />}
        {cells.map((_, index) => <div key={index} className="insertion-sort-index" style={{ top: ROW_TOP + CELL + 10, left: left(index + 1), width: CELL }}>{index + 1}</div>)}
      </div>
    </div>
  );
}
