import { variableColour } from "./farger";
import type { Variable } from "./steg";

const INDEXES = ["i", "j"];

/** The variables in a step. An index is a pill, and a value is a square. */
export function VariablePanel({ vars, meaning }: { vars: readonly Variable[]; meaning: Readonly<Record<string, string | undefined>> }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, value]) => {
        const colour = variableColour(name), index = INDEXES.includes(name);
        return (
          <span key={name} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: colour }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: index ? 30 : 38, height: index ? 26 : 34, padding: "0 8px",
              borderRadius: index ? 999 : 8, border: "2px solid " + colour, color: colour,
              background: "var(--surface)", fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums",
            }}>{value}</span>
            {meaning[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{meaning[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}
