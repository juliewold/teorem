import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F10 } from "./index";
import { LAERINGSMAL_F10 } from "./laeringsmal";

const BASE = `${FL_BASE}/f10`;
const mal = LAERINGSMAL_F10;

export function OversiktF10() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>En ordbok knytter en nøkkel til en verdi, og en mengde er en samling uten dubletter og uten orden. Her lærer du å slå opp, endre og gå gjennom ordbøker, og å velge riktig samling til en oppgave.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F10.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
