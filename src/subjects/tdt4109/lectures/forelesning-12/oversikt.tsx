import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F12 } from "./index";
import { LAERINGSMAL_F12 } from "./laeringsmal";

const BASE = `${FL_BASE}/f12`;
const mal = LAERINGSMAL_F12;

export function OversiktF12() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>En algoritme er en fast oppskrift for å løse et problem. Her lærer du to viktige algoritmer for søk og sortering, og rekursjon: en funksjon som kaller seg selv. Målet er å kunne skrive og forklare dem, ikke å huske dem utenat.</p>
      </LectureOverviewIntro>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F12.topics.find(t => t.id === id)?.title ?? "" })),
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
