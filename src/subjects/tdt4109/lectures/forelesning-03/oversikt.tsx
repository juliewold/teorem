import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Utregning } from "../shared/utregning";
import { LECTURE_F3 } from "./index";
import { LAERINGSMAL_F3 } from "./laeringsmal";

const BASE = `${FL_BASE}/f3`;
const mal = LAERINGSMAL_F3;

export function OversiktF3() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Et boolsk uttrykk gir <code>True</code> eller <code>False</code>. Det er grunnlaget for alle valg og løkker. Her lærer du å lese dem riktig, også når de er skrevet kort og rart.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Hele uttrykket blir én sannhetsverdi. Python regner ut det ene leddet om gangen, og stopper når svaret er klart.">
        <Utregning uttrykk="18 >= 18 and 18 < 20" />
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F3.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Oppgavene er laget for Teorem i eksamensformat.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
