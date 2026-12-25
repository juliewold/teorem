import { MAP_COLOURS, pageColour } from "../../np-kompletthet/farger";
import { SUBSET_ROWS, SUBSET_TARGET } from "./eksempler";

/** The numbers made from the formula, and the sum of the chosen ones. */
export function SubsetTable() {
  const sum = SUBSET_TARGET.map((_, j) => SUBSET_ROWS.filter(r => r.sel).reduce((a, r) => a + r.v[j], 0));
  const ok = sum.every((s, j) => s === SUBSET_TARGET[j]);
  return (
    <div style={{ overflowX: "auto", margin: "8px 0" }}>
      <table className="tab" style={{ width: "auto", margin: "0 auto" }}>
        <thead><tr><th>Tall</th>{["x1", "x2", "x3", "(4)", "(5)", "(6)", "(7)"].map(h => <th key={h} style={{ textAlign: "center" }}>{h}</th>)}<th>valgt</th></tr></thead>
        <tbody>
          {SUBSET_ROWS.map((r, i) => (
            <tr key={i} style={{ background: r.sel ? "var(--green-soft)" : "transparent" }}>
              <td style={{ whiteSpace: "nowrap", fontSize: 12, color: r.n.startsWith("slakk") ? pageColour("p") : undefined, fontWeight: r.n.startsWith("slakk") ? 600 : undefined }}>{r.n}</td>
              {r.v.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: v ? 600 : 400, color: v ? "inherit" : "var(--muted)", minWidth: 22 }}>{v}</td>)}
              <td style={{ textAlign: "center", color: MAP_COLOURS.ok, fontWeight: 600 }}>{r.sel ? "✓" : ""}</td>
            </tr>
          ))}
          <tr>
            <td style={{ fontWeight: 600 }}>t</td>
            {SUBSET_TARGET.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 600 }}>{v}</td>)}
            <td />
          </tr>
          <tr>
            <td style={{ fontSize: 12 }}>sum av valgte</td>
            {sum.map((v, j) => <td key={j} style={{ textAlign: "center", color: v === SUBSET_TARGET[j] ? MAP_COLOURS.ok : MAP_COLOURS.bad, fontWeight: 600 }}>{v}</td>)}
            <td style={{ fontSize: 12 }}>{ok ? "stemmer med t" : "stemmer ikke"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
