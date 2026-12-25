import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F11 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Rekursjon } from "../shared/kall";
import { PROGRAM } from "./eksempler";
import { LECTURE_F11 } from "./index";

const BASE = `${FL_BASE}/f11`;
const mal = LAERINGSMAL_F11;

export function OversiktF11() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Du kan nå alle byggeklossene i Python. Etter denne forelesningen kan du <b>sette dem sammen til fremgangsmåter som søker og sorterer, skrive funksjoner som kaller seg selv, og sende én funksjon inn i en annen</b>.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="4 · 3 · 2 · 1 regnet ut med rekursjon. Kallene leses nedover, og svarene kommer oppover.">
        <div><Rekursjon kode={PROGRAM.fak} /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F11.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Lese og skrive enkle rekursive funksjoner, finne feil i dem, sende en funksjon som argument, og skrive algoritmer med løkker og bytter.</p>
          <p><KunnskapsTag type="grunn" /> Hvorfor binærsøk er raskt, og hvordan flettesortering deler problemet.</p>
          <p><KunnskapsTag type="slaa" /> <code>lambda</code>, og <code>key</code> i <code>sorted</code>, <code>min</code> og <code>max</code>.</p>
          <p><KunnskapsTag type="utenfor" /> Å regne ut kjøretid, og å gjøre kode raskere.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Rekursjon har vært med på flere av eksamenene siden 2023, oftest som kode du skal lese eller fullføre, og i august 2025 som en funksjon du måtte skrive. Funksjon som parameter var med høsten 2025 og august 2026. Tema 11.14 har åtte oppgaver av begge typer.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som B-4 og B-6 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
