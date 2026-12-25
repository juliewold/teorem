import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F10 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Foresporsel } from "../shared/nett";
import { TJENER } from "./eksempler";
import { LECTURE_F10 } from "./index";

const BASE = `${FL_BASE}/f10`;
const mal = LAERINGSMAL_F10;
const ADRESSE = "https://hytter.example/api/hytter/2";

export function OversiktF10() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Til nå har dataene stått i koden eller kommet fra tastaturet. Etter denne forelesningen kan du <b>hente data fra filer og fra nettet, lagre dem, og skrive programmer som tåler at noe går galt</b>.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Programmet spør, og tjeneren svarer. Svaret kan være noe annet enn du ventet, og da trenger du unntak og sjekker.">
        <div><Foresporsel adresse={ADRESSE} svar={TJENER[ADRESSE]} /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F10.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Lese og skrive tekstfiler, gjøre linjer om til data, <code>try</code> og <code>except</code>, <code>raise</code>, og hva <code>requests.get</code>, <code>status_code</code>, <code>text</code> og <code>json()</code> gir.</p>
          <p><KunnskapsTag type="slaa" /> Navnene på unntakene i <code>requests</code>, <code>timeout</code>, <code>params</code> og <code>encoding</code>.</p>
          <p><KunnskapsTag type="utenfor" /> Å skrive programmer mot et ukjent API, å sende data til en tjener, og innlogging mot et API.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Lesing av filer og bruk av <code>try</code> er sentralt i tema 10.1 til 10.9. <code>raise</code> brukes i tema 10.8. <code>requests</code> og JSON er nytt i pensum i 2026. Tema 10.10 til 10.12 forklarer nøyaktig hva hvert steg gir.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem. Hytte-API-et er oppdiktet.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som D-6 og D-7 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
