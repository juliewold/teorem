import { Box, Svg } from "../../../../components/lesson/figureKit";
import { Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 2.2: en brukerhistorie har rolle, mål og nytte, og er en påminnelse om en samtale. Eksemplene er fiktive
// og hentet fra bytteappen.
export function TemaBrukerhistorier() {
  return (
    <>
      <p>En brukerhistorie er en kort setning som forteller hvem som trenger noe, hva de vil gjøre, og hvorfor. Den har tre deler, og akseptkriteriene sier når den er ferdig.</p>

      <div className="tdt4140-figur">
        <Svg label="En brukerhistorie har rolle, mål og nytte, og akseptkriterier som sier når den er ferdig." width={400} height={170}>
          <Box x={10} y={20} w={110} h={60} title="Rolle" sub="Student" />
          <Box x={145} y={20} w={110} h={60} title="Mål" sub="legger ut bok" />
          <Box x={280} y={20} w={110} h={60} title="Nytte" sub="andre finner den" />
          <Box x={10} y={100} w={380} h={50} title="Akseptkriterier" sub="Boken er ferdig når den har bilde, pris og emnekode" accent />
        </Svg>
      </div>

      <LessonTable
        label="En god og en dårlig brukerhistorie"
        rowNames
        columns={["", "Dårlig", "Bedre"]}
        rows={[
          ["Setningen", "Appen skal ha annonser", "Som student som selger en bok vil jeg legge ut den med bilde og pris, slik at andre kan finne den"],
          ["Hvem og hvorfor", "Ukjent", "Rollen og nytten er med"],
          ["Når er den ferdig?", "Ingen sier det", "Akseptkriteriene sier det"],
        ]}
      />

      <Reminder>Brukerhistorien er en påminnelse om en samtale mellom teamet og produkteieren. Den er ikke en fullstendig spesifikasjon, og den skal ikke skrives som en kontrakt.</Reminder>

      <h3>Prøv selv</h3>
      <p>Skriv en brukerhistorie for en student som vil finne en bok til et kurs, og gi to akseptkriterier.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>«Som student som trenger en bok til TDT4100 vil jeg søke på emnekode, slik at jeg raskt finner brukte bøker.» Akseptkriterier: søk på emnekode viser bare treff for det emnet, og resultatene er sortert på pris.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Mike Cohn, <i>User Stories Applied</i>, kap. 1 og 2 (forarbeid til mandag 18. januar).</p>
    </>
  );
}
