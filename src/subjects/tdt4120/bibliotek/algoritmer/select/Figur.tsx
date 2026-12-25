import type { ReactNode } from "react";
import { chip } from "../../sortering/brikkefarger";

/** Groups of five, their medians, the median of the medians, and the partition around it. */
export function SelectFigure() {
  const groups = [[9, 1, 7, 3, 5], [12, 4, 8, 2, 10], [6, 14, 11, 13, 15]];
  const meds = groups.map(g => [...g].sort((a, b) => a - b)[2]);
  const pivot = [...meds].sort((a, b) => a - b)[1];
  const lo = [1, 2, 3, 4, 5, 6, 7];
  const hi = [9, 10, 11, 12, 13, 14, 15];
  const box = (v: number, key: string | number, role?: string) => (
    <span key={key} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, boxSizing: "border-box", borderRadius: 8, border: "3px solid " + (role ? chip(role).border : "var(--fg)"), background: role ? chip(role).background : "var(--surface)", color: role ? chip(role).color : "var(--fg)", fontWeight: 600, fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{v}</span>
  );
  const gBox = (g: number[], gi: number) => (
    <div key={"g" + gi} style={{ border: "2px dashed #16a34a", borderRadius: 12, padding: 6, display: "flex", gap: 6 }}>
      {g.map((v, k) => box(v, k, v === meds[gi] ? "j" : undefined))}
    </div>
  );
  const sec = (title: string, body: ReactNode, arrow = false) => (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 4 }}>{title}</div>
      {body}
      {arrow && <div aria-hidden="true" style={{ textAlign: "center", fontSize: 20, fontWeight: 600, color: "var(--muted)", lineHeight: 1, marginTop: 4 }}>↓</div>}
    </div>
  );
  return (
    <div style={{ padding: 6 }}>
      {sec("1. Del i grupper på fem tall", <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{groups.map(gBox)}</div>, true)}
      {sec("2. Finn medianen i hver gruppe (oransje)", <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {meds.map((m, k) => box(m, k, "j"))}
      </div>, true)}
      {sec("3. Medianen av medianene er pivot (rosa)", <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {box(pivot, "piv", "x")}
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--muted)" }}>median av {meds.join(", ")}</span>
      </div>, true)}
      {sec("4. Del rundt pivot: ≤ x til venstre, > x til høyre", <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ border: "2px solid #2563eb", borderRadius: 10, padding: 6, display: "flex", flexWrap: "wrap", gap: 5 }}>{lo.map((v, k) => box(v, "l" + k, "i"))}</span>
        {box(pivot, "pp", "g")}
        <span style={{ border: "2px solid #7c3aed", borderRadius: 10, padding: 6, display: "flex", flexWrap: "wrap", gap: 5 }}>{hi.map((v, k) => box(v, "h" + k, "key"))}</span>
      </div>)}
      <div style={{ marginTop: 10, fontSize: 14, color: "var(--muted)", fontWeight: 600 }}>
        Pivot har rang 8 av 15, og vi leter etter det 8. minste. Pivot er altså svaret. Ellers fortsetter vi bare i den siden som inneholder det vi leter etter.
      </div>
    </div>
  );
}
