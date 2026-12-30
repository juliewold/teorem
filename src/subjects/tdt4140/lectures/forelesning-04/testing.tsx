import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.1: tre måter å finne defekter på, fra tidlig til sent. Eksemplene er fra bytteappen og er fiktive.
export function TemaTesting() {
  return (
    <>
      <p>En defekt er en feil i produktet. Den kan finnes før koden kjøres, når koden kjøres, eller først når en bruker prøver å gjøre noe med appen. Jo senere den finnes, desto dyrere er den ofte å rette.</p>

      <div className="tdt4140-figur">
        <Svg label="Tre måter å finne defekter på: kodegjennomgang før kjøring, enhetstest ved kjøring og brukertest i bruk. Feil som finnes tidlig, er ofte billigere å rette." width={400} height={170}>
          <Box x={10} y={20} w={120} h={60} title="Kodegjennomgang" sub="før kjøring" />
          <Box x={140} y={20} w={120} h={60} title="Enhetstest" sub="ved kjøring" accent />
          <Box x={270} y={20} w={120} h={60} title="Brukertest" sub="i bruk" />
          <line x1={10} y1={110} x2={390} y2={110} className="lf-line lf-dashed" markerEnd="url(#lf-arrow)" />
          <text x={10} y={132} className="lf-text lf-small lf-muted">Tidlig: ofte billig å rette</text>
          <text x={390} y={132} textAnchor="end" className="lf-text lf-small lf-muted">Sent: ofte dyrt å rette</text>
        </Svg>
      </div>

      <LessonTable
        label="Metoder for å finne defekter i bytteappen"
        rowNames
        columns={["Metode", "Hva den finner", "Eksempel"]}
        rows={[
          ["Kodegjennomgang", "Feil i logikk og lesbarhet, før koden kjøres", "Sorteringen bruker feil felt for pris"],
          ["Enhetstest", "At en funksjon gir riktig svar for kjente inndata", "Søk på emnekode gir bare treff for det emnet"],
          ["Brukertest", "At brukeren forstår og fullfører oppgaven", "Studenten finner ikke knappen for å legge ut bok"],
        ]}
      />

      <CommonMistake>
        <p>At testing viser at programmet er feilfritt. Riktig: testing viser at feil finnes, ikke at de ikke finnes.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Sorteringen på pris er feil bare når to bøker har samme pris. Hvilken metode finner feilen best, og hvorfor?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>En enhetstest med to bøker som har samme pris. Inndataene er kjente og kan gjentas hver gang koden endres, mens en kodegjennomgang kan overse det og en brukertest ikke rammer akkurat dette tilfellet.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Crispin og Gregory, <i>Agile Testing</i>, kap. 6 (hva testing skal oppnå) og kap. 10 (tester som vurderer produktet fra forretningssiden). Artikkel 7, <i>What Do We Know about Defect Detection Methods?</i> (forarbeid til mandag 25. januar).</p>
    </>
  );
}
