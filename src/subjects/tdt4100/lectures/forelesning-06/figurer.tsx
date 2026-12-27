import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 6. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** Underklassene Hund og Katt har superklassen Dyr. Pilene peker mot superklassen. */
export function FigurArv() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Hund og Katt er underklasser av Dyr. De arver feltene og metodene til Dyr" width={560} height={170}>
        <Box x={190} y={10} w={180} h={55} title="Dyr" sub="navn, lyd()" />
        <line x1={155} y1={108} x2={225} y2={68} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={375} y1={108} x2={335} y2={68} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={80} y={110} w={150} h={50} title="Hund" sub="lyd() = Voff" accent />
        <Box x={300} y={110} w={150} h={50} title="Katt" sub="lyd() = Mjau" />
      </Svg>
    </div>
  );
}

/** Variabeltypen er Dyr, men objektet er en Hund. Metoden som kjøres, følger objektet. */
export function FigurDynamisk() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Variabelen d har typen Dyr, men objektet den peker til er en Hund. d.lyd() kjører Hund-versjonen" width={560} height={120}>
        <Box x={10} y={30} w={180} h={60} title="Dyr d" sub="variabeltype" />
        <line x1={190} y1={60} x2={266} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={228} y={52} textAnchor="middle" className="lf-text lf-small lf-muted">peker til</text>
        <Box x={270} y={30} w={200} h={60} title="Hund-objekt" sub="objekttype: lyd() = Voff" accent />
        <text x={370} y={112} textAnchor="middle" className="lf-text lf-small lf-muted">d.lyd() kjører Hund-versjonen</text>
      </Svg>
    </div>
  );
}
