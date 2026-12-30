import { Box, Svg } from "../../../../components/lesson/figureKit";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 5.2: en teknologistakk er valgene for hvert lag, og hvert valg påvirker hva produktet kan gjøre.
// Eksemplene er fiktive og hentet fra bytteappen.
export function TemaTeknologistakk() {
  return (
    <>
      <p>En teknologistakk er summen av valgene for hvert lag: hva brukeren bruker, hva som kjører i bakgrunnen, og hvor dataene ligger. Valgene henger sammen, og de bestemmer hva produktet kan gjøre.</p>

      <div className="tdt4140-figur">
        <Svg label="Teknologistakken i tre lag: nettleser eller mobil, server med logikk, og database. Hvert valg påvirker hva produktet kan gjøre." width={400} height={170}>
          <Box x={10} y={30} w={110} h={60} title="Nettleser" sub="eller mobil" />
          <line x1={125} y1={60} x2={145} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={150} y={30} w={110} h={60} title="Server" sub="logikk og API" accent />
          <line x1={265} y1={60} x2={285} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={290} y={30} w={100} h={60} title="Database" sub="bøker, brukere" />
          <text x={200} y={130} textAnchor="middle" className="lf-text lf-small lf-muted">Valgene påvirker søk, samtidige brukere og datakvalitet.</text>
        </Svg>
      </div>

      <LessonTable
        label="Teknologivalg og produktegenskaper"
        rowNames
        columns={["Valg", "Hva det påvirker", "Eksempel fra bytteappen"]}
        rows={[
          ["Database", "Søk, samtidige brukere og datakonsistens", "En bok skal ikke kunne selges to ganger samtidig"],
          ["Språk og rammeverk", "Hvor raskt teamet kan bygge og endre funksjoner", "Et språk teamet kjenner, gjør endringer raskere"],
          ["Hosting", "Tilgjengelighet og kostnad", "Appen må være tilgjengelig når studentene skal handle"],
        ]}
      />

      <h3>Prøv selv</h3>
      <p>Bytteappen skal vise tilgjengelige bøker i sanntid. Hvilket valg må teamet tenke mest på?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Databasen. Det må være klart hvordan data oppdateres, og hvordan databasen tåler mange samtidige forespørsler uten at samme bok blir solgt to ganger.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Forelesningsreferanse, ikke bekreftet obligatorisk pensum: Sommerville, <i>Software Engineering</i>, kap. 6.1 og 6.2 (forelesningsplanen, torsdag 28. januar).</p>
    </>
  );
}
