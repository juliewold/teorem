import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Tema 1.7: oppsummering og prøv selv. Svarene er lukket fra start.
export function OppsummeringF1() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Java kompileres med <code>javac</code> og kjøres med <code>java</code>. Filnavnet må stemme med klassen.</li>
        <li>Java bruker klammer og semikolon i stedet for innrykk. Innrykk styrer ingenting.</li>
        <li>Typen skrives i deklarasjonen. Bruk <code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code> og <code>String</code>.</li>
        <li><code>7 / 2</code> gir 3 når begge er heltall. Bruk desimaltall hvis du vil ha desimaler.</li>
        <li>Konvertering skrives ut: <code>(int)</code>, <code>Integer.parseInt</code> og <code>String.valueOf</code>.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`int x = 10 / 4;
System.out.println(x);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>2</b>. Begge tallene er heltall, så <code>10 / 4</code> blir 2, og desimaldelen forsvinner.</p>
      </LectureFold>

      <p><b>2.</b> Gir denne koden en feil? Hvorfor?</p>
      <LessonCode language="java" code={`int tall = 3.5;`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Ja, kompileringsfeil. <code>3.5</code> er et desimaltall og får ikke plass i en <code>int</code>. Bruk <code>double tall = 3.5;</code>.</p>
      </LectureFold>

      <p><b>3.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`System.out.println(1 + 2 + "3");`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>33</b>. <code>1 + 2</code> regnes først og gir 3, og så blir <code>3 + "3"</code> til teksten <code>"33"</code>.</p>
      </LectureFold>
    </>
  );
}
