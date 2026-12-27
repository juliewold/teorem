import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 10. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** En test kjører metoden med kjente inndata, og sammenligner faktisk resultat med forventet resultat. */
export function FigurTest() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Testen gir inndata til metoden. Faktisk resultat sammenlignes med forventet resultat, og gir OK eller FEIL" width={400} height={165}>
        <Box x={5} y={15} w={100} h={55} title="Inndata" sub="kjente verdier" />
        <line x1={107} y1={42} x2={127} y2={42} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={130} y={15} w={100} h={55} title="Metoden" sub="under test" accent />
        <line x1={232} y1={42} x2={252} y2={42} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={255} y={15} w={140} h={55} title="Faktisk" sub="resultatet" />
        <Box x={255} y={95} w={140} h={55} title="Forventet" sub="skrevet i testen" />
        <line x1={300} y1={72} x2={180} y2={95} className="lf-line" markerEnd="url(#lf-arrow)" />
        <line x1={255} y1={122} x2={230} y2={122} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={60} y={95} w={170} h={55} title="Sammenlign" sub="OK eller FEIL" />
      </Svg>
    </div>
  );
}
