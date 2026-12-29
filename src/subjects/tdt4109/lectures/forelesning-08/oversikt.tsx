import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F8 } from "./index";
import { LAERINGSMAL_F8 } from "./laeringsmal";

const BASE = `${FL_BASE}/f8`;
const mal = LAERINGSMAL_F8;

export function OversiktF8() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>En liste er en ordnet samling verdier som du kan endre, legge til i og gå gjennom. Her lærer du plasser og utdrag, metodene som endrer listen, og når to navn peker på samme liste.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F8.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Oppgavene er laget for Teorem i eksamensformat.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
