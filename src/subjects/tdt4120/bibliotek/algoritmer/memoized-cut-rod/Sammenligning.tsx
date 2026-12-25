import { useState } from "react";
import { CutRodSimulation } from "../cut-rod/Simulering";
import { MemoizedCutRodSimulation } from "./Simulering";

/** CUT-ROD and CUT-ROD′ on the same rod, one at a time. */
export function CutRodComparison() {
  const [store, setStore] = useState(false);
  const button = (label: string, value: boolean) => (
    <button onClick={() => setStore(value)} style={{ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: store === value ? 600 : 400, borderColor: store === value ? "var(--fg)" : undefined }}>{label}</button>
  );
  return (
    <div>
      <div style={{ display: "flex", gap: 6, margin: "8px 0 0", flexWrap: "wrap" }}>
        {button("Uten lagring", false)}
        {button("Med lagring (cache)", true)}
      </div>
      {store ? <MemoizedCutRodSimulation /> : <CutRodSimulation />}
    </div>
  );
}
