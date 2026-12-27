import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 10.4: feilsøking. Finn forskjellen mellom forventet og faktisk verdi, og følg verdiene steg for steg til du finner feilen.
export function TemaFeilsoking() {
  return (
    <>
      <p>En test forteller deg at noe er feil, men ikke hvor. Feilsøking er å følge verdiene i programmet til du ser det første steget der de blir feil. Det gjør du med et spor, en debugger, eller utskrifter.</p>

      <LessonCode language="java" code={`public class Main {
  static double snitt(int[] tall) {
    int sum = 0;
    for (int t : tall) {
      sum = sum + t;
    }
    return sum / tall.length;
  }

  public static void main(String[] args) {
    System.out.println("Snitt: " + snitt(new int[] {1, 2}));
  }
}`} />
      <LessonOutput output={"Snitt: 1.0"} />

      <p>Forventet svar er 1.5, men programmet skriver ut 1.0. Vi følger verdiene i en tabell:</p>

      <LessonSteps steps={[
        { title: "Løkken legger sammen", lines: [{ result: "\\text{sum} = 1 + 2 = 3", reason: "sum er riktig etter løkken." }] },
        { title: "Divisjonen", lines: [{ result: "\\text{sum} / \\text{tall.length} = 3 / 2", reason: "Begge er int, så Java gjør heltallsdivisjon og gir 1." }] },
        { title: "Returnert verdi", lines: [{ result: "1 \\Rightarrow 1.0", reason: "1 gjøres om til desimaltallet 1.0 først etter at divisjonen er gjort. Feilen skjedde i divisjonen." }], answer: "1.0" },
      ]} />

      <p>Med en <b>debugger</b> setter du et <b>breakpoint</b> på linjen <code>return</code>. Når programmet stopper, ser du verdien til <code>sum</code> og <code>tall.length</code> i variabelvisningen. Med <b>step over</b> går du en linje om gangen og ser verdiene endre seg. Det er raskere enn å gjette.</p>
      <p>Utskrifter kan være nyttige hvis du ikke har en debugger, men fjern dem når du er ferdig. Debuggeren gjør det samme uten å endre koden.</p>

      <LessonCode language="java" code={`public class Main {
  static double snitt(int[] tall) {
    int sum = 0;
    for (int t : tall) {
      sum = sum + t;
    }
    return (double) sum / tall.length;
  }

  public static void main(String[] args) {
    System.out.println("Snitt: " + snitt(new int[] {1, 2}));
  }
}`} />
      <LessonOutput output={"Snitt: 1.5"} />

      <Reminder>Les verdiene før du endrer koden. Når du har funnet hvilken linje som gir feil verdi, er det ofte en liten rettelse. Gjør én endring om gangen, og kjør testene på nytt etter hver.</Reminder>
      <CommonMistake>
        Å endre flere ting samtidig gjør det vanskelig å vite hva som fikk feilen til å forsvinne. Endre én ting, kjør testen, og gå videre.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skriver den feile versjonen (den første) ut for tallene <code>{"{1, 2, 3, 4, 5, 6}"}</code>? Hva skriver den rettede versjonen ut?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Den feile versjonen skriver ut <b>Snitt: 3.0</b>, siden 21 / 6 blir 3 med heltallsdivisjon. Den rettede versjonen skriver ut <b>Snitt: 3.5</b>.</p>
      </LectureFold>
    </>
  );
}
