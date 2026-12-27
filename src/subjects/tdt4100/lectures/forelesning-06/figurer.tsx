import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 6. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** Underklassene Hund og Katt har superklassen Dyr. Pilene peker mot superklassen. */
export function FigurArv() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Hund og Katt er underklasser av Dyr. De arver feltene og metodene til Dyr" width={400} height={170}>
        <Box x={125} y={10} w={150} h={55} title="Dyr" sub="navn, lyd()" />
        <line x1={95} y1={108} x2={170} y2={68} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={305} y1={108} x2={230} y2={68} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={20} y={110} w={150} h={50} title="Hund" sub="lyd() = Voff" accent />
        <Box x={230} y={110} w={150} h={50} title="Katt" sub="lyd() = Mjau" />
      </Svg>
    </div>
  );
}

/** Variabeltypen er Dyr, men objektet er en Hund. Metoden som kjøres, følger objektet. */
export function FigurDynamisk() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Variabelen d har typen Dyr, men objektet den peker til er en Hund. d.lyd() kjører Hund-versjonen" width={400} height={125}>
        <Box x={10} y={25} w={150} h={60} title="Dyr d" sub="variabeltype" />
        <line x1={160} y1={55} x2={213} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={186} y={47} textAnchor="middle" className="lf-text lf-small lf-muted">peker til</text>
        <Box x={215} y={25} w={175} h={60} title="Hund-objekt" sub="lyd() = Voff" accent />
        <text x={200} y={112} textAnchor="middle" className="lf-text lf-small lf-muted">d.lyd() kjører Hund-versjonen</text>
      </Svg>
    </div>
  );
}
