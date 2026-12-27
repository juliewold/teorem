import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 14. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** Et JavaFX-vindu: Stage er vinduet, Scene er innholdet, og layouten ordner komponentene i en kolonne. */
export function FigurVindu() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Stage inneholder en Scene. Scene har en VBox med en Label og en Button" width={400} height={196}>
        <Box x={10} y={10} w={120} h={40} title="Stage" sub="vinduet" />
        <line x1={130} y1={30} x2={168} y2={30} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={170} y={10} w={120} h={40} title="Scene" sub="innholdet" />
        <line x1={230} y1={50} x2={230} y2={72} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={170} y={75} w={120} h={40} title="VBox" sub="layout, kolonne" accent />
        <Box x={10} y={140} w={170} h={46} title="Label" sub="tekst" />
        <Box x={210} y={140} w={170} h={46} title="Button" sub="knapp" />
        <line x1={200} y1={115} x2={95} y2={138} className="lf-line lf-dashed" />
        <line x1={260} y1={115} x2={295} y2={138} className="lf-line lf-dashed" />
      </Svg>
    </div>
  );
}

/** Hendelse: knappen kaller lambdaen når den trykkes, og lambdaen endrer teksten i Label. */
export function FigurHendelse() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Når knappen trykkes, kaller den lambdaen, som endrer teksten i Label" width={400} height={110}>
        <Box x={10} y={30} w={120} h={50} title="Button" sub="trykkes" />
        <line x1={130} y1={55} x2={168} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={149} y={48} textAnchor="middle" className="lf-text lf-small lf-muted">kaller</text>
        <Box x={170} y={30} w={130} h={50} title="Lambda" sub="setText(...)" accent />
        <line x1={300} y1={55} x2={318} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={320} y={30} w={70} h={50} title="Label" sub="teksten" />
      </Svg>
    </div>
  );
}
