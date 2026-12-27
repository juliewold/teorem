import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 1. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** Fra kildekode til kjøring: javac lager bytekode, og JVM kjører den. */
export function FigurKompilering() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Hello.java blir til Hello.class, som JVM kjører" width={560} height={110}>
        <Box x={10} y={25} w={120} h={60} title="Hello.java" sub="kildekode" />
        <text x={140} y={58} className="lf-text lf-muted lf-strong">→</text>
        <Box x={160} y={25} w={120} h={60} title="javac" sub="kompilerer" accent />
        <text x={290} y={58} className="lf-text lf-muted lf-strong">→</text>
        <Box x={310} y={25} w={120} h={60} title="Hello.class" sub="bytekode" />
        <text x={440} y={58} className="lf-text lf-muted lf-strong">→</text>
        <Box x={460} y={25} w={90} h={60} title="java" sub="kjører" accent />
      </Svg>
    </div>
  );
}

/** En variabel har én verdi om gangen. En ny tilordning erstatter den gamle verdien. */
export function FigurTilordning() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Variabelen x får verdien 7 etter at den har hatt verdien 5" width={520} height={110}>
        <Box x={20} y={25} w={150} h={60} title="int x" sub="5" />
        <text x={200} y={58} className="lf-text lf-small lf-muted">x = 7;</text>
        <Box x={260} y={25} w={150} h={60} title="int x" sub="7" accent />
      </Svg>
    </div>
  );
}
