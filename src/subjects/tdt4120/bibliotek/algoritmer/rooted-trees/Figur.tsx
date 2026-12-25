import { EDGE } from "../../trestrukturer/farger";

/** A node in memory: one row per field. A pointer has the colour of the node it points to. */
export function NodeRecord({ name, colour, fields }: { name: string; colour: string; fields: readonly (readonly [label: string, value: string | number, color?: string])[] }) {
  return (
    <div style={{ border: `2px solid ${colour}`, borderRadius: 8, background: "var(--surface)", minWidth: 130, flex: "0 0 auto", overflow: "hidden" }}>
      <div style={{ padding: "4px 8px", fontWeight: 600, color: colour, borderBottom: `1px solid ${colour}` }}>{name}</div>
      {fields.map(([lab, val, hi], j) => (
        <div key={j} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "3px 8px", fontSize: 15, borderBottom: j < fields.length - 1 ? "1px solid var(--line)" : "none" }}>
          <span style={{ color: "var(--muted)" }}>{lab}</span>
          <b style={{ color: hi ?? "var(--fg)" }}>{val}</b>
        </div>
      ))}
    </div>
  );
}

/** A node with three children, and the two pointers each node needs. */
export function FirstChildNextSibling() {
  const COLOURS = { A: "var(--v-k)", B: "var(--v-q)", C: "var(--l5-x, #be185d)", D: "var(--v-r)" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start", margin: "10px 0" }}>
      <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Treet: A har tre barn</p>
        <svg viewBox="0 0 240 130" width="100%" style={{ display: "block" }} role="img">
          <line x1={120} y1={36} x2={44} y2={96} stroke={EDGE} strokeWidth={2} />
          <line x1={120} y1={36} x2={120} y2={96} stroke={EDGE} strokeWidth={2} />
          <line x1={120} y1={36} x2={196} y2={96} stroke={EDGE} strokeWidth={2} />
          <circle cx={120} cy={26} r={18} fill="rgba(192, 38, 211, 0.16)" stroke={COLOURS.A} strokeWidth={3} /><text x={120} y={32} textAnchor="middle" fontSize="15" fontWeight="600" fill={COLOURS.A}>A</text>
          <circle cx={44} cy={106} r={18} fill="rgba(8, 145, 178, 0.16)" stroke={COLOURS.B} strokeWidth={3} /><text x={44} y={112} textAnchor="middle" fontSize="15" fontWeight="600" fill={COLOURS.B}>B</text>
          <circle cx={120} cy={106} r={18} fill="rgba(219, 39, 119, 0.16)" stroke={COLOURS.C} strokeWidth={3} /><text x={120} y={112} textAnchor="middle" fontSize="15" fontWeight="600" fill={COLOURS.C}>C</text>
          <circle cx={196} cy={106} r={18} fill="rgba(22, 163, 74, 0.18)" stroke={COLOURS.D} strokeWidth={3} /><text x={196} y={112} textAnchor="middle" fontSize="15" fontWeight="600" fill={COLOURS.D}>D</text>
        </svg>
      </div>
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Nodene i minnet: to pekere, uansett antall barn</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <NodeRecord name="A" colour={COLOURS.A} fields={[["første barn", "B", COLOURS.B], ["neste søsken", "NIL"]]} />
          <NodeRecord name="B" colour={COLOURS.B} fields={[["første barn", "NIL"], ["neste søsken", "C", COLOURS.C]]} />
          <NodeRecord name="C" colour={COLOURS.C} fields={[["første barn", "NIL"], ["neste søsken", "D", COLOURS.D]]} />
          <NodeRecord name="D" colour={COLOURS.D} fields={[["første barn", "NIL"], ["neste søsken", "NIL"]]} />
        </div>
        <p style={{ margin: "6px 0 0" }}>Barna til A finner vi ved å starte på første barn og følge neste søsken: B, C, deretter D.</p>
      </div>
    </div>
  );
}
