import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.2: praksiser som gir kvalitet i teamet, og software teaming. Lenkene på Canvas om parprogrammering,
// testdrevet utvikling og software teaming er digitalt materiale. Teksten forklarer dem. Modellen om software teaming er
// en støttekilde (Dingsøyr, Strode og Lindsjørn, 2022), ikke bekreftet pensum.
export function TemaParprogrammeringOgTdd() {
  return (
    <>
      <p>Kvalitet bygges i hverdagen, ikke bare i testfasen. To praksiser gjør det synlig: parprogrammering og testdrevet utvikling. Begge bygger på at teamet arbeider sammen, ikke hver for seg.</p>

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

      <h3>Software teaming</h3>
      <p>Et team er mer enn en gruppe personer som jobber på samme prosjekt. Forskning på agile team peker på fem kjennetegn ved effektivt teamarbeid, og på at teamet trenger felles mekanismer for å koordinere seg.</p>

      <LessonTable
        label="Kjennetegn ved effektivt agilt teamarbeid"
        rowNames
        columns={["Kjennetegn", "Hva det betyr", "Eksempel i bytteappen"]}
        rows={[
          ["Delt ledelse", "Ansvaret for å lede arbeidet ligger ikke hos én person", "Flere i teamet kan foreslå neste steg i planen"],
          ["Teamorientering", "Medlemmene prioriterer teamets mål foran egne", "Den som er ferdig, hjelper med det som står igjen"],
          ["Redundans", "Flere kan gjøre samme oppgave, så arbeidet ikke stopper når én er borte", "To i teamet kan gjøre en testkjøring"],
          ["Tilpasningsevne", "Teamet endrer plan når situasjonen endrer seg", "Planen endres når en del er forsinket"],
          ["Gjensidig tilbakemelding", "Teamet gir hverandre tilbakemelding på arbeidet", "Kodegjennomgang mellom to i teamet"],
        ]}
      />

      <p>Koordineringsmekanismer, som daglige møter og en felles tavle, gjør at kjennetegnene virker i praksis. Uten dem blir teamet en samling enkeltpersoner.</p>

      <h3>Prøv selv</h3>
      <p>To i teamet er borte i en uke. Hvilke av kjennetegnene gjør at arbeidet fortsetter?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Redundans, fordi andre kan ta over oppgavene, og koordinering, fordi planen og tavlen viser hva som står igjen. Delt ledelse og gjensidig tilbakemelding gjør det lettere å fordele arbeidet på nytt.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Kniberg, <i>Scrum and XP from the Trenches</i>, part thirteen (Scrum kombinert med XP) og part fourteen (testing). Digital undervisning: lenkene om parprogrammering og testdrevet utvikling på Canvas. Støttekilde, ikke bekreftet pensum: Dingsøyr, Strode og Lindsjørn, <i>Agile Teamwork Effectiveness Model</i> (Empirical Software Engineering, 2022).</p>
    </>
  );
}
