import { Box, Svg } from "../../../../components/lesson/figureKit";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 1.3: prosessen må passe teamet. Figuren viser rekkefølgen, for veiledningen påvirker planen bare hvis den kommer
// før teamet låser planen for neste uke. Tallene og eksemplene er illustrasjoner.
export function TemaTeamarbeid() {
  return (
    <>
      <p>Teamet har veiledning én gang i uken. Veilederen er også produkteier for gruppen, så tilbakemeldingen handler om hva appen skal gjøre. Om tilbakemeldingen kan brukes, avgjøres av rekkefølgen.</p>

      <div className="tdt4140-figur">
        <Svg label="Veiledning før planen låses: tilbakemeldingen endrer planen for neste uke. Veiledning etter at planen er låst: tilbakemeldingen må vente til uken etter." width={400} height={230}>
          <text x={20} y={20} className="lf-text lf-small lf-muted">Veiledning før planen låses</text>
          <Box x={20} y={30} w={110} h={50} title="Arbeid" />
          <Box x={145} y={30} w={110} h={50} title="Veiledning" accent />
          <Box x={270} y={30} w={110} h={50} title="Ny plan" />
          <line x1={130} y1={55} x2={145} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
          <line x1={255} y1={55} x2={270} y2={55} className="lf-line" markerEnd="url(#lf-arrow)" />
          <text x={20} y={102} className="lf-text lf-small">Tilbakemeldingen endrer planen for neste uke.</text>

          <text x={20} y={135} className="lf-text lf-small lf-muted">Veiledning etter at planen er låst</text>
          <Box x={20} y={145} w={110} h={50} title="Plan" />
          <Box x={145} y={145} w={110} h={50} title="Arbeid" />
          <Box x={270} y={145} w={110} h={50} title="Veiledning" accent />
          <line x1={130} y1={170} x2={145} y2={170} className="lf-line" markerEnd="url(#lf-arrow)" />
          <line x1={255} y1={170} x2={270} y2={170} className="lf-line" markerEnd="url(#lf-arrow)" />
          <text x={20} y={217} className="lf-text lf-small">Tilbakemeldingen må vente til uken etter.</text>
        </Svg>
      </div>

      <p>Veiledningen skal komme før teamet låser planen for neste uke. Da kan teamet vise det de har gjort, og bruke svaret i planen. Størrelse, tid og veiledning avgjør hvor tungt prosessen kan være.</p>

      <LessonTable
        label="Hva teamets forhold betyr for prosessen"
        rowNames
        columns={["Forhold", "Konsekvens for prosessen", "Eksempel"]}
        rows={[
          ["Størrelse", "Færre roller og færre møter som må holdes", "Med fire personer kan én ta både test og dokumentasjon"],
          ["Tid", "Korte deler gir tilbakemelding oftere", "En gjennomgang annenhver uke, i stedet for én mot slutten"],
          ["Veiledning", "Møtene planlegges i forkant, så de brukes godt", "En liste over spørsmål sendes før veiledningen"],
        ]}
      />

      <p>Prosessen skal ikke være den samme for alle team. Den skal være den enkleste som gjør jobben, og den skal endres når teamet ser at den ikke passer.</p>

      <h3>Prøv selv</h3>
      <p>Et team har to uker igjen før første gjennomgang. To av personene er borte i en uke. Hva bør prosessen justere?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Teamet reduserer omfanget i den neste delen, og prioriterer produktkøen sammen med produkteieren. De lager en enkel plan for hvem som tar hva i uken. Prosessen endres ikke fordi noen er borte; den tilpasses situasjonen.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Artikkel 3, <i>Right Thoughts &amp; Right Action: How to Make Agile Teamwork Effective</i>.</p>
    </>
  );
}
