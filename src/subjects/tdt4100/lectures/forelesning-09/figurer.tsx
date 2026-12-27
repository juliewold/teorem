import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 9. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** Teksten går gjennom Scanner én linje om gangen, og hver linje deles opp og gjøres om til tall. */
export function FigurTekstFlyt() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Tekst fra fil eller tekst i minnet går gjennom Scanner, deles med split, og gjøres om til tall med parseInt" width={400} height={110}>
        <Box x={5} y={25} w={85} h={60} title="Tekst" sub="fil eller String" />
        <line x1={92} y1={55} x2={112} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={115} y={25} w={85} h={60} title="Scanner" sub="nextLine()" accent />
        <line x1={202} y1={55} x2={222} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={225} y={25} w={75} h={60} title="split" sub="deler[]" />
        <line x1={302} y1={55} x2={322} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={325} y={25} w={70} h={60} title="parseInt" sub="tall" />
      </Svg>
    </div>
  );
}

/** En PrintWriter skriver til en Writer. Writeren kan være en fil, eller tekst i minnet. */
export function FigurSkriver() {
  return (
    <div className="tdt4100-figur">
      <Svg label="PrintWriter skriver til en Writer, som kan være en fil eller tekst i minnet" width={400} height={100}>
        <Box x={10} y={20} w={120} h={60} title="PrintWriter" sub="println(...)" accent />
        <line x1={132} y1={50} x2={168} y2={50} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={170} y={20} w={100} h={60} title="Writer" sub="grensesnitt" />
        <line x1={272} y1={40} x2={300} y2={28} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={272} y1={60} x2={300} y2={72} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={330} y={34} textAnchor="middle" className="lf-text lf-small lf-muted">fil</text>
        <text x={330} y={78} textAnchor="middle" className="lf-text lf-small lf-muted">StringWriter</text>
      </Svg>
    </div>
  );
}
