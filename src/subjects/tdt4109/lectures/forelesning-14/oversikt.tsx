import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F14 } from "./index";
import { LAERINGSMAL_F14 } from "./laeringsmal";

const BASE = `${FL_BASE}/f14`;
const mal = LAERINGSMAL_F14;

export function OversiktF14() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Et program er ikke ferdig før du har testet det. Her lærer du å teste en funksjon med gode testverdier, å finne grensetilfellene, å kontrollere en løsning uten å kjøre den, og å bruke Git og KI på en fornuftig måte.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F14.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
