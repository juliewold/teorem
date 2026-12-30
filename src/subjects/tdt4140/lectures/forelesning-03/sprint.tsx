import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 3.2: sprinten og hendelsene i den. Figuren viser rekkefølgen. Estimering handler om relativ størrelse, ikke timer.
export function TemaSprint() {
  return (
    <>
      <p>En sprint er en fast tidsboks der teamet leverer en del av produktet. Rundt sprinten er det noen faste hendelser, og de har hver sin jobb.</p>

      <div className="tdt4140-figur">
        <Svg label="Sprintplanlegging, sprint med daglige møter, sprintdemo og retrospektiv, i rekkefølge." width={400} height={130}>
          <Box x={10} y={30} w={80} h={60} title="Plan" />
          <line x1={90} y1={60} x2={110} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={110} y={30} w={80} h={60} title="Sprint" sub="møter" accent />
          <line x1={190} y1={60} x2={210} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={210} y={30} w={80} h={60} title="Demo" />
          <line x1={290} y1={60} x2={310} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={310} y={30} w={80} h={60} title="Retro" />
          <text x={200} y={118} textAnchor="middle" className="lf-text lf-small lf-muted">Retrospektivet endrer arbeidsmåten i neste sprint.</text>
        </Svg>
      </div>

      <LessonTable
        label="Hendelsene i en sprint"
        rowNames
        columns={["Hendelse", "Hva skjer", "Hvorfor"]}
        rows={[
          ["Sprintplanlegging", "Teamet velger elementer fra køen og estimerer dem", "Planen blir realistisk for sprinten"],
          ["Daglig møte", "Kort gjennomgang av fremdrift og hindringer", "Problemer oppdages i løpet av dager, ikke uker"],
          ["Sprintdemo", "Teamet viser det som er ferdig til produkteieren", "Tilbakemeldingen kommer mens det er tid til å endre"],
          ["Retrospektiv", "Teamet ser på egen arbeidsmåte og endrer én ting", "Prosessen forbedres sprint for sprint"],
        ]}
      />

      <p>Sprintbacklogen er lista over elementene teamet har valgt for sprinten. Den gjør arbeidet synlig for hele teamet, gjerne på en tavle i teamrommet. Utover den enkelte sprinten planlegges leveransene over flere sprinter, i en release-plan.</p>

      <p>Estimering handler om relativ størrelse: teamet sammenligner elementene med hverandre, i stedet for å gi dem en tid i timer. Over flere sprinter lærer teamet hvor mye de får gjort.</p>

      <CommonMistake>
        <p>At retrospektivet handler om å finne en skyldig. Riktig: det handler om hva prosessen gjør, og hva teamet endrer neste gang.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Hvorfor er retrospektivet en del av sprinten, og ikke bare et møte på slutten av prosjektet?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Tilbakemeldingen fra retrospektivet brukes i neste sprint. På slutten av prosjektet er det for sent å endre noe.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Kniberg, <i>Scrum and XP from the Trenches</i>, part five til seven (kommunikasjon, sprintbacklog og teamrommet), part eight (daglige møter), part nine (sprintdemo), part ten (retrospektiver) og part twelve (release planning). Artikkel 5 eller artikkel 6, <i>Daily Stand-Up Meetings</i> (forarbeid til torsdag 21. januar).</p>
    </>
  );
}
