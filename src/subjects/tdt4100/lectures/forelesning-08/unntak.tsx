import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurUnntakOpp } from "./figurer";

// Tema 8.1: hva et unntak er. Et unntak er et objekt som beskriver en feil, og som sendes oppover til den som kan håndtere det.
export function TemaUnntak() {
  return (
    <>
      <p>Når noe går galt under kjøring, for eksempel deling på null eller en indeks utenfor listen, kaster Java et <b>unntak</b>. Et unntak er et objekt av en klasse som arver fra <code>Exception</code>. Det har en melding som forklarer feilen. Programmet stopper, med mindre noen fanger unntaket.</p>

      <LessonCode language="java" code={`public class Main {
  public static void main(String[] args) {
    try {
      int[] tall = {1, 2, 3};
      System.out.println(tall[5]);
    } catch (ArrayIndexOutOfBoundsException e) {
      System.out.println("Feil: " + e.getMessage());
    }
  }
}`} />
      <LessonOutput output={"Feil: Index 5 out of bounds for length 3"} />

      <p>Uten <code>try</code> og <code>catch</code> ville programmet stoppet med en feilmelding som starter med <code>Exception in thread "main"</code>. Den viser klassen til unntaket, meldingen, og hvilke linjer som ble kalt. Les den nedenfra og opp: linjen øverst er der feilen skjedde.</p>

      <FigurUnntakOpp />

      <Reminder>Et unntak går opp gjennom kallene til det blir fanget. Det er ikke metoden som oppdaget feilen som må håndtere den, men den som vet hva som skal gjøres.</Reminder>
      <CommonMistake>
        Å bruke <code>catch</code> med en annen klasse enn den som faktisk kastes, fanger ikke feilen. Programmet stopper likevel. Les meldingen og bruk klassen som er nevnt.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  public static void main(String[] args) {
    String tekst = "abc";
    try {
      System.out.println(tekst.length());
      System.out.println(tekst.charAt(3));
    } catch (StringIndexOutOfBoundsException e) {
      System.out.println("Ugyldig indeks");
    }
    System.out.println("Ferdig");
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>3</b>, <b>Ugyldig indeks</b> og <b>Ferdig</b>. <code>charAt(3)</code> finnes ikke, siden teksten bare har indeksene 0 til 2. Unntaket fanges, og programmet fortsetter etter catch-blokken.</p>
      </LectureFold>
    </>
  );
}
