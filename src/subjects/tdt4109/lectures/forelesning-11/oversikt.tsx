import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F11 } from "./index";
import { LAERINGSMAL_F11 } from "./laeringsmal";

const BASE = `${FL_BASE}/f11`;
const mal = LAERINGSMAL_F11;

export function OversiktF11() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Programmer leser og skriver filer, og må tåle at noe går galt. Her lærer du å lese og skrive filer linje for linje, å fange feil med try og except, å lagre og lese data som JSON, og å hente data fra nettet.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F11.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
