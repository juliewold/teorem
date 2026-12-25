type Item = { t: string; c: string };

/** Stable sorting: equal values keep their order. */
export function StableSortFigure() {
  const box = ({ t, c }: Item, k: number) => (
    <div key={k} style={{ minWidth: 74, padding: "5px 8px", borderRadius: 8, border: `2px solid ${c}`, background: "var(--surface)", textAlign: "center", fontWeight: 600 }}>{t}</div>
  );
  const row = (label: string, items: readonly Item[], note: string) => (
    <div style={{ margin: "8px 0" }}>
      <div className="small muted">{label}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "4px 0" }}>{items.map(box)}</div>
      <div className="small">{note}</div>
    </div>
  );
  // The colours follow the theme, so the text is readable in both.
  const a = { t: "(3, 4)", c: "var(--v-i)" };
  const b = { t: "(3, 2)", c: "var(--fg)" };
  const c = { t: "(1, 5)", c: "var(--muted)" };
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Stabil sortering på x</b>
      {row("Input", [a, b, c], "(3, 4) og (3, 2) har samme x = 3. (3, 4) står først i input.")}
      {row("Stabil: like x beholder rekkefølgen", [c, a, b], "(3, 4) står fortsatt før (3, 2).")}
      {row("Ustabil: like x kan bytte plass", [c, b, a], "(3, 2) står nå før (3, 4). Riktig på x, men ikke stabil.")}
    </section>
  );
}
