import { chip, CODE_WINDOW } from "../../graftraversering/farger";
import type { Priorities } from "./steg";

/** The priority queue as a list, in the style of the code window. The first item is the next one out. */
export function PriorityQueue({ queue, priorities }: { queue: readonly string[]; priorities: Priorities }) {
  const { border, background, color } = chip("p");
  return (
    <div style={{ ...CODE_WINDOW, borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "#e5e7eb" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2a3044", borderBottom: "1px solid #343b52" }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 600, color: "#c9cfdd", marginRight: 44 }}>Prioritetskø Q</span>
      </div>
      <div style={{ padding: "6px 0", minHeight: 150 }}>
        {queue.length ? queue.map((x, k) => (
          <div key={x} style={{ display: "flex", alignItems: "center", gap: 12, padding: "5px 12px", background: k === 0 ? "rgba(255, 255, 255, 0.10)" : "transparent", borderLeft: "4px solid " + (k === 0 ? "#e5e7eb" : "transparent"), fontWeight: k === 0 ? 600 : 400 }}>
            <span style={{ fontSize: 18, fontWeight: 600, minWidth: 28 }}>{x}</span>
            <span data-chip="p" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: 40, height: 26, padding: "0 8px", borderRadius: 999, border: "2px solid " + border, background, color, fontWeight: 600, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>p = {priorities[x]}</span>
            {k === 0 && <span style={{ marginLeft: "auto", color: "#e5e7eb", fontSize: 13 }}>tas ut neste</span>}
          </div>
        )) : <div style={{ padding: "8px 12px", color: "#9ca3af" }}>Køen er tom</div>}
      </div>
    </div>
  );
}
