import { Box, Cells, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 5. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** En Bil har en Motor. Feltet motor peker til et eget objekt. */
export function FigurHarEn() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Bil-objektet har et felt motor som peker til et Motor-objekt" width={560} height={110}>
        <Box x={10} y={25} w={190} h={60} title="Bil" sub="modell = Golf" />
        <line x1={200} y1={55} x2={266} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={233} y={47} textAnchor="middle" className="lf-text lf-small lf-muted">motor</text>
        <Box x={270} y={25} w={190} h={60} title="Motor" sub="hk = 150" accent />
      </Svg>
    </div>
  );
}

/** Ett objekt med tre referanser: to lister og en variabel. Endringer i objektet synes i alle tre. */
export function FigurDeltObjekt() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Variabelen ola og listene kurs og gruppe peker til samme Student-objekt" width={560} height={150}>
        <Box x={10} y={15} w={110} h={40} title="ola" />
        <Box x={10} y={70} w={110} h={40} title="kurs" sub="liste" />
        <Box x={10} y={125} w={110} h={40} title="gruppe" sub="liste" />
        <line x1={120} y1={35} x2={266} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={120} y1={90} x2={266} y2={70} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={120} y1={145} x2={266} y2={85} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={270} y={40} w={200} h={60} title="Student" sub="navn = Ola Nordmann" accent />
      </Svg>
    </div>
  );
}

/** En ArrayList har plasser med indeks. get(i) henter det som står i plassen med indeks i. */
export function FigurListe() {
  return (
    <div className="tdt4100-figur">
      <Svg label="En ArrayList med to plasser: indeks 0 har Ola og indeks 1 har Kari" width={560} height={110}>
        <Cells values={["Ola", "Kari"]} x={20} y={10} highlight={index => (index === 0 ? "lf-box-accent" : "lf-box")} label={index => `indeks ${index}`} />
        <text x={330} y={50} className="lf-text lf-small lf-muted">size() er 2</text>
      </Svg>
    </div>
  );
}

/** To objekter som er like i innhold, men ikke samme objekt. == sier nei, og equals sier ja. */
export function FigurLikhet() {
  return (
    <div className="tdt4100-figur">
      <Svg label="To Student-objekter med samme navn. == er usann fordi de er to objekter. equals er sann fordi innholdet er likt" width={560} height={120}>
        <Box x={10} y={30} w={190} h={60} title="a" sub="navn = Kari" />
        <Box x={260} y={30} w={190} h={60} title="b" sub="navn = Kari" accent />
        <text x={230} y={66} textAnchor="middle" className="lf-text lf-small lf-muted">a == b: false</text>
        <text x={355} y={110} textAnchor="middle" className="lf-text lf-small lf-muted">a.equals(b): true, når equals er overstyrt</text>
      </Svg>
    </div>
  );
}
