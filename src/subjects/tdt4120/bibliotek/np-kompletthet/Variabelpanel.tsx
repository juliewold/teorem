import { Box } from "./Brikke";
import { pageColour } from "./farger";
import type { Variable } from "./steg";

/** The variables of a step. The name has the colour of the role, and the value is a box in the same colour. */
export function VariablePanel({ items }: { items: readonly Variable[] }) {
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignItems: "center", minHeight: 44, boxSizing: "border-box" }}>
      {items.map((it, k) => (
        <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontWeight: 600, fontSize: 16, color: pageColour(it.role) }}>{it.n}</span>
          <Box role={it.role} shape={it.idx ? "index" : "square"} size={it.idx ? 30 : 34} wide={it.wide}>
            {it.v === null ? "–" : it.v}
          </Box>
        </span>
      ))}
    </div>
  );
}
