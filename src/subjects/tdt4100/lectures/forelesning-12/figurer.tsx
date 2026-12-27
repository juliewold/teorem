import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 12. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** Den observerte klassen kjenner bare til et grensesnitt. Observatørene registrerer seg selv. */
export function FigurObservert() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Aksje holder en liste av Lytter-objekter. Skjerm og Teller implementerer Lytter" width={400} height={160}>
        <Box x={135} y={10} w={130} h={55} title="Aksje" sub="settPris(...)" accent />
        <line x1={160} y1={65} x2={70} y2={105} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={200} y1={65} x2={200} y2={105} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={240} y1={65} x2={330} y2={105} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={10} y={110} w={120} h={42} title="Skjerm" sub="implements Lytter" />
        <Box x={140} y={110} w={120} h={42} title="Teller" sub="implements Lytter" />
        <Box x={270} y={110} w={120} h={42} title="Logger" sub="implements Lytter" />
      </Svg>
    </div>
  );
}

/** Varsling: settPris kaller prisEndret på hver lytter i listen, en etter en, i den rekkefølgen de ble lagt til. */
export function FigurVarsling() {
  return (
    <div className="tdt4100-figur">
      <Svg label="settPris kaller prisEndret først på Skjerm og deretter på Teller, i den rekkefølgen de ble lagt til" width={400} height={150}>
        <Box x={10} y={5} w={90} h={36} title="Aksje" accent />
        <Box x={150} y={5} w={100} h={36} title="Skjerm" />
        <Box x={290} y={5} w={100} h={36} title="Teller" />
        <line x1={55} y1={41} x2={55} y2={140} className="lf-line lf-dashed" />
        <line x1={200} y1={41} x2={200} y2={140} className="lf-line lf-dashed" />
        <line x1={340} y1={41} x2={340} y2={140} className="lf-line lf-dashed" />
        <line x1={55} y1={70} x2={198} y2={70} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={127} y={64} textAnchor="middle" className="lf-text lf-small">1. prisEndret</text>
        <line x1={55} y1={110} x2={338} y2={110} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={197} y={104} textAnchor="middle" className="lf-text lf-small">2. prisEndret</text>
      </Svg>
    </div>
  );
}
