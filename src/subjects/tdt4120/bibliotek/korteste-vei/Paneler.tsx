import { PATH_COLORS } from "./farger";
import type { Estimates } from "./relax";
import { showNumber } from "./tekst";
import "./korteste-vei.css";

// Hvilken variabel et navn i variabelpanelet tilhører. «u.d» og «v.d» er d, «v.π» er π, «w(u,v)» er w.
function varKey(name: string) {
  const dot = name.match(/\.([dπ])$/);
  if (dot) return dot[1];
  if (name.startsWith("d[")) return "d";
  if (name.startsWith("w(")) return "w";
  if (name.startsWith("π[")) return "π";
  return name;
}

// Variabelpanelet: navn og verdi i variabelens farge. Forklaringen står i den gule boksen.
export function VariablePanel({ vars }: { vars?: readonly (readonly [string, unknown])[] }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = PATH_COLORS[varKey(name)] || "var(--fg)";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val === null || val === undefined ? "–" : String(val)}</span>
          </span>
        );
      })}
    </div>
  );
}

// Innholdet i en kø, en mengde eller en utskrift, på én rad under figuren. hot er plassene som er markert.
export function Chips({ label, items, color, hot = [], empty = "tom" }: { label: string; items: readonly string[]; color: string; hot?: readonly number[]; empty?: string }) {
  return (
    <div style={{ margin: "6px 0", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14, fontWeight: 600, color, minWidth: 92 }}>{label}</span>
      {items.length ? items.map((x, i) => (
        <span key={i} style={{ border: "2px solid " + color, borderRadius: 999, padding: "2px 10px", fontWeight: 600, fontSize: 15, color, background: hot.includes(i) ? "var(--line)" : "var(--surface)", boxShadow: hot.includes(i) ? "0 0 0 3px " + color : "none", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{x}</span>
      )) : <span className="small muted">{empty}</span>}
    </div>
  );
}

/** Every node with its d and π. The nodes in `marked` are the ones this step works on. */
export function EstimateTable({ nodes, d, pi, marked }: Estimates & { nodes: readonly string[]; marked: readonly (string | null | undefined)[] }) {
  return (
    <table className="estimate-table" aria-label="Avstander og forgjengere">
      <thead><tr><th scope="col">Node</th><th scope="col">d</th><th scope="col">π</th></tr></thead>
      <tbody>
        {nodes.map(node => (
          <tr key={node} className={marked.includes(node) ? "is-marked" : undefined}>
            <th scope="row">{node}</th>
            <td>{d[node] === undefined ? "–" : showNumber(d[node])}</td>
            <td>{pi[node] === undefined ? "–" : pi[node] ?? "NIL"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
