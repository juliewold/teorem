import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 5.1: arkitektur er hvordan delene av et system er delt opp og snakker sammen. Eksemplet er bytteappen.
export function TemaArkitektur() {
  return (
    <>
      <p>Arkitektur handler om hvordan et system er delt i deler, og hvem som snakker med hvem. En god arkitektur gjør at en endring i én del ikke krever endringer i alle de andre.</p>

      <div className="tdt4140-figur">
        <Svg label="Bytteappen delt i tre lag: brukergrensesnittet over logikken, og logikken over data. Hvert lag snakker bare med laget under." width={400} height={210}>
          <Box x={80} y={20} w={240} h={50} title="Brukergrensesnitt" sub="sider og knapper" />
          <line x1={200} y1={70} x2={200} y2={88} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={80} y={90} w={240} h={50} title="Logikk" sub="søk, pris og regler for salg" accent />
          <line x1={200} y1={140} x2={200} y2={158} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={80} y={160} w={240} h={40} title="Data" />
        </Svg>
      </div>

      <p>Hvis sorteringen på pris endres, må det helst bare gjøres i logikk-laget. Hvis brukergrensesnittet endres, trenger ikke databasen å endres. Den som tegner arkitekturen, bestemmer hvor en endring havner.</p>

      <CommonMistake>
        <p>At arkitektur er noe man lager ferdig før koden skrives. Riktig: arkitekturen endres sammen med produktet, og den skal være enkel nok til å endres.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Hvorfor er det dyrt å endre databasen sent i prosjektet?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Mange deler er avhengige av hvordan data er organisert. Når datastrukturen endres, må alle lagene som leser og skriver data, endres også, og det tar tid å teste.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Artikkel 8, <i>Agility, Risk, and Uncertainty, Part 1: Designing an Agile Architecture</i>, og artikkel 9, <i>Architecture Haiku: A Case Study in Lean Documentation</i> (forarbeid til mandag 25. januar).</p>
    </>
  );
}
