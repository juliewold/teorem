// Figurer til begrepene i grådighet, som både forelesningen og oversikten viser.
import { roleText } from "./farger";

/** Pay 65 kr with the coins 1, 15, 30, 45, 50, 60 and 100. The greedy choice is 60, and then five ones. The best is 50 and 15. */
export function GreedyCoins() {
  const coin = (v: number, col: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 46, height: 46, borderRadius: "50%", border: "3px solid " + col, color: col, fontWeight: 600, fontSize: 18, background: "var(--surface)" }}>{v}</span>
  );
  const row = (label: string, vals: number[], col: string, note: string) => (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, color: col }}>{label}</div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {vals.map((v, i) => <span key={i}>{coin(v, col)}</span>)}
        <span style={{ marginLeft: 8, fontSize: 15, fontWeight: 600 }}>{note}</span>
      </div>
    </div>
  );
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: "10px 12px", margin: "10px 0" }} role="img" aria-label="Betal 65 kr. Grådig velger 60, 1, 1, 1, 1 og 1: seks mynter. Best er 50 og 15: to mynter.">
      {row("Grådig: størst mynt først", [60, 1, 1, 1, 1, 1], roleText("i"), "= 65 kr, med 6 mynter")}
      {row("Best: 50 og 15", [50, 15], roleText("ok"), "= 65 kr, med 2 mynter")}
    </div>
  );
}
