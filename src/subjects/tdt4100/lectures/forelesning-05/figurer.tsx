import { Box, Cells, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 5. De tegnes i SVG og er laget for en bredde på 400, så teksten er lesbar på telefon.

/** En Bil har en Motor. Feltet motor peker til et eget objekt. */
export function FigurHarEn() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Bil-objektet har et felt motor som peker til et Motor-objekt" width={400} height={100}>
        <Box x={10} y={20} w={150} h={60} title="Bil" sub="modell = Golf" />
        <line x1={160} y1={50} x2={203} y2={50} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={182} y={42} textAnchor="middle" className="lf-text lf-small lf-muted">motor</text>
        <Box x={205} y={20} w={150} h={60} title="Motor" sub="hk = 150" accent />
      </Svg>
    </div>
  );
}

/** Tre variabler peker til samme Student-objekt. Endringer i objektet synes i alle tre. */
export function FigurDeltObjekt() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Variabelen ola og listene kurs og gruppe peker til samme Student-objekt" width={400} height={180}>
        <Box x={10} y={20} w={100} h={40} title="ola" />
        <Box x={10} y={70} w={100} h={40} title="kurs" sub="liste" />
        <Box x={10} y={120} w={100} h={40} title="gruppe" sub="liste" />
        <line x1={110} y1={40} x2={225} y2={75} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={110} y1={90} x2={225} y2={90} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={110} y1={140} x2={225} y2={105} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={225} y={60} w={165} h={60} title="Student" sub="navn = Ola Nordmann" accent />
      </Svg>
    </div>
  );
}

/** En ArrayList har plasser med indeks. get(i) henter det som står i plassen med indeks i. */
export function FigurListe() {
  return (
    <div className="tdt4100-figur">
      <Svg label="En ArrayList med to plasser: indeks 0 har Ola og indeks 1 har Kari" width={400} height={110}>
        <Cells values={["Ola", "Kari"]} x={20} y={10} highlight={index => (index === 0 ? "lf-box-accent" : "lf-box")} label={index => `indeks ${index}`} />
        <text x={200} y={50} className="lf-text lf-small lf-muted">size() er 2</text>
      </Svg>
    </div>
  );
}

/** To objekter med samme navn er to ulike objekter. == er usann, og equals er sann når den er overstyrt. */
export function FigurLikhet() {
  return (
    <div className="tdt4100-figur">
      <Svg label="To Student-objekter med samme navn. == er usann fordi de er to objekter. equals er sann fordi innholdet er likt" width={400} height={160}>
        <Box x={10} y={10} w={170} h={60} title="a" sub="navn = Kari" />
        <Box x={220} y={10} w={170} h={60} title="b" sub="navn = Kari" accent />
        <text x={200} y={104} textAnchor="middle" className="lf-text lf-small lf-muted">a == b: false (to objekter)</text>
        <text x={200} y={130} textAnchor="middle" className="lf-text lf-small lf-muted">a.equals(b): true (når overstyrt)</text>
      </Svg>
    </div>
  );
}
