import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F7 } from "./index";
import { LAERINGSMAL_F7 } from "./laeringsmal";

const BASE = `${FL_BASE}/f7`;
const mal = LAERINGSMAL_F7;

export function OversiktF7() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Tekst er en rekke tegn, som lister, men den kan ikke endres. Her lærer du å hente ut tegn og utdrag, bruke metodene som gir en ny tekst, og bygge tekst tegn for tegn med en løkke.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F7.topics.find(t => t.id === id)?.title ?? "" })),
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
