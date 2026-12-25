/** Buttons that choose which example a simulation shows. */
export function ExampleButtons<Id extends string>({ examples, selected, onSelect }: { examples: readonly { id: Id; label: string }[]; selected: Id; onSelect: (id: Id) => void }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
      {examples.map(({ id, label }) => (
        <button key={id} aria-pressed={id === selected} onClick={() => onSelect(id)}
          style={{ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: id === selected ? 600 : 400, borderColor: id === selected ? "var(--fg)" : undefined }}>{label}</button>
      ))}
    </div>
  );
}
