import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F12 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Kalltre } from "../shared/kall";
import { PROGRAM } from "./eksempler";
import { LECTURE_F12 } from "./index";

const BASE = `${FL_BASE}/f12`;
const mal = LAERINGSMAL_F12;

export function OversiktF12() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>I den siste forelesningen setter du sammen alt fra kurset. Etterpå kan du <b>gå fra en oppgavetekst til en ferdig funksjon, dele opp større problemer, og kontrollere løsningen uten å kjøre den</b>.</p>
        <p>De tre første temaene følger én oppgave hele veien. Fra tema 12.8 løser vi et helt oppgavesett sammen, og i 12.14 løser du et selv.</p>
        <p>De tre siste temaene hører til emnet, men ikke til oppgavesettet. Tema 12.15 om Git kan du lese allerede når du kommer til øving 4, for der trenger du det.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Et større problem er flere små funksjoner. Strekene går fra en funksjon til dem den kaller.">
        <div><Kalltre kode={PROGRAM.rapport} bareNavn tittel="Turrapporten fra tema 12.5." /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F12.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Skrive funksjoner ut fra en tekst, bruke funksjoner fra tidligere oppgaver, håndtere grensetilfeller, og finne feil ved å lese.</p>
          <p><KunnskapsTag type="grunn" /> Git, objekter og fornuftig bruk av KI (tema 12.15 til 12.17). Emneplanen nevner git, objektorientert programmering og KI.</p>
          <p><KunnskapsTag type="slaa" /> Navn på metoder og funksjoner. Du har dokumentasjonen til Python og funksjonsarket til rådighet.</p>
          <p><KunnskapsTag type="utenfor" /> Å implementere egne klasser. Emneplanen nevner kjennskap til objektorientert programmering og bruk av objektorienterte biblioteker, ikke å skrive egne klasser. Korte kommentarer kan hjelpe den som retter, men lange forklaringer tar tid.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Den siste delen av eksamen består av flere funksjoner om et felles datasett, og teller omtrent en tredel. Senere funksjoner bygger på de tidligere, og du kan bruke dem selv om du ikke har løst dem.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som D-1 og B-7 er pensumnotatbøkene.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
