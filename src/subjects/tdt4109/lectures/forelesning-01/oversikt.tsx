import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F1 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Utregning } from "../shared/utregning";
import { LECTURE_F1 } from "./index";

const BASE = `${FL_BASE}/f1`;
const mal = LAERINGSMAL_F1;

export function OversiktF1() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Du trenger ikke å ha programmert før. Etter denne forelesningen kan du lese korte Python-programmer, og finne svaret <b>uten å kjøre dem</b>. Det er grunnlaget for resten av kurset.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Python regner ut én del om gangen. Du lærer å gjøre det samme på papir.">
        <Utregning uttrykk="2 + 3 * 4" />
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F1.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Stoffet testes direkte på eksamen, og du må kunne bruke det uten hjelp.</p>
          <p>Typer, operatorer og konvertering kommer i forelesning 2. Sammenligning og <code>if</code> kommer etter det.</p>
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
