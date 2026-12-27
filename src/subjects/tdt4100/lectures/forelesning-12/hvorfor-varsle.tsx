import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurObservert } from "./figurer";

// Tema 12.1: hvorfor varsle andre. Når et objekt endrer seg, kan flere andre deler av programmet trenge å vite det.
export function TemaHvorforVarsle() {
  return (
    <>
      <p>En aksje endrer pris. Skjermen skal vise prisen, en teller skal telle endringene, og en logger skal skrive dem ned. Aksjen kan skrive kode som kaller hver av dem direkte. Da må aksjen kjenne til alle klassene, og hver ny mottaker krever endring i aksjen.</p>
      <p><b>Observatør-observert</b> løser dette. Den observerte klassen kjenner bare til et grensesnitt, som kalles observatør eller lytter. Hver observatør registrerer seg selv. Når noe endrer seg, varsler den observerte alle som er registrert, uten å vite hva de gjør.</p>

      <FigurObservert />

      <Reminder>Observatør-observert gir lav kobling. Aksjen trenger ikke endres når du legger til en ny mottaker. Den vet bare at mottakerne implementerer grensesnittet.</Reminder>
      <CommonMistake>
        Å la den observerte klassen kalle <code>new Skjerm()</code> selv gir samme kobling som før. Observatøren må lages utenfor, og registreres med en metode, slik det vises i tema 12.2.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvilke klasser må endres hvis en ny observatør, for eksempel en Varsler, skal legges til i en aksje som bruker observatør-observert? Og hvilke må endres hvis aksjen skrev ut direkte til Skjerm og Teller?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Med observatør-observert må bare Varsler skrives, og den registreres fra kallestedet. Aksjen endres ikke. Uten observatør må aksjen endres, siden den må kjenne til Varsler direkte.</p>
      </LectureFold>
    </>
  );
}
