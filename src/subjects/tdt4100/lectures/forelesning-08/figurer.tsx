import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 8. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** Et unntak går opp gjennom kallene til det fanges, eller til programmet stopper. */
export function FigurUnntakOpp() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Unntaket kastes i divider, går opp til deler og til main. Ingen fanger det, så programmet stopper" width={400} height={210}>
        <Box x={100} y={10} w={200} h={50} title="main" sub="kaller deler(10, 0)" />
        <Box x={100} y={75} w={200} h={50} title="deler" sub="kaller divider(a, b)" />
        <Box x={100} y={140} w={200} h={40} title="divider" sub="a / b: kaster unntak" accent />
        <line x1={200} y1={138} x2={200} y2={127} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={200} y1={73} x2={200} y2={62} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={200} y={200} textAnchor="middle" className="lf-text lf-small lf-muted">unntaket går opp til noen fanger det</text>
      </Svg>
    </div>
  );
}

/** try-blokken stopper ved første feil. Catch-blokken kjøres, og programmet fortsetter etter den. */
export function FigurTryCatch() {
  return (
    <div className="tdt4100-figur">
      <Svg label="I try-blokken hoppes resten over når feilen oppstår. Så kjøres catch-blokken, og programmet fortsetter etter den" width={400} height={120}>
        <Box x={10} y={25} w={110} h={60} title="try" sub="linje 2 feiler" />
        <line x1={120} y1={55} x2={143} y2={55} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <text x={132} y={47} textAnchor="middle" className="lf-text lf-small lf-muted">feil</text>
        <Box x={145} y={25} w={110} h={60} title="catch" sub="kjøres" accent />
        <line x1={255} y1={55} x2={278} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={280} y={25} w={110} h={60} title="videre" sub="etter catch" />
      </Svg>
    </div>
  );
}
