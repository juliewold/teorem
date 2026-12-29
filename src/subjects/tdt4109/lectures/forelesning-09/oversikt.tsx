import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F9 } from "./index";
import { LAERINGSMAL_F9 } from "./laeringsmal";

const BASE = `${FL_BASE}/f9`;
const mal = LAERINGSMAL_F9;

export function OversiktF9() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Mange data har to dimensjoner: rader og kolonner, slik som et regneark eller et sjakkbrett. Her lærer du å bygge et rutenett som en liste med lister, å hente ut rader og kolonner, og å gå gjennom alle verdiene med to løkker.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F9.topics.find(t => t.id === id)?.title ?? "" })),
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
