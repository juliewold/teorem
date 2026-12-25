// Figurene om kjøretiden til Quicksort i forelesning 3.
import type { ReactNode } from "react";
import { rt } from "../../../../components/lesson/teachingText";

const GOOD = "var(--green)", GOOD_SOFT = "color-mix(in srgb, var(--green) 14%, transparent)";
const BAD = "var(--red)", BAD_SOFT = "color-mix(in srgb, var(--red) 14%, transparent)";

const CARD = { border: "1px solid var(--line)", borderRadius: 12, padding: "10px 12px", background: "var(--surface)" };

/** Each row is a level in the tree. The numbers are how many elements each node has. */
function QuicksortCase({ title, color, rows, note, formula }: { title: string; color: string; rows: number[][]; note: string; formula: string }) {
  return (
    <div style={{ ...CARD, flex: "1 1 200px", minWidth: 180 }}>
      <div style={{ fontWeight: 600, color, marginBottom: 6 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        {rows.map((row, r) => (
          <div key={r} style={{ display: "flex", gap: 6 }}>
            {row.map((count, k) => (
              <div key={k} style={{ display: "flex", gap: 2 }}>
                {Array.from({ length: count }, (_, i) => <div key={i} style={{ width: 14, height: 14, boxSizing: "border-box", border: "2px solid " + color, borderRadius: 3, background: "var(--surface)" }} />)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, fontSize: 14 }}>{rt(note)}</div>
      <div style={{ marginTop: 4, fontWeight: 600 }}>{rt(formula)}</div>
    </div>
  );
}

export function QuicksortCases() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "12px 0" }}>
      <QuicksortCase title="Beste tilfelle" color={GOOD} rows={[[15], [7, 7], [3, 3, 3, 3], [1, 1, 1, 1, 1, 1, 1, 1]]}
        note="Pivot deler i to omtrent like store deler. Hver deling halverer størrelsen, så det er $\lg n$ nivåer, og hvert nivå koster $\Theta(n)$." formula="$\Theta(n \lg n)$" />
      <QuicksortCase title="Gjennomsnittlig" color={GOOD} rows={[[8], [3, 4], [1, 1, 1, 2]]}
        note="Tilfeldig pivot deler ofte ganske jevnt. Forventet tid er som i beste tilfelle." formula="$\Theta(n \lg n)$" />
      <QuicksortCase title="Verste tilfelle" color={BAD} rows={[[8], [7], [6], [5], [4], [3], [2], [1]]}
        note="Pivot er alltid minst eller størst, så den ene delen er tom. Med tilfeldig pivot er dette sjeldent." formula="$n + (n-1) + \ldots + 1 = \Theta(n^2)$" />
    </div>
  );
}

function Segment({ children, color, soft, flex }: { children: ReactNode; color: string; soft: string; flex: number }) {
  return <div style={{ flex, minWidth: 0, height: 34, boxSizing: "border-box", border: "2px solid " + color, background: soft, color, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14 }}>{children}</div>;
}
const Good = ({ children, flex = 1 }: { children: ReactNode; flex?: number }) => <Segment color={GOOD} soft={GOOD_SOFT} flex={flex}>{children}</Segment>;
const Bad = ({ children, flex = 1 }: { children: ReactNode; flex?: number }) => <Segment color={BAD} soft={BAD_SOFT} flex={flex}>{children}</Segment>;
const Row = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", gap: 4, width: "100%" }}>{children}</div>;

const PANEL = { ...CARD, flex: "1 1 260px", minWidth: 240 };
const PANEL_TITLE = { fontWeight: 600, fontSize: 15, marginBottom: 6 };
const PANEL_NOTE = { fontSize: 14, lineHeight: 1.4, marginTop: 8 };
const LEVELS = [[16], [8, 8], [4, 4, 4, 4], [2, 2, 2, 2, 2, 2, 2, 2]];

/** Why a random pivot gives n lg n in expectation. */
export function ExpectedTimeFig() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "14px 0" }}>
      <div style={PANEL}>
        <div style={PANEL_TITLE}>1. Én pivot kan splitte på to måter</div>
        <div className="small" style={{ marginBottom: 4 }}>n = 16. Tallene er størrelsene på de to delene.</div>
        <Row><Good flex={8}>8</Good><Good flex={8}>8</Good></Row>
        <div className="small" style={{ margin: "2px 0 8px" }}>Jevn: 8 og 8. Gir god fremdrift.</div>
        <Row><Bad>1</Bad><Bad flex={15}>15</Bad></Row>
        <div className="small" style={{ margin: "2px 0 0" }}>Ujevn: 1 og 15. Gir liten fremdrift.</div>
      </div>
      <div style={PANEL}>
        <div style={PANEL_TITLE}>2. Halvparten av valgene er gode</div>
        <div className="small" style={{ marginBottom: 6 }}>Pivoten er tilfeldig. Med sannsynlighet 1/2 havner den i den midterste halvdelen av den sorterte rekkefølgen. Da er begge delene omtrent en fjerdedel av n eller større.</div>
        <Row><Bad>dårlig</Bad><Good flex={2}>god</Good><Bad>dårlig</Bad></Row>
        <div className="small" style={{ display: "flex", justifyContent: "space-between", marginTop: 2 }}><span>minste</span><span>største</span></div>
        <div style={PANEL_NOTE}>{rt("Hver god splitt krymper størrelsen med en fast brøkdel. Derfor er det $O(\\lg n)$ nivåer i forventning.")}</div>
      </div>
      <div style={PANEL}>
        <div style={PANEL_TITLE}>3. Hvert nivå koster n</div>
        <div className="small" style={{ marginBottom: 6 }}>Jevne splitt: Σ = 16 på hvert nivå. Ujevne splitt gir flere nivåer, men hvert nivå koster fortsatt n.</div>
        {LEVELS.map((level, k) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <div style={{ display: "flex", gap: 3, flex: 1 }}>{level.map((size, t) => <Segment key={t} color="var(--blue)" soft="var(--blue-soft)" flex={size}>{size}</Segment>)}</div>
            <span style={{ fontSize: 13, fontWeight: 600, minWidth: 40 }}>Σ = 16</span>
          </div>
        ))}
        <div style={PANEL_NOTE}>{rt("Totalt: $O(\\lg n)$ nivåer i forventning, og $n$ per nivå, altså $\\Theta(n\\lg n)$ forventet tid.")}</div>
      </div>
    </div>
  );
}
