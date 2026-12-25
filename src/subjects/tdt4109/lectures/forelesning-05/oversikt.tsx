import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F5 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";
import { LECTURE_F5 } from "./index";

const BASE = `${FL_BASE}/f5`;
const mal = LAERINGSMAL_F5;

export function OversiktF5() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>I forelesning 2 lærte du å lage en funksjon. Nå lærer du <b>hvordan funksjoner virker sammen med resten av programmet</b>: hvilke variabler som finnes hvor, hvordan flere verdier kommer ut, og hvordan du deler et problem i mindre deler.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Samme navn, to ulike variabler. Den ene finnes bare mens funksjonen kjører.">
        <div><Sporing kode={PROGRAM.sammeNavn} /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F5.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Lokale og globale variabler, flere returverdier, standardverdier, <code>return</code> på riktig sted og å bruke én funksjon i en annen.</p>
          <p><KunnskapsTag type="slaa" /> Hvilke parametre de ferdige funksjonene har, for eksempel <code>reverse</code> i <code>sorted</code>.</p>
          <p><KunnskapsTag type="grunn" /> Hva en debugger gjør. Den er pensum som arbeidsverktøy, men spørres ikke om på eksamen.</p>
          <p>Å sende en funksjon inn som argument, og funksjoner som kaller seg selv, kommer i forelesning 11. Hva som skjer når argumentet er en liste, kommer i forelesning 6.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Omtrent en tredel av poengene kommer fra kode du skriver selv, og den skal nesten alltid være en funksjon. I de automatisk rettede oppgavene må du kunne følge kall mellom funksjoner og skille lokale variabler fra globale. Tema 5.9 har oppgaver av begge typer.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som F-10 og H-4 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
