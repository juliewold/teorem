const KEYS = [2, 3, 5, 8];

/** A table with one place for each key from 0 to 9. The lecture and the overview show it. */
export function DirectAddressTable() {
  return (
    <div className="viz-wrap" aria-label="Direkte adressering: T[k] er plass k">
      <div className="small"><b>Tabell T med én plass per mulig nøkkel 0–9</b></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        {Array.from({ length: 10 }, (_, k) => {
          const used = KEYS.includes(k);
          return (
            <div key={k} style={{ textAlign: "center", width: 40 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>{k}</div>
              <div style={{
                width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 18,
                border: used ? "2px solid var(--fg)" : "2px dashed var(--muted)", background: used ? "var(--surface)" : "transparent", color: "var(--fg)",
              }}>{used ? k : ""}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
