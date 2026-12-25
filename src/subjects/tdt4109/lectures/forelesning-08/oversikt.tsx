import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F8 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { Rutenett } from "../shared/arrays";
import { KunnskapsTag } from "../shared/innhold";
import { LECTURE_F8 } from "./index";

const BASE = `${FL_BASE}/f8`;
const mal = LAERINGSMAL_F8;

export function OversiktF8() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Målinger, priser og bilder er mange tall på en gang. Etter denne forelesningen kan du <b>regne på hele rekker av tall, arbeide med rader og kolonner og tegne grafer</b>.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Raden står før kommaet, og kolonnen etter. Et kolon alene betyr «alle».">
        <div><Rutenett navn="m" uttrykk="np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])" valg={["m[1, 2]", "m[1]", "m[:, 2]"]} utenSvar /></div>
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F8.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Forskjellen på liste og array, regning på arrays, indeksering og slicing i to dimensjoner, doble løkker, <code>reshape</code>, <code>resize</code> og <code>tolist</code>, tall fra fil og enkle grafer.</p>
          <p><KunnskapsTag type="slaa" /> Navnene på de mindre brukte funksjonene, fargekoder i grafer og <code>autopct</code>.</p>
          <p><KunnskapsTag type="utenfor" /> Mer enn to dimensjoner, hvordan arrays ligger i minnet, og hvor raske de er.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Eksamen">
          <p>Høsten 2025 var liste mot array (4,8 %), <code>reshape</code> og <code>resize</code> (2,4 %), data fra <code>loadtxt</code> (4,8 %) og søk i to dimensjoner (4 %) egne oppgaver. De samme typene kom igjen i august 2026. Tema 8.14 har sju oppgaver av samme type.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Kilder">
          <p>Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Forklaringer, figurer, kode og oppgaver er laget for Teorem.</p>
          <ul>
            {mal.map((m, i) => <li key={i}>{m.kode} {m.tekst} <span className="itgk-merk">{m.kilder.join(", ")}</span></li>)}
          </ul>
          <p className="lec-ov-small">Koder som H-8 og F-7 er pensumnotatbøkene. ØF er øvingsforelesning.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
