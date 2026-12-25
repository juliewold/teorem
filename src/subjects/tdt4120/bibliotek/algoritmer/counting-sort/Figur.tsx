import { chip, EMPTY_CHIP, VARIABLE_COLOUR } from "../../sortering/brikkefarger";
import { IndexChip, Label, ValueChip } from "../../visninger/Brikker";
import type { CountingSortView } from "./steg";

const A_COL = VARIABLE_COLOUR.A, B_COL = VARIABLE_COLOUR.B, C_COL = VARIABLE_COLOUR.C;
const xA = (j: number) => 96 + (j - 1) * 84;   // j counts from 1
const xC = (c: number) => 96 + c * 84;          // c counts from 0
const xB = (pos: number) => 96 + (pos - 1) * 84;

export function CountingSortFigure({ view: f }: { view: CountingSortView }) {
  const { A, mark, C, B } = f;
  const j = f.jA, c = f.cIdx, pos = f.pos;
  const lookup = j !== undefined && c !== undefined;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 370 }}>
      <Label x={0} y={60} text="A" col={A_COL} fs={22} w={60} align="left" />
      <Label x={0} y={160} text="C" col={C_COL} fs={22} w={60} align="left" />
      <Label x={0} y={270} text="B" col={B_COL} fs={22} w={60} align="left" />
      {/* A, with the positions above the values */}
      {A.map((_, k) => {
        const jj = k + 1;
        const act = jj === j;
        return <IndexChip key={"pa" + k} x={xA(jj) + 11} y={0} w={34} h={26} look={chip(act ? "j" : "b")} text={jj} fs={14} />;
      })}
      {A.map((v, k) => {
        const jj = k + 1;
        const act = jj === j;
        return <ValueChip key={"a" + k} x={xA(jj)} y={34} w={56} h={56} look={chip(act ? "j" : "A")} text={v + mark[k]} />;
      })}
      {/* C */}
      {C.map((v, cc) => <ValueChip key={"c" + cc} x={xC(cc)} y={134} w={56} h={56} look={chip("C")} text={v} />)}
      {C.map((_, cc) => (
        <IndexChip key={"pc" + cc} x={xC(cc) + 11} y={196} w={34} h={26} look={chip(cc === c ? "C" : "b")} text={cc} fs={14} />
      ))}
      {/* B: empty places are dashed. The values get green when the algorithm is done */}
      {B.map((item, k) => {
        const p1 = k + 1;
        const act = p1 === pos;
        const look = item === null ? EMPTY_CHIP : chip(f.done ? "g" : act ? "j" : "B");
        return (
          <ValueChip key={"b" + k} x={xB(p1)} y={252} w={56} h={56} look={look} dashed={item === null}
            text={item === null ? "" : item.v + item.mark} />
        );
      })}
      {B.map((_, k) => (
        <IndexChip key={"pb" + k} x={xB(k + 1) + 11} y={316} w={34} h={26} look={chip(k + 1 === pos ? "B" : "b")} text={k + 1} fs={14} />
      ))}
      {/* A[j] points to C[A[j]] */}
      {lookup && (
        <svg width={700} height={370} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="cs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={C_COL} />
            </marker>
          </defs>
          <line x1={xA(j) + 28} y1={92} x2={xC(c) + 28} y2={132} stroke={C_COL} strokeWidth="3" markerEnd="url(#cs-arr)" />
        </svg>
      )}
      {lookup && <Label x={xC(c) + 62} y={100} text={`C[${A[j - 1]}]`} col={C_COL} fs={14} align="left" w={90} />}
      {pos !== undefined && (
        <Label x={xB(pos) + 28} y={346} text={`B[${pos}]`} col={B_COL} fs={14} w={80} />
      )}
    </div>
  );
}
