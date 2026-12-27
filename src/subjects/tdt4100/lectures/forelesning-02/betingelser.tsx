import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurBetingelse } from "./figurer";

// Tema 2.1: betingelser. Java bruker klammer og parenteser der Python bruker innrykk og kolon.
export function TemaBetingelser() {
  return (
    <>
      <p>I Python skriver du <code>if temperatur &lt; 0:</code> og rykker inn blokken. I Java skriver du betingelsen i parenteser, og setter blokken mellom klammer <code>{"{ }"}</code>. Innrykket gjør ingenting i Java, så det er klammene som bestemmer hvilke linjer som hører til.</p>

      <LessonCode language="java" code={`int temperatur = 18;
if (temperatur < 0) {
  System.out.println("Frost");
} else if (temperatur < 20) {
  System.out.println("Mildt");
} else {
  System.out.println("Varmt");
}`} />
      <LessonOutput output={"Mildt"} />

      <p>Betingelsene sjekkes ovenfra og ned. Den første som er sann, blir utført, og resten hoppes over.</p>
      <FigurBetingelse />

      <p>Betingelsene skrives med de samme sammenligningene som i Python, men med andre tegn for og, eller og ikke:</p>
      <LessonTable label="Logiske operatorer i Python og Java" columns={["Python", "Java", "Betyr"]} rows={[
        ["and", "&&", "begge må være sanne"],
        ["or", "||", "minst én må være sann"],
        ["not", "!", "snur verdien"],
        ["x == 5", "x == 5", "lik i begge språk"],
      ]} />

      <Reminder><code>=</code> gir en variabel en verdi. <code>==</code> sjekker om to verdier er like. I en <code>if</code> må betingelsen gi <code>true</code> eller <code>false</code>.</Reminder>
      <CommonMistake>
        Å skrive <code>if (temperatur = 0)</code> gir kompileringsfeilen <i>incompatible types: int cannot be converted to boolean</i>. Det er en tilordning, ikke en sammenligning. Bruk <code>==</code>.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Skrives det ut <i>partall</i> eller <i>oddetall</i>?</p>
      <LessonCode language="java" code={`int n = 7;
if (n % 2 == 0) {
  System.out.println("partall");
} else {
  System.out.println("oddetall");
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>oddetall</b>. <code>7 % 2</code> er 1, så <code>n % 2 == 0</code> er usann.</p>
      </LectureFold>

      <p><b>2.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`boolean a = true;
boolean b = false;
System.out.println(a && b || !b);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>true</b>. <code>&&</code> regnes først: <code>a && b</code> er usann. <code>!b</code> er sann, så <code>usann || sann</code> blir sann.</p>
      </LectureFold>
    </>
  );
}
