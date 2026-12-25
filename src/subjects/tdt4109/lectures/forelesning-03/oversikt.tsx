import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F3 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Veier } from "../shared/valg";
import { VEIER } from "./eksempler";
import { LECTURE_F3 } from "./index";

const BASE = `${FL_BASE}/f3`;
const mal = LAERINGSMAL_F3;

export function OversiktF3() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Etter denne forelesningen kan du lage programmer som <b>velger hva de skal gjøre</b>. Du lærer å skrive betingelser, og å finne ut om en ferdig betingelse er riktig.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Samme program med to ulike verdier. Python hopper over de svake linjene.">
        <Veier {...VEIER.frostElse} />
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F3.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Sammenligninger, <code>if</code>, <code>elif</code> og <code>else</code>, <code>and</code>, <code>or</code> og <code>not</code>, og å hente ett tegn fra en tekst.</p>
          <p><KunnskapsTag type="slaa" /> Hvilke metoder en tekst har, numrene til tegnene, <code>random</code> og kortformen <code>a if b else c</code>.</p>
          <p><KunnskapsTag type="utenfor" /> Faglærer har tatt ut minneadresser. Derfor er <code>is</code> ikke med her.</p>
          <p>Å gjenta kode kommer i forelesning 4, og mer om tekst i forelesning 7.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Tre av oppgavene høsten 2025 og i august 2026 kom rett fra dette stoffet: sammenligninger (4,8 %), indeksering av tekst (4 %) og vurdering av ferdige <code>if</code>-kjeder (4,8 %). Du øver på alle tre i tema 3.9. I tillegg er betingelser med i nesten alle funksjoner du skal skrive selv.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Kodene som G-1 og C-8 er pensumnotatbøkene for uke 36. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
