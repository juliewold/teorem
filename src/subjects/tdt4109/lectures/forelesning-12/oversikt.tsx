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
          <p><KunnskapsTag type="grunn" /> Git, objekter og klasser, og fornuftig bruk av KI (tema 12.15 til 12.17). Alle tre står i emneplanen. Git hadde egne flervalgsspørsmål på eksamen i 2023 og i august 2024, men ikke på de fire siste eksamenene. De to andre har ikke vært med.</p>
          <p><KunnskapsTag type="slaa" /> Navn på metoder og funksjoner. Du har dokumentasjonen til Python på eksamen.</p>
          <p><KunnskapsTag type="utenfor" /> Å skrive egne klasser og automatiske tester. Korte kommentarer er velkomne i svarene, men gir ikke egne poeng.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Den siste delen av eksamen har de siste årene hatt åtte eller ni funksjoner om et felles datasett, og har talt omtrent en tredel. Senere funksjoner bygger på de tidligere, og du kan bruke dem selv om du ikke har løst dem.</p>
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
