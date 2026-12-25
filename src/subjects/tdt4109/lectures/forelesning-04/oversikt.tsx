import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F4 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { LECTURE_F4 } from "./index";

const BASE = `${FL_BASE}/f4`;
const mal = LAERINGSMAL_F4;

export function OversiktF4() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Etter denne forelesningen kan du få et program til å <b>gjenta noe</b>, enten et bestemt antall ganger eller til noe skjer. Du lærer også å følge en løkke for hånd, runde for runde.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="En løkke som legger sammen tre tall, med én rad per runde.">
        <div><Runder kode={PROGRAM.summer} linje={3} variabler={["t", "total"]} /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F4.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> <code>while</code>, <code>for</code>, <code>range</code>, å samle opp et svar, <code>break</code> og nøstede løkker. Du må også kunne følge en løkke for hånd.</p>
          <p><KunnskapsTag type="slaa" /> Kortformene <code>**=</code> og <code>%=</code>, og <code>continue</code>.</p>
          <p><KunnskapsTag type="grunn" /> Avrundingsfeil i desimaltall kommer ikke på eksamen. Du trenger bare å vite at <code>!=</code> er et dårlig valg når tallet har desimaler.</p>
          <p>Å endre selve listen mens du går gjennom den, kommer i forelesning 6.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Løkker er med i de fleste oppgavene, både der du skal følge ferdig kode og der du skal skrive egne funksjoner. Vanlige feller er grensen i <code>range</code>, <code>return</code> på feil innrykk og løkker som aldri stopper. Tema 4.10 har oppgaver av samme type som på eksamen.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som F-1 og H-8 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
