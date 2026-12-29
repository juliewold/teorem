import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F6 } from "./index";
import { LAERINGSMAL_F6 } from "./laeringsmal";

const BASE = `${FL_BASE}/f6`;
const mal = LAERINGSMAL_F6;

export function OversiktF6() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>En funksjon gir et navn til en del av programmet, som du kan kalle så mange ganger du vil. Her lærer du å skrive funksjoner med parametre og <code>return</code>, og å følge hva som skjer når de kaller hverandre.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F6.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
