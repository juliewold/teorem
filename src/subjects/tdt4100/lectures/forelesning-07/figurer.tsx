import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 7. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** Grensesnittet Betalbar beskriver en kontrakt. Klassene Bok og Kaffe lover å oppfylle den. */
export function FigurGrensesnitt() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Grensesnittet Betalbar har metoden pris. Bok og Kaffe implementerer det" width={400} height={170}>
        <Box x={125} y={10} w={150} h={55} title="Betalbar" sub="grensesnitt: pris()" accent />
        <line x1={95} y1={108} x2={170} y2={68} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <line x1={305} y1={108} x2={230} y2={68} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <Box x={20} y={110} w={150} h={50} title="Bok" sub="implements Betalbar" />
        <Box x={230} y={110} w={150} h={50} title="Kaffe" sub="implements Betalbar" />
      </Svg>
    </div>
  );
}

/** En handlekurv med grensesnitt-typen som elementtype. Hvert element svarer på pris() etter sin egen klasse. */
export function FigurHandlekurv() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Handlekurven er en liste av Betalbar. Hvert element har sin egen pris()" width={400} height={115}>
        <Box x={10} y={15} w={180} h={60} title="Bok" sub="pris() = 299.0" />
        <Box x={210} y={15} w={180} h={60} title="Kaffe" sub="pris() = 35.5" />
        <text x={200} y={106} textAnchor="middle" className="lf-text lf-small lf-muted">sum = 334.5</text>
      </Svg>
    </div>
  );
}

/** Comparable gir én rekkefølge, inne i klassen. Comparator gir en rekkefølge utenfra. */
export function FigurSortering() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Comparable er en rekkefølge inne i klassen. Comparator er en rekkefølge som sendes inn utenfra" width={400} height={100}>
        <Box x={10} y={15} w={180} h={65} title="Comparable" sub="compareTo i klassen" accent />
        <Box x={210} y={15} w={180} h={65} title="Comparator" sub="sendes til sort" />
      </Svg>
    </div>
  );
}

/** For-each kaller iterator(), og deretter hasNext() og next() til hasNext() er false. */
export function FigurIterator() {
  return (
    <div className="tdt4100-figur">
      <Svg label="for-each kaller iterator(), deretter hasNext() og next() om og om igjen til hasNext() er false" width={400} height={150}>
        <Box x={10} y={15} w={110} h={55} title="iterator()" sub="ny Iterator" />
        <line x1={120} y1={42} x2={143} y2={42} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={145} y={15} w={110} h={55} title="hasNext()" sub="true: fortsett" accent />
        <line x1={255} y1={42} x2={278} y2={42} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={280} y={15} w={110} h={55} title="next()" sub="gir neste verdi" />
        <path d="M 335 70 L 335 92 L 200 92 L 200 72" className="lf-line" fill="none" markerEnd="url(#lf-arrow)" />
        <text x={268} y={122} textAnchor="middle" className="lf-text lf-small lf-muted">gjenta til hasNext() er false</text>
      </Svg>
    </div>
  );
}
