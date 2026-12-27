import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 13. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** En lambda har to deler: parametrene til venstre for pilen og kroppen til høyre. */
export function FigurLambda() {
  return (
    <div className="tdt4100-figur">
      <Svg label="En lambda består av parametere, en pil og en kropp" width={400} height={110}>
        <Box x={10} y={30} w={110} h={50} title="Parametere" sub="(a, b)" />
        <line x1={125} y1={55} x2={165} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={145} y={48} textAnchor="middle" className="lf-text lf-small lf-muted">pil</text>
        <Box x={170} y={30} w={100} h={50} title="Kropp" sub="a + b" accent />
        <text x={300} y={62} className="lf-text lf-small lf-muted">gir verdien tilbake</text>
      </Svg>
    </div>
  );
}

/** Strategi: Kasse bruker en Rabattregel. Regelen kan være en klasse eller en lambda. */
export function FigurStrategi() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Kasse bruker en Rabattregel. Medlemsrabatt og en lambda kan begge gis til Kasse" width={400} height={150}>
        <Box x={10} y={10} w={120} h={50} title="Kasse" sub="betal(pris)" />
        <line x1={130} y1={35} x2={168} y2={35} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={149} y={28} textAnchor="middle" className="lf-text lf-small lf-muted">bruker</text>
        <Box x={170} y={10} w={130} h={50} title="Rabattregel" sub="rabatt(pris)" accent />
        <Box x={10} y={100} w={180} h={44} title="Medlemsrabatt" sub="klasse: pris * 0.9" />
        <Box x={210} y={100} w={180} h={44} title="p -> p - 50" sub="lambda" />
        <line x1={100} y1={100} x2={210} y2={60} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <line x1={300} y1={100} x2={260} y2={60} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
      </Svg>
    </div>
  );
}
