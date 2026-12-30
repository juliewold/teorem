import { LectureGoalList, LectureOverviewFigure, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";
import { LAERINGSMAL_F1 } from "./laeringsmal";
import { FL_BASE } from "../routes";
import { KunnskapsTag, PyDok } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";
import { Utregning } from "../shared/utregning";
import { LECTURE_F1 } from "./index";

const BASE = `${FL_BASE}/f1`;
const mal = LAERINGSMAL_F1;

export function OversiktF1() {
  return (
    <div className="itgk-tema">
      <LectureOverviewIntro>
        <p>Du trenger ikke å ha programmert før. Etter denne forelesningen kan du lese korte Python-programmer, og finne svaret <b>uten å kjøre dem</b>. Det er grunnlaget for resten av kurset.</p>
      </LectureOverviewIntro>
      <LectureOverviewFigure caption="Python regner ut én del om gangen. Du lærer å gjøre det samme på papir.">
        <Utregning uttrykk="2 + 3 * 4" />
      </LectureOverviewFigure>
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${mal.length} mål`}>
          <LectureGoalList goals={mal.map(m => ({
            code: m.kode,
            text: m.tekst,
            note: <><KunnskapsTag type={m.kunnskap} /> {m.merknad}</>,
            links: m.temaer.map(id => ({ href: `${BASE}/${id}`, label: LECTURE_F1.topics.find(t => t.id === id)?.title ?? "" })),
          }))} />
        </LectureOverviewSection>
        <LectureOverviewSection title="Hva er pensum, og hva er ikke?">
          <p><KunnskapsTag type="maa" /> Stoffet testes direkte på eksamen, og du må kunne bruke det uten hjelp.</p>
          <p>Typer, operatorer og konvertering kommer i forelesning 2. Sammenligning og <code>if</code> kommer etter det.</p>
        </LectureOverviewSection>
        <LectureOverviewSection title="Slik finner du i Python-dokumentasjonen">
          <p>Dokumentasjonen for Python 3.10.7 er lang, og du må ikke lese den. Du må vite hvilken del du trenger, og hvordan du leser siden når du er der.</p>
          <ol>
            <li><b>Kjenner du navnet?</b> Bruk <PyDok sti="genindex.html">General Index</PyDok>. Der står alle navnene i alfabetisk rekkefølge. Samme navn kan stå flere steder: <code>split</code> finnes både for tekst og for mønstre, så velg den som passer til typen du har.</li>
            <li><b>Kjenner du ikke navnet?</b> Bruk <PyDok sti="search.html">Search</PyDok>. Skriv ett navn, for eksempel <code>join</code>. En hel setning gir mange treff som ikke handler om det du leter etter.</li>
            <li><b>Når du er på siden:</b> overskriften gir navnet og typen. Kallet, for eksempel <code>str.split(sep=None, maxsplit=-1)</code>, viser argumentene. <code>[ ]</code> betyr at noe er valgfritt, og <code>=</code> gir standardverdien. Teksten under sier hva kallet gir tilbake, og om det endrer objektet.</li>
            <li><b>Vil du forstå ideen?</b> Bruk <PyDok sti="tutorial/index.html">Tutorial</PyDok>. Den forklarer med korte eksempler, og er det beste stedet å starte hvis du er ny. Når du vet hva du leter etter, er <PyDok sti="library/index.html">Library Reference</PyDok> raskere.</li>
          </ol>
          <p><b>Finn en metode.</b> Du vil fjerne mellomrom i starten og slutten av en tekst. Skriv <code>strip</code> i General Index, og du finner <code>str.strip</code>. Der står det at metoden fjerner mellomrom og linjeskift i endene, og at den gir en ny tekst. Kjør den:</p>
          <KodeMedUtskrift kode={PROGRAM.finnMetode} />
          <p><b>Tolk signaturen.</b> <code>str.split(sep=None, maxsplit=-1)</code> sier at <code>sep</code> er valgfri, og at <code>maxsplit</code> er standardverdien <code>-1</code>, som betyr ingen grense. Med <code>maxsplit=1</code> deles teksten bare én gang. Se forskjellen:</p>
          <KodeMedUtskrift kode={PROGRAM.tolkSignatur} />
          <p><b>Bruk den i en oppgave.</b> Linjene har formen navn;etternavn;by. Skriv funksjonen <code>by(linje)</code>, som gir byen. Slå opp <code>split</code>, og bruk en indeks til å velge riktig del:</p>
          <KodeMedUtskrift kode={PROGRAM.anvendMetode} />
          <p>Eksemplene i dokumentasjonen starter med <code>&gt;&gt;&gt;</code>. Det er ledeteksten til tolken, og du skriver den ikke selv. Skriv bare det som står etter.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
