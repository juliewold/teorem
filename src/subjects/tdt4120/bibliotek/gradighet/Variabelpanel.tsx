import { chip, roleText } from "./farger";
import type { Variable } from "./steg";

const INDEXES = ["i", "m", "k"];

/** The variables in a step. An index is a pill, and a value is a square. */
export function VariablePanel({ vars, meaning }: { vars: readonly Variable[]; meaning: Readonly<Record<string, string | undefined>> }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, value, role = name]) => {
        const { border, color, background } = chip(role), index = INDEXES.includes(name);
        return (
          <span key={name} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: roleText(role) }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: index ? 30 : 38, height: index ? 26 : 34, padding: "0 8px",
              borderRadius: index ? 999 : 8, border: "2px solid " + border, color, background,
              fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums",
            }}>{value}</span>
            {meaning[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{meaning[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}
