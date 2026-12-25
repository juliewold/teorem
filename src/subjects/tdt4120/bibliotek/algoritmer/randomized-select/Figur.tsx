import { VARIABLE_COLOUR } from "../../sortering/brikkefarger";
import { IndexChip, Label, ValueChip } from "../../sortering/Brikker";
import type { SelectView } from "./steg";

const left = (pos: number) => 120 + (pos - 1) * 104;

export function RandomizedSelectFigure({ view: f }: { view: SelectView }) {
  const { arr, p, r, drop, dropSide } = f;
  const cellRole = (pos: number) => {
    if (f.done === pos) return "done";
    if (f.pivot === pos) return "pivot";
    if (f.j === pos) return "j";
    if (f.le.includes(pos)) return "le";
    if (f.gt.includes(pos)) return "gt";
    return "idle";
  };
  // Green is in its final place, pink is the pivot, orange is j, blue is ≤ x, and purple is > x.
  const ROLE_KEY: Record<string, string> = { done: "g", pivot: "x", j: "j", le: "i", gt: "key" };
  const isDropped = (pos: number) => pos !== f.done && (drop.includes(pos) || dropSide.includes(pos));
  const swap = f.swap;
  const cx = (pos: number) => left(pos) + 28;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 300 }}>
      {/* The rank, to the left */}
      <Label x={0} y={22} text="Søker etter" col="var(--muted)" fs={13} w={120} align="left" />
      <IndexChip x={22} y={58} w={72} h={34} role="i" text={"i = " + f.i} fs={15} />
      {/* p and r over the cells */}
      {p !== undefined && <IndexChip x={left(p) + 4} y={44} w={48} h={26} role="p" text={"p"} fs={14} />}
      {r !== undefined && <IndexChip x={left(r) + 4} y={44} w={48} h={26} role="r" text={"r"} fs={14} />}
      {p !== undefined && <Label x={left(p) + 28} y={18} text={"p = " + p} col={VARIABLE_COLOUR.p} fs={13} />}
      {/* A frame around A[p : r] */}
      {p !== undefined && r !== undefined && (
        <div style={{ position: "absolute", left: left(p) - 8, top: 78, width: left(r) - left(p) + 72, height: 74, boxSizing: "border-box", border: "2px dashed var(--muted)", borderRadius: 12 }} />
      )}
      {arr.map((v, idx) => {
        const pos = idx + 1;
        const role = cellRole(pos);
        const dropped = isDropped(pos);
        const key = ROLE_KEY[role];
        const look: { role?: string; bg?: string; bd?: string; col?: string } = dropped ? { bg: "transparent", bd: "#94a3b8", col: "#94a3b8" } : key ? { role: key } : { bg: "transparent", bd: "#94a3b8", col: "var(--muted)" };
        return (
          <ValueChip key={"c" + pos} x={left(pos)} y={88} w={56} h={56} {...look} text={v} dashed={dropped} opacity={dropped ? 0.45 : 1} />
        );
      })}
      {arr.map((_, idx) => {
        const pos = idx + 1;
        const dropped = isDropped(pos);
        // The index under a cell has the colour of the pointer or role there, as in the explanation.
        const pr = pos === r ? "r" : pos === p ? "p" : pos === f.pivot ? "x" : pos === f.j ? "j" : "b";
        return <IndexChip key={"ip" + pos} x={left(pos) + 11} y={152} w={34} h={26} role={dropped ? undefined : pr} col={dropped ? "#94a3b8" : undefined} text={pos} fs={14} opacity={dropped ? 0.5 : 1} />;
      })}
      {dropSide.length > 0 && <Label x={left(dropSide[0]) + 28 + (dropSide.length - 1) * 52} y={194} text="forkastet" col="#64748b" fs={13} w={160} />}
      {swap && (
        <svg width={700} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="rs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill="#db2777" />
            </marker>
          </defs>
          <path d={`M ${cx(swap[0])} 186 Q ${(cx(swap[0]) + cx(swap[1])) / 2} 246 ${cx(swap[1])} 186`} fill="none" stroke="#db2777" strokeWidth="3" markerEnd="url(#rs-arr)" />
          <text x={(cx(swap[0]) + cx(swap[1])) / 2} y={246} textAnchor="middle" fontSize="13" fontWeight="600" fill="#be185d">bytt</text>
        </svg>
      )}
      {f.pivot !== undefined && f.j === undefined && (
        <Label x={left(f.pivot) + 28} y={230} text="pivot" col="#be185d" fs={13} w={80} />
      )}
    </div>
  );
}
