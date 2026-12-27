import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 7. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** Grensesnittet Betalbar beskriver en kontrakt. Klassene Bok og Kaffe lover å oppfylle den. */
export function FigurGrensesnitt() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Grensesnittet Betalbar har metoden pris. Bok og Kaffe implementerer det" width={560} height={170}>
        <Box x={180} y={10} w={200} h={55} title="Betalbar" sub="grensesnitt: pris()" accent />
        <line x1={150} y1={108} x2={225} y2={68} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <line x1={410} y1={108} x2={335} y2={68} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <Box x={60} y={110} w={150} h={50} title="Bok" sub="implements Betalbar" />
        <Box x={350} y={110} w={150} h={50} title="Kaffe" sub="implements Betalbar" />
      </Svg>
    </div>
  );
}

/** En handlekurv med grensesnitt-typen som elementtype. Hvert element svarer på pris() etter sin egen klasse. */
export function FigurHandlekurv() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Handlekurven er en liste av Betalbar. Hvert element har sin egen pris()" width={560} height={110}>
        <Box x={10} y={25} w={170} h={60} title="Bok" sub="pris() = 299.0" />
        <Box x={195} y={25} w={170} h={60} title="Kaffe" sub="pris() = 35.5" />
        <text x={450} y={60} className="lf-text lf-small lf-muted">sum = 334.5</text>
      </Svg>
    </div>
  );
}

/** Comparable gir én rekkefølge, inne i klassen. Comparator gir en rekkefølge utenfra. */
export function FigurSortering() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Comparable er en rekkefølge inne i klassen. Comparator er en rekkefølge som sendes inn utenfra" width={560} height={120}>
        <Box x={10} y={30} w={250} h={60} title="Comparable" sub="compareTo i Student" accent />
        <Box x={300} y={30} w={250} h={60} title="Comparator" sub="sendes til Collections.sort" />
      </Svg>
    </div>
  );
}

/** En for-each-løkke kaller iterator() én gang, og deretter hasNext() og next() til hasNext() blir falsk. */
export function FigurIterator() {
  return (
    <div className="tdt4100-figur">
      <Svg label="for-each kaller iterator(), deretter hasNext() og next() om og om igjen til hasNext() er false" width={560} height={110}>
        <Box x={10} y={25} w={150} h={60} title="iterator()" sub="lager en Iterator" />
        <line x1={160} y1={55} x2={195} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={200} y={25} w={150} h={60} title="hasNext()" sub="true: fortsett" accent />
        <line x1={350} y1={55} x2={385} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={390} y={25} w={150} h={60} title="next()" sub="gir neste verdi" />
        <path d="M 465 85 L 465 100 L 275 100 L 275 85" className="lf-line" fill="none" markerEnd="url(#lf-arrow)" />
        <text x={370} y={114} textAnchor="middle" className="lf-text lf-small lf-muted">gjenta til hasNext() er false</text>
      </Svg>
    </div>
  );
}
