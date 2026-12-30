import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 2.1: et krav beskriver hva som må være sant for brukeren, ikke hvordan det løses. Eksempelet er bytteappen.
export function TemaKravOgBehov() {
  return (
    <>
      <p>En student kjøper en bok til TDT4100 og vil spare penger. Behovet er enkelt å si. Kravet er strengere, og løsningen er en tredje ting.</p>

      <div className="tdt4140-figur">
        <Svg label="Behovet er det brukeren vil oppnå. Kravet beskriver hva som må være sant. Løsningen er hvordan teamet bygger det." width={400} height={150}>
          <Box x={10} y={30} w={110} h={80} title="Behov" sub="Spare penger" />
          <line x1={125} y1={70} x2={145} y2={70} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={150} y={30} w={110} h={80} title="Krav" sub="Pris først" accent />
          <line x1={265} y1={70} x2={285} y2={70} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={290} y={30} w={100} h={80} title="Løsning" sub="Sortering" />
        </Svg>
      </div>

      <LessonTable
        label="Behov, krav og løsning for bytteappen"
        rowNames
        columns={["Nivå", "Hva det sier", "Eksempel"]}
        rows={[
          ["Behov", "Hva brukeren vil oppnå", "Finne billige bøker til et kurs"],
          ["Krav", "Hva som må være sant, og hvordan vi vet det", "Søk på emnekode gir liste sortert på pris, lavest først"],
          ["Løsning", "Hvordan teamet bygger det", "En sorteringsknapp i øverste høyre hjørne"],
        ]}
      />

      <p>Et godt krav kan kontrolleres. Du kan skrive en test som sjekker om det er oppfylt. «Søket skal være enkelt» kan ikke kontrolleres. «Søk på emnekode viser resultatene sortert på pris, lavest først» kan det.</p>

      <CommonMistake>
        <p>At et krav er en liste over funksjoner. Riktig: et krav beskriver behovet, og hvordan vi vet at det er oppfylt. Funksjonene kommer senere, i løsningen.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Er setningen «Appen skal ha en knapp for søk» et krav, eller en løsning? Hvordan kan du gjøre den kontrollerbar?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det er en løsning. Kravet kan være «En student finner en bok på emnekode innen to trykk fra startsiden». Da kan du teste det, og knappen er bare én måte å oppfylle det på.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Artikkel 4, <i>Requirements: The Key to Sustainability</i> (forarbeid til mandag 18. januar).</p>
    </>
  );
}
