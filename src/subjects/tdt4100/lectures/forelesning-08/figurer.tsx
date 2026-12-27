import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 8. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** Et unntak går opp gjennom kallene til det fanges, eller til programmet stopper. */
export function FigurUnntakOpp() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Unntaket kastes i divider, går opp til deler og til main. Ingen fanger det, så programmet stopper" width={560} height={190}>
        <Box x={180} y={10} w={200} h={50} title="main" sub="kaller deler(10, 0)" />
        <Box x={180} y={75} w={200} h={50} title="deler" sub="kaller divider(a, b)" />
        <Box x={180} y={140} w={200} h={40} title="divider" sub="a / b: kaster unntak" accent />
        <line x1={280} y1={138} x2={280} y2={127} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={280} y1={73} x2={280} y2={62} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={400} y={100} className="lf-text lf-small lf-muted">unntaket går opp</text>
      </Svg>
    </div>
  );
}

/** try-blokken stopper ved første feil. Resten av blokken hoppes over, og catch-blokken kjøres. */
export function FigurTryCatch() {
  return (
    <div className="tdt4100-figur">
      <Svg label="I try-blokken hoppes resten over når feilen oppstår. Så kjøres catch-blokken, og programmet fortsetter etter den" width={560} height={120}>
        <Box x={10} y={25} w={160} h={60} title="try" sub="linje 1 ok, linje 2 feil" />
        <line x1={170} y1={55} x2={225} y2={55} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <text x={198} y={48} textAnchor="middle" className="lf-text lf-small lf-muted">feil</text>
        <Box x={230} y={25} w={160} h={60} title="catch" sub="kjøres" accent />
        <line x1={390} y1={55} x2={445} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={450} y={25} w={100} h={60} title="videre" />
      </Svg>
    </div>
  );
}
