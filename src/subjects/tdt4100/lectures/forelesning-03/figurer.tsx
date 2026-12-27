import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 3. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** En variabel av klassetype peker til objektet. Objektet har sine egne felt. */
export function FigurObjekt() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Variabelen a peker til et objekt av klassen Konto, med feltet saldo lik 100.0" width={560} height={110}>
        <Box x={10} y={25} w={120} h={60} title="a" sub="Konto-referanse" />
        <line x1={130} y1={55} x2={256} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={260} y={25} w={200} h={60} title="Konto-objekt" sub="saldo = 100.0" accent />
      </Svg>
    </div>
  );
}

/** To variabler som peker til samme objekt, og en tredje som peker til et annet objekt. */
export function FigurReferanse() {
  return (
    <div className="tdt4100-figur">
      <Svg label="a og b peker til samme objekt. c peker til et annet objekt" width={560} height={180}>
        <Box x={10} y={20} w={90} h={40} title="a" />
        <Box x={10} y={75} w={90} h={40} title="b" />
        <Box x={10} y={130} w={90} h={40} title="c" />
        <line x1={100} y1={40} x2={256} y2={48} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={100} y1={95} x2={256} y2={62} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={100} y1={150} x2={256} y2={140} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={260} y={25} w={200} h={50} title="obj 1" sub="saldo 50.0" accent />
        <Box x={260} y={120} w={200} h={50} title="obj 2" sub="saldo 50.0" />
      </Svg>
    </div>
  );
}

/** Tilstandsdiagram: objektet har en tilstand om gangen, og hvert kall flytter det til en ny tilstand. */
export function FigurTilstand() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Tilstandsdiagram: saldo 0.0 går til saldo 100.0 ved deposit(100). withdraw(150) gir false og endrer ikke saldo" width={560} height={120}>
        <Box x={10} y={30} w={170} h={60} title="ny Konto" sub="saldo 0.0" />
        <line x1={180} y1={60} x2={246} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={213} y={50} textAnchor="middle" className="lf-text lf-small lf-muted">deposit(100)</text>
        <Box x={250} y={30} w={170} h={60} title="Konto" sub="saldo 100.0" accent />
        <text x={335} y={108} textAnchor="middle" className="lf-text lf-small lf-muted">withdraw(150) gir false og endrer ingenting</text>
      </Svg>
    </div>
  );
}
