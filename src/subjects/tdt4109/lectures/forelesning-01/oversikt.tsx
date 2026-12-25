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
        <p>Du trenger ikke å ha programmert før. Etter denne forelesningen kan du lese korte Python-programmer og finne svaret <b>uten å kjøre dem</b>. Det får du bruk for på eksamen.</p>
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
          <p><KunnskapsTag type="slaa" /> Du må vite at det finnes. Detaljene står i funksjonsarket eller Python-dokumentasjonen.</p>
          <p><KunnskapsTag type="grunn" /> Avrundingsfeil, overflyt og underflyt er pensum, men faglærer har sagt at det ikke kommer på eksamen. En kort forklaring står nederst i tema 1.7.</p>
          <p><KunnskapsTag type="utenfor" /> Faglærer har tatt ut minneadresser, og <code>//</code> og <code>%</code> med negative tall.</p>
          <p>Å hente ut enkelttegn fra tekst kommer i forelesning 7. <code>input()</code> og f-strenger kommer i forelesning 2, og alle sammenligningsoperatorene i forelesning 3.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Typekonvertering var en egen oppgave både høsten 2025 og i august 2026, og ga 4 % begge ganger. Operatorer og typer var egne oppgaver i 2023 og 2024. I mange av de andre oppgavene må du følge kode for hånd, slik du øver på i tema 1.8.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Kodene som H-1 og I-4 er pensumnotatbøkene for uke 35. ØF1 er øvingsforelesning 1.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
