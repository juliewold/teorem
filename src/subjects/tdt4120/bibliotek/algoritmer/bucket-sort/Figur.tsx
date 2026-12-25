import { chip, VARIABLE_COLOUR } from "../../sortering/brikkefarger";
import { IndexChip, Label, ValueChip } from "../../visninger/Brikker";
import type { BucketSortView } from "./steg";

const A_COL = VARIABLE_COLOUR.A, B_COL = VARIABLE_COLOUR.B;
const inputX = (k: number) => 110 + k * 116;
const bucketX = (b: number) => 110 + b * 120;

export function BucketSortFigure({ view }: { view: BucketSortView }) {
  const { input, inputDone, B, moving: mv, sorting: sort, result = [] } = view;
  const f2 = (v: number) => v.toFixed(2);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 420 }}>
      <Label x={0} y={36} text="A" col={A_COL} fs={22} w={60} align="left" />
      {input.map((v, k) => {
        const act = mv && mv.i === k + 1;
        const gone = inputDone.includes(k + 1);
        return (
          <ValueChip key={"ia" + k} x={inputX(k)} y={20} w={76} h={46} look={chip(act ? "i" : "A")} fs={17} text={f2(v)} opacity={gone && !act ? 0.4 : 1} />
        );
      })}
      {input.map((_, k) => (
        <IndexChip key={"ipa" + k} x={inputX(k) + 21} y={74} w={34} h={24} look={chip(mv && mv.i === k + 1 ? "i" : "b")} text={k + 1} fs={13} />
      ))}
      {/* The buckets */}
      {B.map((list, b) => {
        const act = mv?.b === b;
        const sb = sort?.b === b;
        return (
          <div key={"bk" + b} style={{ position: "absolute", left: bucketX(b), top: 140, width: 100, height: 226, boxSizing: "border-box", border: "2px dashed " + (act || sb ? (sb ? VARIABLE_COLOUR.i : B_COL) : "#94a3b8"), borderRadius: 12, background: act || sb ? "rgba(79, 70, 229, 0.06)" : "transparent" }}>
            {list.map((v, t) => {
              const isKey = sb && sort.key === v;
              const isMoved = sb && sort.moved !== undefined && sort.list[sort.moved] === v && v !== sort.key;
              return (
                <ValueChip key={"bv" + b + "-" + t + "-" + v} x={20} y={12 + t * 44} w={60} h={36} fs={15}
                  look={chip(isKey ? "key" : isMoved ? "j" : "A")} text={f2(v)} />
              );
            })}
            <IndexChip x={33} y={198} w={34} h={24} look={chip(sb ? "i" : act ? "B" : "b")} text={b} fs={13} />
          </div>
        );
      })}
      {B.map((_, b) => <Label key={"bl" + b} x={bucketX(b) + 50} y={122} text={`B[${b}]`} col={B_COL} fs={13} w={90} />)}
      {/* The result */}
      <Label x={0} y={380} text="Resultat" col="var(--fg)" fs={14} align="left" w={100} />
      {result.map((v, k) => (
        <ValueChip key={"ro" + k} x={110 + k * 110} y={364} w={76} h={46} look={chip("g")} fs={17} text={f2(v)} />
      ))}
      {mv && (
        <svg width={700} height={420} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="bk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={VARIABLE_COLOUR.i} />
            </marker>
          </defs>
          <line x1={inputX(mv.i - 1) + 38} y1={70} x2={bucketX(mv.b) + 50} y2={140} stroke={VARIABLE_COLOUR.i} strokeWidth="3" markerEnd="url(#bk-arr)" />
        </svg>
      )}
    </div>
  );
}
