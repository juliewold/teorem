import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F2 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { PROGRAM, SVAR } from "./eksempler";
import { LECTURE_F2 } from "./index";

const BASE = `${FL_BASE}/f2`;
const mal = LAERINGSMAL_F2;

export function OversiktF2() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Etter denne forelesningen kan du lage programmer som <b>spør brukeren, regner og svarer</b>. Du lærer også å skrive dine egne funksjoner. De er med i mange av eksamensoppgavene.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Et program som spør, regner og svarer. Det brukeren skriver, er blått.">
        <div><KodeMedUtskrift kode={PROGRAM.innRegnUt} svar={SVAR.innRegnUt} /></div>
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
          <p><KunnskapsTag type="maa" /> Innlesing med riktig type, f-strenger med desimaler, egne funksjoner, og forskjellen på <code>return</code> og <code>print</code>.</p>
          <p><KunnskapsTag type="slaa" /> Formatkoder for bredde og justering, og hvilke funksjoner som finnes i en modul. Høyre- og venstrejustering er ikke et tyngdepunkt på eksamen.</p>
          <p>Standardverdier, globale variabler og flere måter å sende argumenter på kommer i forelesning 5.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Høsten 2025 og august 2026 hadde begge en oppgave om å velge riktig funksjonskall (4 %) og en om rekkefølgen når funksjoner kaller hverandre (2,4 %). I del 2 skriver du egne funksjoner, og da må du vite når de skal returnere. Du øver på alt dette i tema 2.9.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Kodene som H-4 og I-9 er pensumnotatbøkene for uke 35. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
