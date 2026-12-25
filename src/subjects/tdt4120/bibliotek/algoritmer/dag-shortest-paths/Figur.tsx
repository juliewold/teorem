import { PATH_COLORS } from "../../korteste-vei/farger";
import type { DagStep } from "./kjoring";

/** The nodes in the order they are processed. The current one has the colour of u, and the finished ones are grey. */
export function ProcessingOrder({ step: { order, u, finished } }: { step: DagStep }) {
  return (
    <div style={{ margin: "6px 0", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14, fontWeight: 600, minWidth: 110 }}>Behandlingsrekkefølge</span>
      {order.map((node, i) => {
        const current = node === u, done = finished.includes(node);
        return (
          <span key={node} title={`Nummer ${i + 1} i topologisk rekkefølge`} style={{ border: "2px solid " + (current ? PATH_COLORS.u : "var(--line)"), borderRadius: 999, padding: "2px 10px", fontWeight: 600, fontSize: 15, background: done ? "var(--line)" : "var(--surface)", color: current ? PATH_COLORS.u : "var(--fg)", opacity: done && !current ? 0.6 : 1 }}>{`${i + 1}. ${node}`}</span>
        );
      })}
    </div>
  );
}
