import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 4. De tegnes i SVG og følger temaet, slik figurene i Algdat gjør.

/** Kall utenfra går gjennom en metode, som sjekker verdien før feltet endres. Direkte tilgang til feltet er blokkert. */
export function FigurInnkapsling() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Kall utenfra går via deposit, som sjekker beløpet før saldo endres. Direkte tilgang til saldo er blokkert" width={560} height={150}>
        <Box x={10} y={65} w={150} h={60} title="main" sub="utenfor klassen" />
        <line x1={160} y1={95} x2={206} y2={95} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={210} y={65} w={160} h={60} title="deposit" sub="sjekker beløpet" accent />
        <line x1={370} y1={95} x2={416} y2={95} className="lf-line" markerEnd="url(#lf-arrow)" />
        <Box x={420} y={65} w={130} h={60} title="saldo" sub="private" />
        <path d="M 85 60 Q 300 10 486 60" className="lf-line lf-dashed lf-stroke-warn" markerEnd="url(#lf-arrow)" />
        <text x={285} y={24} textAnchor="middle" className="lf-text lf-small lf-muted">k.saldo = -1000 blokkeres</text>
      </Svg>
    </div>
  );
}
