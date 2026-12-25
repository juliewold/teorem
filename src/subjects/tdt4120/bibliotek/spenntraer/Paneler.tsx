import type { ReactNode } from "react";
import { chipColour, ROLE_COLOURS } from "./farger";
import type { Variable } from "./steg";

// Brikke: hvit, med mørk kant og tekst i rollens farge. Samme form i figur, variabelpanel, tabell, kø og gul boks.
function chip(col: string) {
  return { background: "#ffffff", border: "2px solid " + col, color: col };
}

// Variabelpanelet: navn og verdi i brikker. Forklaringen står i den gule boksen.
export function VariablePanel({ vars }: { vars: readonly Variable[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 10px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = chipColour(name);
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6, ...chip(col), borderRadius: 10, padding: "2px 8px", minHeight: 30, boxSizing: "border-box" }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{name}</span>
            <span style={{ fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", color: col }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

// Nodeverdier med én rad per node, som i forelesning 8.
type Column = { label: string; key: string; get: (id: string) => ReactNode; hot?: (id: string) => boolean };
export function NodeTable({ ids, rows }: { ids: readonly string[]; rows: readonly Column[] }) {
  return <table aria-label="Nodeverdier" style={{ margin: "6px auto", borderSpacing: 4, textAlign: "center", fontSize: 14 }}>
    <thead><tr><th scope="col">Node</th>{rows.map(r => <th key={r.label} scope="col">{r.label}</th>)}</tr></thead>
    <tbody>{ids.map(v => <tr key={v}>
      <th scope="row"><span style={{ ...chip(ROLE_COLOURS.t), display: "block", padding: "2px 6px", background: "#ffffff", borderRadius: 999 }}>{v}</span></th>
      {rows.map(r => {
        const hot = r.hot?.(v);
        return <td key={r.label}><span style={{ ...chip(chipColour(r.key)), display: "block", padding: "2px 6px", minWidth: 26, borderRadius: 8, fontWeight: 600, fontVariantNumeric: "tabular-nums", background: hot ? "#fef3c7" : "#ffffff", outline: hot ? "2px solid #f59e0b" : "none" }}>{r.get(v)}</span></td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// Rekke av brikker, for prioritetskøen Q.
export function ItemRow({ title, items, color, empty }: { title: string; items: readonly string[]; color: string; empty: string }) {
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
        <span style={{ background: "#ffffff", border: "2px solid " + color, color, borderRadius: 999, padding: "1px 10px" }}>{title}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 38 }}>
        {items.length ? items.map((x, i) => (
          <span key={i} style={{ ...chip(color), borderRadius: 999, padding: "3px 10px", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{empty}</span>}
      </div>
    </div>
  );
}
