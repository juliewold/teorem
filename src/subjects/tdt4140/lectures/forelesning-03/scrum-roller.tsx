import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 3.1: roller i Scrum og produktkøen. I emnet er veilederen også produkteier, så eksemplet kobles til prosjektet.
export function TemaScrumRoller() {
  return (
    <>
      <p>Scrum organiserer arbeidet i korte sykluser, kalt sprinter. Produkteieren prioriterer produktkøen, og teamet bestemmer hvordan de bygger det som står øverst.</p>

      <div className="tdt4140-figur">
        <Svg label="Produkteieren prioriterer produktkøen. Teamet tar de øverste elementene inn i en sprint, og viser resultatet frem på slutten." width={400} height={130}>
          <Box x={10} y={30} w={110} h={60} title="Produktkø" sub="prioritert" />
          <line x1={125} y1={60} x2={145} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={150} y={30} w={110} h={60} title="Sprint" sub="teamet velger" accent />
          <line x1={265} y1={60} x2={285} y2={60} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={290} y={30} w={100} h={60} title="Demo" sub="produkteier" />
          <text x={200} y={118} textAnchor="middle" className="lf-text lf-small lf-muted">Tilbakemeldingen går inn igjen i produktkøen.</text>
        </Svg>
      </div>

      <LessonTable
        label="Roller i Scrum og i prosjektet"
        rowNames
        columns={["Rolle", "Ansvar", "I prosjektet"]}
        rows={[
          ["Produkteier", "Prioriterer produktkøen og avgjør hva som bygges først", "Veilederen, som gir tilbakemelding på ønsket funksjonalitet"],
          ["Scrum-master", "Sørger for at arbeidsmåten blir brukt, og fjerner hindringer", "Kan være én person i teamet"],
          ["Team", "Velger hvordan arbeidet utføres, og leverer en del av produktet", "Studentene i gruppen"],
        ]}
      />

      <Reminder>Produktkøen er ikke en huskeliste. De nederste elementene blir kanskje aldri bygget.</Reminder>

      <CommonMistake>
        <p>At scrum-masteren bestemmer hva teamet skal bygge. Riktig: produkteieren bestemmer hva som prioriteres, og teamet bestemmer hvordan det bygges.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Produkteieren vil at «Eksport til PDF» skal komme først i neste sprint. Teamet mener at søket er viktigere. Hvem bestemmer?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Produkteieren. Teamet kan si fra om kostnad og foreslå en annen rekkefølge, men produkteieren avgjør hva som har størst verdi for brukeren.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Kniberg, <i>Scrum and XP from the Trenches</i>, part one til four (produktkø og sprintplanlegging). Digital undervisning: «Smidig prosjektledelse og Scrum» (lenke på Canvas).</p>
    </>
  );
}
