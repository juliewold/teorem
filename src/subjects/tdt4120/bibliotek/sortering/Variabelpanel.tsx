import { COLOUR, FILL } from "./farger";

/** The tag tells two calls apart, for example "venstre" and "høyre". */
export type Variable = readonly [name: string, value: number | string, tag?: string];

const INDICES = ["p", "q", "r", "i", "j", "k"];

/** The variables in a step. Indices are pills and values are boxes, with the colours from the figure. */
export function VariablePanel({ vars, fills = FILL, large = false }: { vars: readonly Variable[]; fills?: Record<string, string>; large?: boolean }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 40 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: large ? "6px 14px" : "6px 12px", alignItems: "center" }}>
      {vars.map(([name, value, tag]) => {
        const isIndex = INDICES.includes(name);
        const key = name.startsWith("A[") ? "A" : name;
        return (
          <span key={`${name} ${tag}`} style={{ display: "inline-flex", alignItems: "center", gap: large ? 6 : 5 }}>
            <span style={{ fontWeight: 600, fontSize: 16, color: COLOUR[key] }}>{name}{tag && <span style={{ fontSize: 10, fontWeight: 600, marginLeft: 2 }}>({tag})</span>}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: isIndex ? (large ? 32 : 30) : 40, height: isIndex ? 28 : 36, padding: "0 8px", borderRadius: isIndex ? 999 : 8,
              border: `2px solid ${COLOUR[key]}`, color: COLOUR[key], background: fills[key] ?? "transparent", fontWeight: 600, fontSize: large ? 16 : 15,
            }}>{value}</span>
          </span>
        );
      })}
    </div>
  );
}
