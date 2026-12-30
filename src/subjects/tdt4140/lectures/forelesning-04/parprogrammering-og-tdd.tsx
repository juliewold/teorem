import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.2: praksiser som gir kvalitet i teamet. Lenkene på Canvas om parprogrammering og testdrevet utvikling er
// digitalt materiale. Dette temaet forklarer parprogrammering og testdrevet utvikling, og ikke software teaming.
export function TemaParprogrammeringOgTdd() {
  return (
    <>
      <p>Kvalitet bygges i hverdagen, ikke bare i testfasen. To praksiser som gjør det synlig, er parprogrammering og testdrevet utvikling.</p>

      <div className="tdt4140-figur">
        <Svg label="Testdrevet utvikling i tre steg: skriv en test som feiler, skriv minimal kode som får testen til å passere, og rydd opp uten å endre oppførselen. Så starter syklusen på nytt." width={400} height={170}>
          <Box x={10} y={30} w={110} h={60} title="Test som feiler" sub="skriv først" />
          <line x1={125} y1={60} x2={145} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={150} y={30} w={110} h={60} title="Minimal kode" sub="grønn test" accent />
          <line x1={265} y1={60} x2={285} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={290} y={30} w={100} h={60} title="Rydd opp" sub="uten endring" />
          <path d="M 340 90 L 340 130 L 65 130 L 65 92" fill="none" className="lf-line" markerEnd="url(#lf-arrow)" />
        </Svg>
      </div>

      <LessonTable
        label="To praksiser som gir kvalitet"
        rowNames
        columns={["Praksis", "Hva den gjør", "Effekt på teamet"]}
        rows={[
          ["Parprogrammering", "To personer skriver kode sammen, én skriver og én ser på", "Kunnskap sprer seg, og feil oppdages mens koden skrives"],
          ["Testdrevet utvikling", "Testen skrives før koden", "Kravet blir konkret før bygging, og koden holdes til det"],
        ]}
      />

      <CommonMistake>
        <p>At parprogrammering betyr dobbelt arbeid. Riktig: arbeidet deles mellom to, og kunnskapen spres i teamet.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Hvorfor skriver man testen før koden i testdrevet utvikling, og hva gjør det med kravet?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Testen gjør kravet konkret før koden finnes. Kravet blir kontrollerbart, slik vi så i forelesning 2, og koden holdes til det som er avtalt.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Kniberg, <i>Scrum and XP from the Trenches</i>, part thirteen (Scrum kombinert med XP) og part fourteen (testing). Digital undervisning: lenkene om parprogrammering og testdrevet utvikling på Canvas.</p>
    </>
  );
}
