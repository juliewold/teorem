import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F9 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Ordbokfigur } from "../shared/ordboker";
import { LECTURE_F9 } from "./index";

const BASE = `${FL_BASE}/f9`;
const mal = LAERINGSMAL_F9;

export function OversiktF9() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Et telefonnummer hører til et navn, og en pris hører til en vare. Etter denne forelesningen kan du <b>knytte verdier til nøkler, finne frem i nøstede data og lagre dem som JSON</b>.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Hvert par klammer går ett nivå inn. vaer[&quot;Bodø&quot;][&quot;vind&quot;] følger den markerte veien.">
        <div><Ordbokfigur uttrykk="{'Oslo': {'temp': 4, 'vind': 2}, 'Bodø': {'temp': -1, 'vind': 9}}" sti={["'Bodø'", "'vind'"]} nokler="By" verdier="Målinger" /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F9.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Oppslag, innsetting og fjerning, <code>get</code>, telling og gruppering, nøstede data, mengdeoperasjoner, og JSON som tekst og i filer.</p>
          <p><KunnskapsTag type="slaa" /> Navnene på metodene som svarer til mengdetegnene, og innstillingene <code>indent</code> og <code>ensure_ascii</code>.</p>
          <p><KunnskapsTag type="utenfor" /> Hvordan ordbøker er lagret i minnet, og måling av hvor raske de er.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Ordbøker og mengder har vært med hver høst siden 2023, og en nøstet ordbok var datastrukturen i den lange delen høsten 2025. JSON er nytt i pensum i 2026 og har vært gitt lite før. Derfor bygger tema 9.9 og 9.10 på emnematerialet fra 2026. Tema 9.12 har åtte oppgaver, og tre av dem handler om JSON.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som C-1 og C-4 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
