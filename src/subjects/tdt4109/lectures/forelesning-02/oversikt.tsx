import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F2 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Utregning } from "../shared/utregning";
import { LECTURE_F2 } from "./index";

const BASE = `${FL_BASE}/f2`;
const mal = LAERINGSMAL_F2;

export function OversiktF2() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Samme tegn kan gjøre helt ulike ting, avhengig av hva slags verdi det er. Her lærer du å se typen før du regner, og å gjøre om mellom typene når det trengs.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Tegnet er det samme, men typene er ulike. Det første gir tall, det andre gir tekst.">
        <Utregning uttrykk="7 * 3" />
        <Utregning uttrykk={'"7" * 3'} />
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F2.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Stoffet testes direkte på eksamen, og du må kunne bruke det uten hjelp.</p>
          <p><KunnskapsTag type="slaa" /> Du må vite at det finnes. Detaljene står i funksjonsarket eller Python-dokumentasjonen.</p>
          <p><KunnskapsTag type="grunn" /> Avrundingsfeil, overflyt og underflyt er pensum, men ikke eksamen. Forklaringen står nederst i tema 2.5.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
