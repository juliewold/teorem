import { Box, Cells, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 2. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** Tre grener: den første som er sann, blir utført. Resten hoppes over. */
export function FigurBetingelse() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Den første betingelsen som er sann, blir utført. De andre hoppes over" width={560} height={120}>
        <Box x={10} y={30} w={160} h={60} title="if" sub="sjekkes først" accent />
        <line x1={170} y1={60} x2={206} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={188} y={52} textAnchor="middle" className="lf-text lf-small lf-muted">usann</text>
        <Box x={210} y={30} w={160} h={60} title="else if" sub="sjekkes hvis if er usann" />
        <line x1={370} y1={60} x2={406} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={388} y={52} textAnchor="middle" className="lf-text lf-small lf-muted">usann</text>
        <Box x={410} y={30} w={140} h={60} title="else" sub="resten" />
      </Svg>
    </div>
  );
}

/** En løkke går én runde for hver verdi av i. Den aktive runden er markert. */
export function FigurLokke() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Løkken går tre runder med i lik 0, 1 og 2. Når i er 3, stopper den" width={560} height={110}>
        <Cells values={[0, 1, 2]} x={20} y={10} highlight={index => (index === 2 ? "lf-box-accent" : "lf-box")} label={index => `runde ${index + 1}`} />
        <text x={330} y={50} className="lf-text lf-small lf-muted">i &lt; 3 er usann når i er 3</text>
      </Svg>
    </div>
  );
}

/** Et argument blir kopiert inn i metoden. Metoden endrer kopien, og verdien i main er uendret. */
export function FigurKopi() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Metoden får en kopi av x. Endringen skjer bare på kopien" width={560} height={120}>
        <Box x={10} y={30} w={150} h={60} title="main: x" sub="5" />
        <line x1={170} y1={60} x2={226} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={198} y={52} textAnchor="middle" className="lf-text lf-small lf-muted">kopi</text>
        <Box x={230} y={30} w={150} h={60} title="endre: tall" sub="5, så 99" accent />
        <text x={440} y={66} className="lf-text lf-small lf-muted">x er fortsatt 5</text>
      </Svg>
    </div>
  );
}
