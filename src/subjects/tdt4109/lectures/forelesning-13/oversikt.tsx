import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F13 } from "./index";
import { LAERINGSMAL_F13 } from "./laeringsmal";

const BASE = `${FL_BASE}/f13`;
const mal = LAERINGSMAL_F13;

export function OversiktF13() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>NumPy gir arrays som regner på mange tall samtidig, uten løkke. Her lærer du å lage arrays, regne på dem, endre formen, lese tall fra en fil, og tegne grafer og diagrammer med Matplotlib.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F13.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
