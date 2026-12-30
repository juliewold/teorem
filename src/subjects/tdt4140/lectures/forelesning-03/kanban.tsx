import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 3.3: Kanban og forskjellen til Scrum. Figuren viser grensen for arbeid i gang, som er kjernen i Kanban.
// Tabellen og teksten dekker kapitlene i Kanban and Scrum. Kapitteltitlene i pensumlisten er grunnlaget.
export function TemaKanban() {
  return (
    <>
      <p>Kanban bruker en tavle med kolonner, der hvert kort er ett arbeidselement. Kjernen er grensen for arbeid i gang: en kolonne kan bare ha så mange kort som grensen tillater.</p>

      <div className="tdt4140-figur">
        <Svg label="Kanban-tavle med tre kolonner. Kolonnen Pågår har grensen to, slik at nytt arbeid ikke tas inn før noe er ferdig." width={400} height={150}>
          <Box x={10} y={20} w={110} h={110} title="Å gjøre" sub="fire kort" />
          <line x1={125} y1={75} x2={145} y2={75} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={150} y={20} w={110} h={110} title="Pågår" sub="grense: to" accent />
          <line x1={265} y1={75} x2={285} y2={75} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={290} y={20} w={100} h={110} title="Ferdig" sub="levert" />
        </Svg>
      </div>

      <LessonTable
        label="Scrum og Kanban"
        rowNames
        columns={["Forhold", "Scrum", "Kanban"]}
        rows={[
          ["Roller", "Foreskriver roller: produkteier, scrum-master og team", "Foreskriver ingen bestemte roller"],
          ["Iterasjoner", "Faste tidsbokser, kalt sprinter", "Ingen faste iterasjoner"],
          ["Endring", "Endres ikke inni sprinten", "Kan endres når som helst, så lenge grensen holder"],
          ["Tavlen", "Nullstilles mellom hver sprint", "Endres kontinuerlig"],
          ["Team", "Foreskriver tverrfaglige team", "Krever ikke et bestemt teamoppsett"],
          ["Størrelse på arbeid", "Elementene må passe inn i én sprint", "Elementene kan ha ulik størrelse"],
          ["Estimering", "Foreskriver estimering og fart over sprinter", "Bruker ikke fart som fast mål"],
        ]}
      />

      <p>Begge metodene er lean og agile, og de er empiriske: teamet justerer arbeidsmåten ut fra erfaring. De kan brukes samtidig på flere produkter. Forskjellen er hvor grensen settes: i tid, per sprint, eller i arbeid, per kolonne.</p>

      <p>Forskjellene er ofte mindre enn de ser ut til. Scrum-tavlen nullstilles mellom sprintene, mens Kanban-tavlen beholder arbeidet fra dag til dag. Boka sammenligner de to tavlene i et eksempel, og oppsummerer forskjellene til slutt. Tabellen over kan brukes som sjekkliste.</p>

      <CommonMistake>
        <p>At Kanban betyr at det ikke finnes planlegging. Riktig: planleggingen skjer hele tiden, og grensen styrer hvor mye som er i gang.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Tavlen har fem kort i kolonnen Pågår, og grensen er to. Hva skal teamet gjøre?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Ingen nye elementer tas inn før noe flyttes til Ferdig. Teamet hjelper hverandre med det som er i gang først, slik at arbeidet blir ferdig og ikke hoper seg opp.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Kniberg og Skarin, <i>Kanban and Scrum</i>, kap. 1–16. Tabellen dekker kapitlene 3, 4 og 7–13. Teksten dekker kapitlene 1, 2, 5, 6 og 14–16. Teorem forklarer hovedpoengene. Detaljene står i boka.</p>
    </>
  );
}
