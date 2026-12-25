import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F6 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag } from "../shared/innhold";
import { Navnefigur } from "../shared/samlinger";
import { PROGRAM } from "./eksempler";
import { LECTURE_F6 } from "./index";

const BASE = `${FL_BASE}/f6`;
const mal = LAERINGSMAL_F6;

export function OversiktF6() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>En liste samler mange verdier under ett navn. Etter denne forelesningen kan du <b>lage, lese og endre lister</b>, hente utdrag av dem, og forklare hva som skjer når flere navn viser til samme liste.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="b = a gir et nytt navn, ikke en ny liste. Derfor merkes endringen gjennom begge navnene.">
        <div><Navnefigur kode={PROGRAM.delt} linjer={[2, 3]} /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F6.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Å lage, lese og endre lister, slicing, hvilke metoder som gir <code>None</code>, to navn på samme liste, lister som argumenter, tupler, lister i lister og å trekke tilfeldig etter bestemte krav.</p>
          <p><KunnskapsTag type="slaa" /> Navnene på metodene, <code>enumerate</code>, list comprehension og funksjonene i <code>random</code>.</p>
          <p><KunnskapsTag type="utenfor" /> Minneadresser, minnebruk og hvor raske de ulike operasjonene er.</p>
          <p>Kolonner og regning med hele tabeller kommer i forelesning 8.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Lister går igjen i mange av oppgavene. Høsten 2025 var slicing (4 %), listemetoder, listeoperasjoner og en liste med tupler (6,4 %) egne oppgaver, og de fleste funksjonene du skal skrive selv, får inn en liste. Tema 6.12 har åtte oppgaver av samme type.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som H-3 og D-3 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
