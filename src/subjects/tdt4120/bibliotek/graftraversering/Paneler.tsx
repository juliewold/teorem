import { Fragment, type ReactNode } from "react";
import { chip, roleOf, textColour, type GraphRole } from "./farger";
import type { Variable } from "./steg";

// Variabelpanelet: navn i rollens farge, og verdi som brikke. Ingen forklaringstekst her; den står i gul boks.
// Rollen følger av navnet.
export function VariablePanel({ vars }: { vars: readonly Variable[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const r = roleOf(name);
        const ch = chip(r);
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: textColour(r) }}>{name}</span>
            <span data-chip={r} style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + ch.border, color: ch.color, background: ch.background,
              fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

// Nabomatrisen: verdiene er nøytrale firkanter, og rader og kolonner er noder.
export function MatrixTable({ ids, rows }: { ids: readonly string[]; rows: readonly { label: string; get: (id: string) => ReactNode }[] }) {
  const cols = `auto repeat(${ids.length}, minmax(36px, 1fr))`;
  return (
    <div style={{ display: "grid", gridTemplateColumns: cols, gap: 5, alignItems: "center", margin: "6px 0", maxWidth: "100%", overflowX: "auto" }}>
      <span />
      {ids.map(v => <span key={"h" + v} style={{ textAlign: "center", fontWeight: 600, fontSize: 14, borderRadius: 999, border: "1px solid #78716c", padding: "1px 6px", background: "#ffffff", color: "#1c1917" }}>{v}</span>)}
      {rows.map((r, k) => (
        <Fragment key={"r" + k}>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--fg)", paddingRight: 4 }}>{r.label}</span>
          {ids.map(v => {
            const ch = chip("t");
            return (
              <span key={r.label + v} data-chip="t" style={{ border: "2px solid " + ch.border, borderRadius: 8, minHeight: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", color: ch.color, background: ch.background, fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums" }}>{r.get(v)}</span>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
}

type Column = { label: string; role: GraphRole; get: (id: string) => ReactNode };
export function NodeValues({ ids, columns }: { ids: readonly string[]; columns: readonly Column[] }) {
  return (
    <table className="graph-node-values" aria-label="Nodeverdier">
      <thead>
        <tr>
          <th scope="col">Node</th>
          {columns.map(column => <th key={column.label} scope="col" style={{ color: textColour(column.role) }}>{column.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {ids.map(id => <tr key={id}>
          <th scope="row"><span>{id}</span></th>
          {columns.map(column => {
            const color = chip(column.role);
            return <td key={column.label}><span data-chip={column.role} style={{
              borderColor: color.border, color: color.color, background: color.background,
            }}>{column.get(id)}</span></td>;
          })}
        </tr>)}
      </tbody>
    </table>
  );
}

// Kø eller stakk som rekke av firkanter i rollens farge. Front og bak (eller bunn og topp) er merket med tekst.
type ItemRowProps = { title: string; items: readonly string[]; role: GraphRole; empty: string; before?: string; after?: string };
export function ItemRow({ title, items, role, empty, before, after }: ItemRowProps) {
  const ch = chip(role);
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, color: textColour(role) }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 42 }}>
        {before && <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>{before}</span>}
        {items.length ? items.map((x, i) => (
          <span key={i} data-chip={role} style={{ border: "2px solid " + ch.border, borderRadius: 8, padding: "4px 10px", fontWeight: 600, fontSize: 16, color: ch.color, background: ch.background, minWidth: 36, textAlign: "center" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{empty}</span>}
        {after && <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>{after}</span>}
      </div>
    </div>
  );
}
