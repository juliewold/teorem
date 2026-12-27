import { Box, Svg } from "../../../../components/lesson/figureKit";

// Figurene i forelesning 11. De er laget for en bredde på 400, så teksten er lesbar på telefon.

/** En UML-klasse har tre rom: navn, felt og metoder. Synlighet er et tegn foran navnet. */
export function FigurKlasseboks() {
  return (
    <div className="tdt4100-figur">
      <Svg label="UML-klasse Konto med rommene navn, felt og metoder. Feltet saldo er privat, og metoden getSaldo er offentlig" width={400} height={150}>
        <rect x={100} y={10} width={200} height={130} rx="6" className="lf-box" />
        <line x1={100} y1={40} x2={300} y2={40} className="lf-line" />
        <line x1={100} y1={90} x2={300} y2={90} className="lf-line" />
        <text x={200} y={31} textAnchor="middle" className="lf-text lf-strong">Konto</text>
        <text x={112} y={62} className="lf-text lf-small">- saldo: double</text>
        <text x={112} y={112} className="lf-text lf-small">+ getSaldo(): double</text>
        <text x={112} y={132} className="lf-text lf-small">+ trekk(beløp: double)</text>
      </Svg>
    </div>
  );
}

/** Klassediagram: Kontor bruker en Skriver. Linjen har et tall i enden som viser antall. */
export function FigurKlassediagram() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Kontor har en Skriver. Hver Kontor har nøyaktig én Skriver, og en Skriver kan være brukt av mange kontorer" width={400} height={110}>
        <Box x={10} y={25} w={130} h={55} title="Kontor" sub="skrivUt()" accent />
        <line x1={140} y1={52} x2={260} y2={52} className="lf-line" />
        <text x={200} y={44} textAnchor="middle" className="lf-text lf-small lf-muted">har en</text>
        <text x={146} y={70} className="lf-text lf-small lf-muted">1</text>
        <text x={226} y={70} className="lf-text lf-small lf-muted">0..*</text>
        <Box x={260} y={25} w={130} h={55} title="Skriver" sub="skriv(tekst)" />
      </Svg>
    </div>
  );
}

/** Objektdiagram og sekvensdiagram: tre objekter med livslinjer, og meldinger fra topp til bunn. */
export function FigurSekvens() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Sekvensdiagram: main kaller skrivUt på Kontor, som kaller skriv på Skriver. Meldingene går ned i rekkefølge" width={400} height={190}>
        <Box x={10} y={5} w={100} h={40} title="main" />
        <Box x={150} y={5} w={100} h={40} title="Kontor" accent />
        <Box x={290} y={5} w={100} h={40} title="Skriver" />
        <line x1={60} y1={45} x2={60} y2={185} className="lf-line lf-dashed" />
        <line x1={200} y1={45} x2={200} y2={185} className="lf-line lf-dashed" />
        <line x1={340} y1={45} x2={340} y2={185} className="lf-line lf-dashed" />
        <line x1={60} y1={70} x2={198} y2={70} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={130} y={64} textAnchor="middle" className="lf-text lf-small">skrivUt(tekst)</text>
        <line x1={200} y1={112} x2={338} y2={112} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={270} y={106} textAnchor="middle" className="lf-text lf-small">skriv(tekst)</text>
        <line x1={338} y1={150} x2={202} y2={150} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
        <text x={270} y={144} textAnchor="middle" className="lf-text lf-small lf-muted">ferdig</text>
      </Svg>
    </div>
  );
}

/** Delegering: Kontor tar imot kallet, og sender arbeidet videre til Skriver, som gjør det. */
export function FigurDelegering() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Kontor tar imot skrivUt og delegerer utskriften til sin Skriver, som utfører skriv" width={400} height={110}>
        <Box x={10} y={25} w={150} h={60} title="Kontor" sub="teller og delegerer" accent />
        <line x1={160} y1={55} x2={240} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={200} y={47} textAnchor="middle" className="lf-text lf-small lf-muted">skriv(tekst)</text>
        <Box x={240} y={25} w={150} h={60} title="Skriver" sub="gjør jobben" />
      </Svg>
    </div>
  );
}

/** Objektdiagram: objektene som finnes etter to kall, med verdien i feltene og referansene mellom dem. */
export function FigurObjektdiagram() {
  return (
    <div className="tdt4100-figur">
      <Svg label="Objektdiagram etter to kall: kontor har antallDokumenter lik 2 og en referanse til skriver" width={400} height={120}>
        <Box x={10} y={25} w={170} h={60} title="kontor: Kontor" sub="antallDokumenter = 2" accent />
        <line x1={180} y1={55} x2={228} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
        <text x={204} y={47} textAnchor="middle" className="lf-text lf-small lf-muted">skriver</text>
        <Box x={230} y={25} w={160} h={60} title="skriver: Skriver" sub="ingen felt" />
      </Svg>
    </div>
  );
}
