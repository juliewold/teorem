// Forelesning 5: heap-egenskapen vist som tre og som tabell, side om side. Ingen simulering: en statisk figur
// som viser forskjellen mellom en maks-heap og en tabell som ikke er en heap.

// Posisjonene i treet for plass 1–5 i tabellen (samme plassering som i simuleringene).
type Edge = readonly [parent: number, child: number];
const POS: Record<string, readonly [x: number, y: number]> = { 1: [120, 26], 2: [60, 96], 3: [180, 96], 4: [30, 166], 5: [90, 166] };
const KANTER: Edge[] = [[1, 2], [1, 3], [2, 4], [2, 5]];

function HeapTre({ verdier, brudd = [] }: { verdier: readonly number[]; brudd?: readonly Edge[] }) {
  return (
    <svg viewBox="0 0 240 200" width="100%" style={{ maxWidth: 240, display: "block", margin: "0 auto" }} role="img" aria-label={"Tre med verdiene " + verdier.join(", ")}>
      {KANTER.map(([a, b]) => {
        const feil = brudd.some(([x, y]) => x === a && y === b);
        return <line key={a + "-" + b} x1={POS[a][0]} y1={POS[a][1] + 18} x2={POS[b][0]} y2={POS[b][1] - 18} stroke={feil ? "#dc2626" : "#94a3b8"} strokeWidth={feil ? 4 : 2} />;
      })}
      {Object.entries(POS).map(([p, [x, y]]) => {
        const feil = brudd.some(([a]) => a === Number(p));
        return (
          <g key={p}>
            <circle cx={x} cy={y} r={18} fill="var(--surface)" stroke={feil ? "#dc2626" : "#2563eb"} strokeWidth={3} />
            <text x={x} y={y + 6} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--fg)">{verdier[Number(p) - 1]}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Tabellen under treet, med plassnummer under hver verdi.
function Tabell({ verdier, brudd = [] }: { verdier: readonly number[]; brudd?: readonly Edge[] }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 6 }}>
      {verdier.map((v, k) => {
        const p = k + 1;
        const feil = brudd.some(([a, b]) => a === p || b === p);
        return (
          <div key={p} style={{ textAlign: "center" }}>
            <div style={{ width: 36, height: 36, lineHeight: "36px", border: `2px solid ${feil ? "#dc2626" : "#2563eb"}`, borderRadius: 6, fontWeight: 600, background: "var(--surface)" }}>{v}</div>
            <div style={{ fontSize: 14, color: "var(--muted)" }}>{p}</div>
          </div>
        );
      })}
    </div>
  );
}

// To paneler: en gyldig maks-heap til venstre, og en tabell som bryter heap-egenskapen til høyre.
export function HeapPar() {
  const gyldig = [9, 4, 7, 2, 1];
  const ugyldig = [4, 9, 7, 2, 1];
  const brudd: Edge[] = [[1, 2]];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, margin: "10px 0" }}>
      <div style={{ flex: "1 1 280px", minWidth: 0, border: "1px solid var(--line)", borderRadius: 10, padding: 10, background: "var(--surface)" }}>
        <div style={{ fontWeight: 600, color: "var(--v-r)" }}>Maks-heap: alle foreldre er minst like store som barna</div>
        <HeapTre verdier={gyldig} />
        <Tabell verdier={gyldig} />
      </div>
      <div style={{ flex: "1 1 280px", minWidth: 0, border: "1px solid var(--line)", borderRadius: 10, padding: 10, background: "var(--surface)" }}>
        <div style={{ fontWeight: 600, color: "var(--l5-max, #be123c)" }}>Ikke en heap: 4 har barnet 9, som er større</div>
        <HeapTre verdier={ugyldig} brudd={brudd} />
        <Tabell verdier={ugyldig} brudd={brudd} />
      </div>
    </div>
  );
}
