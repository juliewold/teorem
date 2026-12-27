import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F7 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { Splitt } from "../shared/arrays";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F7 } from "./index";

const BASE = `${FL_BASE}/f7`;
const mal = LAERINGSMAL_F7;

export function OversiktF7() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Navn, datoer, priser og datafiler kommer til programmet som tekst. Etter denne forelesningen kan du <b>klippe, lete, rense og dele tekst</b>, og gjøre innholdet om til tall du kan regne med.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="split deler teksten på skilletegnet og gir en liste med tekster. Mange oppgaver starter slik.">
        <div><Splitt uttrykk="'Ada;21;Oslo'" skille=";" /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F7.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Plasser og slicing, at tekst ikke kan endres, <code>upper</code>, <code>lower</code>, <code>strip</code>, <code>replace</code>, <code>in</code>, <code>find</code>, <code>index</code>, <code>count</code>, <code>split</code> og <code>join</code>, metodene som starter på <code>is</code>, og løkker som går gjennom eller bygger tekst.</p>
          <p><KunnskapsTag type="slaa" /> Navnene på de andre metodene, <code>ord</code> og <code>chr</code>. Mange av dem kan du slå opp, men du må vite hva de gjør.</p>
          <p><KunnskapsTag type="utenfor" /> Regulære uttrykk og hvordan tegnene er lagret i filer.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Oppgavene i tema 7.11 øver på indeksering, slicing, tall fra en del av en tekst, split, join og løkker som bygger tekst. I de lange oppgavene er <code>split</code> ofte det første steget.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som D-4 og G-2 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
