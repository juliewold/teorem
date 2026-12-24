// Tema 6 i forelesning 3: Masterteoremet. Symbolene har samme farge i formler, figurer og utregninger (lec3-splitt-og-hersk-farger.tsx).
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonFormula, LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { TopicGoal } from "../shared/TopicIntro";
import { MtCasesFig } from "./lec3-rectree";
import { mc, Ta, Tb, Tc, Td, Te, Tf, Tg, Tk } from "./lec3-splitt-og-hersk-farger";
import { WorkedExample } from "./WorkedExample";

const STD = "T(n) = " + Ta("a") + "\\,T\\!\\left(\\frac{n}{" + Tb("b") + "}\\right) + " + Tf("f(n)");
const FG = Tf("f(n)") + " = n^{" + Td("d") + "}\\,\\lg^{" + Tk("k") + "} n";
const CG = Tc("c") + " = \\log_{" + Tb("b") + "} " + Ta("a");
/** The standard form with numbers instead of `a` and `b`. */
const sub = (a: string, b: string, work: string) => "T(n) = " + Ta(a) + "\\,T\\!\\left(\\frac{n}{" + Tb(b) + "}\\right) + " + work;

export function MasterTheorem() {
  return (
    <div>
      <TopicGoal goal="løse rekurrenser på formen $T(n) = a\,T(n/b) + f(n)$ med masterteoremet, og se når det ikke kan brukes (C6)." why="Det er den raskeste metoden når rekurrensen har riktig form. Passer ikke formen, må du bruke substitusjon, iterasjon eller rekursjonstre (tema 2)." />

      <h3>Standardformen</h3>
      <p>{rt("Et problem deles i $a$ delproblemer, hver $b$ ganger mindre, og $f(n)$ er arbeidet utenfor de rekursive kallene.")}</p>
      <LessonFormula latex={STD} />
      <p>{rt("Eksempel: $T(n) = " + Ta("2") + "\\,T(n/" + Tb("2") + ") + " + Tf("n") + "$ gjør to kall med halv størrelse, og arbeidet utenfor kallene er $" + Tf("n") + "$.")}</p>
      <LessonTable label="Symbolene i masterteoremet" columns={["Symbol", "Betyr"]} rows={[
        ["$" + Ta("a") + "$", "antall kall per gang"],
        ["$" + Tb("b") + "$", "hvor mange ganger mindre hvert kall er"],
        ["$" + Tf("f(n)") + "$", "arbeidet utenfor kallene"],
        ["$" + CG + "$", "hvilken potens av $b$ som gir $a$: $b^c = a$"],
        ["$" + Td("d") + "$", "eksponenten i $f(n) = n^{d}\\lg^k n$"],
        ["$" + Tk("k") + "$", "eksponenten i lg-leddet, $\\lg^{k} n$"],
        ["$" + Te("\\varepsilon") + "$", "et lite positivt tall, for eksempel $0{,}5$"],
        ["$" + Tg("\\gamma") + "$", "regularitetskonstanten i tilfelle 3, med $\\gamma < 1$"],
        ["$\\lg n$", "$\\log_2 n$. Derfor er $\\lg 2 = 1$, fordi $2^1 = 2$."],
      ]} />

      <h3>De tre tilfellene</h3>
      <LessonTable label="De tre tilfellene i masterteoremet" columns={["Tilfelle", "Betingelse på $f(n)$", "Svar"]} rows={[
        ["$" + mc("t1", "1") + "$", "$" + Tf("f(n)") + " = O\\!\\left(n^{" + Tc("c") + "-" + Te("\\varepsilon") + "}\\right),\\quad " + Te("\\varepsilon") + " > 0$", "$\\Theta\\!\\left(n^{" + Tc("c") + "}\\right)$"],
        ["$" + mc("t2", "2") + "$", "$" + Tf("f(n)") + " = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "} n\\right),\\quad " + Tk("k") + " \\ge 0$", "$\\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)$"],
        ["$" + mc("t3", "3") + "$", "$" + Tf("f(n)") + " = \\Omega\\!\\left(n^{" + Tc("c") + "+" + Te("\\varepsilon") + "}\\right),\\quad " + Te("\\varepsilon") + " > 0$, og regulariteten holder", "$\\Theta\\!\\left(" + Tf("f(n)") + "\\right)$"],
      ]} />
      <p><b>Regulariteten</b> {rt("betyr at $" + Ta("a") + "\\," + Tf("f") + "(n/" + Tb("b") + ") \\le " + Tg("\\gamma") + "\\," + Tf("f(n)") + "$ for store $n$, med $\\gamma < 1$.")}</p>
      <h3>Hvorfor gir hvert tilfelle sitt svar?</h3>
      <p>{rt("Vannskillen $" + Tc("n^{\\log_b a}") + "$ er kostnaden for bunnen av treet. Sammenlign den med $" + Tf("f(n)") + "$, og les av hvor kostnaden per nivå ligger.")}</p>
      <MtCasesFig />

      <h3>Metode: masterteoremet med d og k</h3>
      <ol className="plain">
        <li>{rt("Les av $a$, $b$ og $f(n)$. Finn $d$ og $k$ i $f(n) = \\Theta(n^{d}\\lg^{k} n)$.")}</li>
        <li>{rt("Regn ut $c = \\log_b a$.")}</li>
        <li>{rt("Sammenlign $d$ med $c$, og sjekk betingelsene for tilfellet.")}</li>
        <li>{rt("Tilfelle 3: sjekk regulariteten.")}</li>
        <li>{rt("Skriv svaret for tilfellet, og sett inn verdiene.")}</li>
      </ol>
      <LessonFormulas formulas={[
        { latex: Td("d") + " < " + Tc("c"), caption: "Tilfelle 1" },
        { latex: Td("d") + " = " + Tc("c"), caption: "Tilfelle 2, med $k \\ge 0$" },
        { latex: Td("d") + " > " + Tc("c"), caption: "Tilfelle 3" },
      ]} />
      <p>{rt("Når $d \\neq c$, kan du velge $\\varepsilon = \\frac{|c-d|}{2}$, slik at betingelsen med $\\varepsilon$ holder.")}</p>
      <p>{rt("Metoden gjelder bare når $f(n)$ er $\\Theta$ av en potens av $n$ ganget med en potens av $\\lg n$. For $f(n) = 2^n$ eller $f(n) = n\\sin n$ bruker du betingelsene i tabellen direkte.")}</p>
      <CommonMistake>{"Å glemme $k$. $f(n) = n\\lg n$ er $\\Theta(n^{1}\\lg^{1} n)$, så $d = 1$ og $k = 1$. Med $c = 1$ er det tilfelle 2, og svaret er $\\Theta(n\\lg^2 n)$."}</CommonMistake>

      <h3>Eksempler</h3>
      <h4>{rt("Merge-Sort: $T(n) = 2\\,T(n/2) + n$")}</h4>
            <LessonSteps steps={[
              { title: "Finn a, b, f(n), d og k", lines: [
                { result: STD, reason: "Generell formel" },
                { result: sub("2", "2", Tf("n")), reason: "Rekurrensen fra oppgaven" },
                { result: Ta("a") + " = " + Ta("2") + ",\\quad " + Tb("b") + " = " + Tb("2") + ",\\quad " + Tf("f(n)") + " = " + Tf("n"), reason: "Les av verdiene" },
                { result: FG, reason: "Generell form for f(n)" },
                { result: Tf("n") + " = n^{" + Td("1") + "}\\,\\lg^{" + Tk("0") + "} n \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("1") + ",\\; " + Tk("k") + " = " + Tk("0"), reason: "Innsatt" }
              ]},
              { title: "Regn ut c", lines: [
                { result: CG, reason: "Generell formel. Regel: $b^c = a$ betyr at $c$ er potensen som gir $a$." },
                { result: Tc("c") + " = \\log_{" + Tb("2") + "} " + Ta("2"), reason: "Innsatt" },
                { reason: "Utregning: $" + Tb("2") + "^{" + Tc("c") + "} = " + Ta("2") + "$, og $" + Ta("2") + " = " + Tb("2") + "^1$", result: Tb("2") + "^{" + Tc("c") + "} = " + Tb("2") + "^{1} \\quad\\Rightarrow\\quad " + Tc("c") + " = 1" }
              ], answer: "$c = 1$." },
              { title: "Sammenlign d og c", lines: [
                { result: Td("d") + " \\;\\text{ og }\\; " + Tc("c"), reason: "Betingelser: $d < c$ gir tilfelle 1, $d = c$ gir tilfelle 2, $d > c$ gir tilfelle 3." },
                { result: Td("1") + " = " + Tc("1") + " \\quad\\Rightarrow\\quad d = c", reason: "Innsatt" },
                { reason: "Tilfelle 2 krever $f(n) = \\Theta(n^{c}\\lg^{k} n)$ med $k \\ge 0$. Her: $n = \\Theta(n^{" + Tc("1") + "}\\lg^{" + Tk("0") + "} n)$, og $" + Tk("0") + " \\ge 0$.", result: "n = \\Theta(n^{" + Tc("1") + "}\\lg^{" + Tk("0") + "} n)" }
              ], answer: "tilfelle 2." },
              { title: "Svar", lines: [
                { result: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)", reason: "Svarformel for tilfelle 2" },
                { result: "T(n) = \\Theta\\!\\left(n^{" + Tc("1") + "}\\lg^{" + Tk("0") + "+1} n\\right)", reason: "Innsatt" },
                { result: "T(n) = \\Theta(n\\lg n)", reason: "Utregning: $\\lg^{1} n = \\lg n$" }
              ], answer: "$T(n) = \\Theta(n\\lg n)$." }
            ]} />
            <p><b>Hvorfor er vi ferdige?</b> {rt("$T$ står ikke lenger på høyre side, og $d = c$ med $k = 0 \\ge 0$ gir tilfelle 2.")}</p>
      <LectureFold title={rt("Eksempel: Eksamen 2026: $T(n) = 3\\,T(n/2) + n$")}>
            <LessonSteps steps={[
              { title: "Finn a, b, f(n), d og k", lines: [
                { result: STD, reason: "Generell formel" },
                { result: sub("3", "2", Tf("n")), reason: "Rekurrensen fra oppgaven" },
                { result: Ta("a") + " = " + Ta("3") + ",\\quad " + Tb("b") + " = " + Tb("2") + ",\\quad " + Tf("f(n)") + " = " + Tf("n"), reason: "Les av verdiene" },
                { result: FG, reason: "Generell form for f(n)" },
                { result: Tf("n") + " = n^{" + Td("1") + "}\\,\\lg^{" + Tk("0") + "} n \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("1") + ",\\; " + Tk("k") + " = " + Tk("0"), reason: "Innsatt" }
              ]},
              { title: "Regn ut c", lines: [
                { result: CG + " = \\frac{\\lg " + Ta("a") + "}{\\lg " + Tb("b") + "}", reason: "Generell formel. Regel: $c = \\log_b a = \\frac{\\lg a}{\\lg b}$, og $\\lg 2 = 1$." },
                { result: Tc("c") + " = \\log_{" + Tb("2") + "} " + Ta("3") + " = \\frac{\\lg " + Ta("3") + "}{\\lg " + Tb("2") + "}", reason: "Innsatt" },
                { result: Tc("c") + " = \\frac{\\lg " + Ta("3") + "}{1} = \\lg " + Ta("3") + " \\approx " + Tc("1{,}585"), reason: "Utregning: $\\lg 2 = 1$" }
              ], answer: "$c = \\lg 3 \\approx 1{,}585$." },
              { title: "Sammenlign d og c", lines: [
                { result: Td("1") + " < " + Tc("1{,}585") + " \\quad\\Rightarrow\\quad d < c", reason: "Innsatt" },
                { result: Tc("c") + " - " + Te("\\varepsilon") + " = " + Tc("1{,}585") + " - " + Te("0{,}5") + " = " + Tc("1{,}085"), reason: "Tilfelle 1 krever $f(n) = O(n^{c-\\varepsilon})$ med $\\varepsilon > 0$. Velg $\\varepsilon = 0{,}5$." },
                { result: Tf("n") + " = O\\!\\left(n^{" + Tc("1{,}085") + "}\\right)", reason: "Innsatt: $n = O(n^{1{,}085})$, fordi $n^{1} \\le n^{1{,}085}$ for $n \\ge 1$." }
              ], answer: "tilfelle 1, med $\\varepsilon = 0{,}5$." },
              { title: "Svar", lines: [
                { result: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\right)", reason: "Svarformel for tilfelle 1" },
                { result: "T(n) = \\Theta\\!\\left(n^{" + Tc("\\lg 3") + "}\\right) \\approx \\Theta\\!\\left(n^{" + Tc("1{,}585") + "}\\right)", reason: "Innsatt" }
              ], answer: "$T(n) = \\Theta(n^{\\lg 3})$." }
            ]} />
            <p><b>Hvorfor er vi ferdige?</b> {rt("$d < c$ gir tilfelle 1, og $\\varepsilon = 0{,}5$ gir $f(n) = O(n^{1{,}085})$, som oppfyller kravet.")}</p>
      </LectureFold>
      <LectureFold title={rt("Eksempel: Øving 3, oppgave 12: $T(n) = 32\\,T(n/4) + 3n^3 + 7n$")}>
            <LessonSteps steps={[
              { title: "Finn a, b, f(n), d og k", lines: [
                { result: STD, reason: "Generell formel" },
                { result: sub("32", "4", "3n^3 + 7n"), reason: "Rekurrensen fra oppgaven" },
                { result: Ta("a") + " = " + Ta("32") + ",\\quad " + Tb("b") + " = " + Tb("4") + ",\\quad " + Tf("f(n)") + " = " + Tf("3n^3 + 7n"), reason: "Les av verdiene" },
                { result: Tf("3n^3 + 7n") + " = \\Theta(n^{" + Td("3") + "}) \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("3") + ",\\; " + Tk("k") + " = " + Tk("0"), reason: "Generell form for f(n), og innsatt. Lavere ledd kan ikke bli større enn $n^3$ for $n \\ge 1$, så $f(n) = \\Theta(n^3)$." },
                { result: "3n^3 \\le 3n^3 + 7n \\le 10n^3", reason: "Begrunnelse for $\\Theta(n^3)$: $3n^3 \\le 3n^3 + 7n \\le 3n^3 + 7n^3 = 10n^3$ for $n \\ge 1$." }
              ]},
              { title: "Regn ut c", lines: [
                { result: CG + ",\\qquad " + Tb("b") + "^{" + Tc("c") + "} = " + Ta("a"), reason: "Generell formel. Regel: $(2^2)^{x} = 2^{2x}$, og $b^c = a$." },
                { result: Tc("c") + " = \\log_{" + Tb("4") + "} " + Ta("32") + ",\\qquad " + Tb("4") + "^{" + Tc("c") + "} = " + Ta("32"), reason: "Innsatt" },
                { result: "2^{2" + Tc("c") + "} = 2^5 \\quad\\Rightarrow\\quad 2" + Tc("c") + " = 5 \\quad\\Rightarrow\\quad " + Tc("c") + " = \\frac{5}{2}", reason: "Utregning: $4 = 2^2$, så $(2^2)^{c} = 2^{2c}$ og $32 = 2^5$" }
              ], answer: "$c = \\frac{5}{2}$." },
              { title: "Sammenlign d og c", lines: [
                { result: Td("3") + " > " + Tc("\\frac{5}{2}") + " \\quad\\Rightarrow\\quad d > c", reason: "Innsatt" },
                { reason: "Tilfelle 3 krever $f(n) = \\Omega(n^{c+\\varepsilon})$ med $\\varepsilon > 0$. Velg $\\varepsilon = 0{,}5$: $c + \\varepsilon = " + Tc("\\frac{5}{2}") + " + " + Te("0{,}5") + " = " + Td("3") + "$.", result: Tf("f(n)") + " = \\Omega(n^{" + Td("3") + "}) \\quad\\text{fordi } 3n^3 + 7n \\ge 3n^3" }
              ], answer: "tilfelle 3, med $\\varepsilon = 0{,}5$." },
              { title: "Sjekk regulariteten", lines: [
                { result: Ta("a") + "\\," + Tf("f") + "(n/" + Tb("b") + ") \\le " + Tg("\\gamma") + "\\," + Tf("f(n)"), reason: "Generell betingelse" },
                { result: Ta("32") + "\\left(3\\left(\\frac{n}{" + Tb("4") + "}\\right)^{3} + 7\\cdot\\frac{n}{" + Tb("4") + "}\\right) = 1{,}5n^3 + 56n", reason: "Innsatt venstre side: $f(n/4) = 3(n/4)^3 + 7(n/4)$" },
                { reason: "Velg $\\gamma = 0{,}6$. Høyre side: $" + Tg("0{,}6") + "\\,f(n) = " + Tg("0{,}6") + "(3n^3 + 7n)$", result: Tg("0{,}6") + "(3n^3 + 7n) = 1{,}8n^3 + 4{,}2n" },
                { result: "0{,}3n^3 - 51{,}8n \\ge 0 \\quad\\Leftrightarrow\\quad n^2 \\ge 172{,}7 \\quad\\Leftrightarrow\\quad n \\ge 14", reason: "Differansen: $1{,}8n^3 + 4{,}2n - (1{,}5n^3 + 56n) = 0{,}3n^3 - 51{,}8n \\ge 0$" },
                { result: "823{,}2 \\ge 725{,}2", reason: "Kontroll: $0{,}3 \\cdot 14^3 = 823{,}2 \\ge 51{,}8 \\cdot 14 = 725{,}2$" }
              ], answer: "regulariteten holder med $\\gamma = 0{,}6 < 1$ for $n \\ge 14$." },
              { title: "Svar", lines: [
                { result: "T(n) = \\Theta\\!\\left(" + Tf("f(n)") + "\\right)", reason: "Svarformel for tilfelle 3" },
                { result: "T(n) = \\Theta(3n^3 + 7n)", reason: "Innsatt" },
                { result: "T(n) = \\Theta(n^3)", reason: "Utregning: lavere ledd fjernes" }
              ], answer: "$T(n) = \\Theta(n^3)$." }
            ]} />
            <p><b>Hvorfor er vi ferdige?</b> {rt("Regulariteten er bekreftet med $\\gamma = 0{,}6$ for $n \\ge 14$, og da gjelder tilfelle 3.")}</p>
      </LectureFold>
      <LectureFold title={rt("Eksempel: Eksamen 2024 (desember), oppgave 11: $T(n) = 2\\,T(n/4) + \\sqrt{n\\lg n}$")}>
            <LessonSteps steps={[
              { title: "Finn a, b, f(n), d og k", lines: [
                { result: STD, reason: "Generell formel" },
                { result: sub("2", "4", "\\sqrt{n\\lg n}"), reason: "Rekurrensen fra oppgaven" },
                { result: Ta("a") + " = " + Ta("2") + ",\\quad " + Tb("b") + " = " + Tb("4") + ",\\quad " + Tf("f(n)") + " = " + Tf("\\sqrt{n\\lg n}"), reason: "Les av verdiene" },
                { result: Tf("\\sqrt{n\\lg n}") + " = \\sqrt{n}\\cdot\\sqrt{\\lg n} = n^{1/2}\\,\\lg^{1/2} n", reason: "Regler: $\\sqrt{xy} = \\sqrt{x}\\sqrt{y}$ og $\\sqrt{x} = x^{1/2}$" },
                { result: FG + " \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("\\tfrac{1}{2}") + ",\\; " + Tk("k") + " = " + Tk("\\tfrac{1}{2}"), reason: "Generell form for f(n), og innsatt" }
              ]},
              { title: "Regn ut c", lines: [
                { result: CG + ",\\qquad " + Tb("b") + "^{" + Tc("c") + "} = " + Ta("a"), reason: "Generell formel" },
                { result: Tc("c") + " = \\log_{" + Tb("4") + "} " + Ta("2") + ",\\qquad (2^2)^{" + Tc("c") + "} = " + Ta("2"), reason: "Innsatt, med $4 = 2^2$" },
                { result: "2^{2" + Tc("c") + "} = 2^1 \\quad\\Rightarrow\\quad 2" + Tc("c") + " = 1 \\quad\\Rightarrow\\quad " + Tc("c") + " = \\frac{1}{2}", reason: "Utregning: $2^{2c} = 2^1$" }
              ], answer: "$c = \\frac{1}{2}$." },
              { title: "Sammenlign d og c", lines: [
                { result: Td("\\tfrac{1}{2}") + " = " + Tc("\\tfrac{1}{2}") + " \\quad\\Rightarrow\\quad d = c", reason: "Innsatt" },
                { reason: "Tilfelle 2 krever $f(n) = \\Theta(n^{c}\\lg^{k} n)$ med $k \\ge 0$. Her er $f(n) = n^{" + Tc("\\tfrac{1}{2}") + "}\\lg^{" + Tk("\\tfrac{1}{2}") + "} n$, og $" + Tk("\\tfrac{1}{2}") + " \\ge 0$.", result: Tf("f(n)") + " = \\Theta\\!\\left(n^{" + Tc("\\tfrac{1}{2}") + "}\\lg^{" + Tk("\\tfrac{1}{2}") + "} n\\right)" }
              ], answer: "tilfelle 2, med $k = \\frac{1}{2}$." },
              { title: "Svar", lines: [
                { result: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)", reason: "Svarformel for tilfelle 2" },
                { result: "T(n) = \\Theta\\!\\left(n^{" + Tc("\\tfrac{1}{2}") + "}\\lg^{" + Tk("\\tfrac{1}{2}") + "+1} n\\right)", reason: "Innsatt" },
                { result: "T(n) = \\Theta\\!\\left(n^{1/2}\\lg^{3/2} n\\right) = \\Theta\\!\\left(\\sqrt{n\\lg^3 n}\\right)", reason: "Utregning: $\\frac{1}{2} + 1 = \\frac{3}{2}$, og $n^{1/2}\\lg^{3/2} n = \\sqrt{n\\lg^3 n}$" }
              ], answer: "$T(n) = \\Theta(\\sqrt{n\\lg^3 n})$." }
            ]} />
            <p><b>Hvorfor er vi ferdige?</b> {rt("$d = c$ gir tilfelle 2 med $k = \\frac{1}{2} \\ge 0$, og det gir det endelige svaret.")}</p>
      </LectureFold>

      <h3>Når kan ikke masterteoremet brukes?</h3>
      <p>{rt("Tilfelle 1 og 3 krever et polynomisk gap fra $n^{\\log_b a}$. Tilfelle 3 krever også regularitet. Tilfelle 2 dekker $f(n)=\\Theta(n^{\\log_b a}\\lg^k n)$ for $k \\ge 0$.")}</p>
      <LessonTable label="Rekurrenser masterteoremet ikke løser" columns={["Rekurrens", "Hvorfor masterteoremet ikke gjelder", "Metode"]} rows={[
        ["$T(n) = T(n-1) + n$", "Argumentet er $n - 1$, ikke $\\frac{n}{b}$.", "iterasjon (tema 2)"],
        ["$T(n) = T(\\frac{n}{5}) + T(\\frac{4n}{5}) + n$", "De to delinstansene har ulik størrelse.", "rekursjonstre og substitusjon (tema 2)"],
        ["$T(n) = 2\\,T(\\frac{n}{2}) + \\frac{n}{\\lg n}$", "$f(n)=n/\\lg n$ er mindre enn $n$, men mangler det polynomiske gapet som tilfelle 1 krever. Tilfelle 2 dekker ikke en negativ logaritmeeksponent.", "rekursjonstre, med harmonisk sum (under)"],
        ["To rekurrenser som henger sammen, for eksempel $T$ og $S$", "Det er to ukjente, og masterteoremet tar bare én.", "sett den ene inn i den andre først (under)"],
      ]} />
      <WorkedExample
        title="Masterteoremet på $T(n) = 2\,T(n/2) + n/\lg n$"
        task="$T(n) = 2\,T(\frac{n}{2}) + \frac{n}{\lg n}$, med $n = 2^k$. Kan masterteoremet brukes?"
        find="om masterteoremet gjelder, og i så fall $\Theta$-svaret. Hvis ikke, bruk rekursjonstreet."
        steps={[
          { title: "Sjekk masterteoremet", lines: [
            { result: "f(n) = n\\lg^{-1} n \\quad\\Rightarrow\\quad \\text{ingen tilfelle passer}", reason: "Her er $a = 2$, $b = 2$, så $c = 1$. Tilfelle 2 krever $\\lg^{k} n$ med $k \\ge 0$, men $f(n) = \\frac{n}{\\lg n}$ har $k = -1$. Tilfelle 1 krever $n^{c-\\varepsilon}$, og $\\frac{n}{\\lg n}$ er ikke så lite. Tilfelle 3 krever $f(n)$ større enn $n$, og det er den ikke." }
          ], answer: "masterteoremet kan ikke brukes." },
          { title: "Rekursjonstreet, nivå for nivå", lines: [
            { result: "\\text{kost per nivå } i = \\frac{n}{\\lg n - i}", reason: "Nivå $i$ har $2^i$ kall, størrelse $\\frac{n}{2^i}$, og kostnad $\\frac{n/2^i}{\\lg(n/2^i)} = \\frac{n/2^i}{\\lg n - i}$ per kall. Per nivå: $\\frac{n}{\\lg n - i}$." },
            { result: "4 + \\tfrac{16}{3} + 8 + 16 + 16 = 49{,}3", reason: "For $n = 16$ (fire nivåer med kost, og bladene)." }
          ]},
          { title: "Summen", lines: [
            { result: "T(n) = n\\sum_{j=1}^{\\lg n} \\frac{1}{j} + \\Theta(n)", reason: "Sett $j = \\lg n - i$. Da går $j$ fra $\\lg n$ ned til $1$, og summen blir en harmonisk sum." },
            { result: "\\sum_{j=1}^{\\lg n} \\frac{1}{j} = \\Theta(\\lg\\lg n)", reason: "Den harmoniske summen $\\sum_{j=1}^{m} \\frac{1}{j}$ er $\\Theta(\\lg m)$, fordi den er nær $\\ln m$. Med $m = \\lg n$ er den $\\Theta(\\lg\\lg n)$." }
          ]}
        ]}
        answer="$T(n) = \Theta(n\lg\lg n)$. Masterteoremet kunne ikke brukes."
        done="Vi har summert alle nivåene, og bladene (de $n$ kallene med størrelse 1) er med. Den harmoniske summen er $\Theta(\lg\lg n)$, så totalen er $\Theta(n\lg\lg n)$."
      />
      <WorkedExample
        title="Ligningssett, $T(n) = 2\,S(n/2) + (n\lg n)^2$ og $S(n) = 8\,T(n/2) + n^2$"
        task="$T(n) = 2\,S(\frac{n}{2}) + (n\lg n)^2$ og $S(n) = 8\,T(\frac{n}{2}) + n^2$. Oppgi $T(n)$ i $\Theta$-notasjon."
        find="$T(n)$, med én rekurrens og masterteoremet."
        steps={[
          { title: "Sett den ene inn i den andre", lines: [
            { result: "S(\\tfrac{n}{2}) = 8\\,T(\\tfrac{n}{4}) + \\tfrac{n^2}{4}", reason: "Fra $S(n) = 8\\,T(\\frac{n}{2}) + n^2$ får vi $S(\\frac{n}{2}) = 8\\,T(\\frac{n}{4}) + \\frac{n^2}{4}$." },
            { result: "T(n) = 2\\left(8\\,T(\\tfrac{n}{4}) + \\tfrac{n^2}{4}\\right) + (n\\lg n)^2 = 16\\,T(\\tfrac{n}{4}) + \\tfrac{n^2}{2} + n^2\\lg^2 n", reason: "Sett inn i $T(n)$." }
          ]},
          { title: "Finn $f(n)$ som én potens av n og lg n", lines: [
            { result: "f(n) = \\Theta(n^2\\lg^2 n)", reason: "For $n \\ge 2$ er $\\frac{n^2}{2} \\le n^2\\lg^2 n$, så det største leddet bestemmer $\\Theta$." }
          ]},
          { title: "Masterteoremet", lines: [
            { result: "c = 2,\\quad d = 2,\\quad k = 2 \\Rightarrow \\text{tilfelle 2}", reason: "$a = 16$, $b = 4$, så $c = \\log_4 16 = 2$. Og $d = 2$, $k = 2$, så $d = c$: tilfelle 2." },
            { result: "T(n) = \\Theta(n^2\\lg^{3} n)", reason: "Tilfelle 2 gir ett ekstra lg." }
          ]}
        ]}
        answer="$T(n) = \Theta(n^2\lg^3 n)$."
        done="Nå står det bare én $T$ igjen, med $f(n)$ i formen $n^d\lg^k n$. Tilfelle 2 gir $\lg^{k+1}$, så $\lg^3$."
      />
      <CommonMistake>{"Å svare med $f(n)$. $\\Theta(n^2\\lg^2 n)$ er $f(n)$, ikke $T(n)$. Tilfelle 2 øker lg-potensen med én."}</CommonMistake>

      <h3>Ulikheter: øvre og nedre grense</h3>
      <p>{rt("Med $\\le$ i rekurrensen får du en øvre grense, $O$. Med $\\ge$ får du en nedre grense, $\\Omega$. Bare når du har begge, og de stemmer med hverandre, får du $\\Theta$.")}</p>
      <WorkedExample
        title="Nedre grense, $T(n) \ge 7\,T(n/4) + \Theta(n\lg n)$"
        task="$T(n) \ge 7\,T(\frac{n}{4}) + \Theta(n\lg n)$. Hva kan vi si om $T(n)$?"
        find="en nedre grense for $T(n)$, og om vi kan få $O$ eller $\Theta$."
        steps={[
          { title: "Bytt ulikheten med likhet", lines: [
            { result: "T(n) = \\Omega(S(n))", reason: "Vi vet at $T(n)$ er minst $7T(\\frac{n}{4}) + \\Theta(n\\lg n)$. La $S(n) = 7\\,S(\\frac{n}{4}) + \\Theta(n\\lg n)$ med likhet. Da er $T(n) \\ge S(n)$ for store $n$." }
          ]},
          { title: "Masterteoremet på S", lines: [
            { result: "c = \\log_4 7 \\approx 1{,}40", reason: "$a = 7$, $b = 4$, så $c = \\log_4 7 \\approx 1{,}40$. Vannskillen er $n^{1{,}40}$." },
            { result: "n\\lg n = O\\!\\left(n^{\\log_4 7 - 0{,}2}\\right)", reason: "$f(n) = n\\lg n$ er $O(n^{1{,}2})$, og $1{,}2 = c - 0{,}2$. Tilfelle 1 gir en grense." },
            { result: "S(n) = \\Theta(n^{\\log_4 7})", reason: "Da er $S(n) = \\Theta(n^{\\log_4 7})$." }
          ], answer: "$S(n) = \\Theta(n^{\\log_4 7})$." },
          { title: "Overfør til T", lines: [
            { result: "T(n) = \\Omega(n^{\\log_4 7})", reason: "Siden $T(n) \\ge S(n)$, er $T(n) = \\Omega(n^{\\log_4 7})$." },
            { result: "T(n) = \\Omega(n\\lg n)", reason: "Siden $\\log_4 7 > 1$, er $n^{\\log_4 7} \\ge n\\lg n$ for store $n$. Da er også $T(n) = \\Omega(n\\lg n)$." }
          ]}
        ]}
        answer="$T(n) = \Omega(n^{\log_4 7})$ og $T(n) = \Omega(n\lg n)$. Vi kan ikke si $O$ eller $\Theta$."
        done="Ulikheten gir bare en nedre grense, så vi kan ikke bevise $O$. Hvis oppgaven bare spør etter en nedre grense, er begge svarene riktige."
      />
      <WorkedExample
        title="Øvre grense, $T(n) \le 3\,T(n/4) + \Theta(n\lg n)$"
        task="$T(n) \le 3\,T(\frac{n}{4}) + \Theta(n\lg n)$. Hva kan vi si om $T(n)$ i $O$-notasjon?"
        find="en øvre grense for $T(n)$."
        steps={[
          { title: "Bytt med likhet", lines: [
            { result: "T(n) = O(S(n))", reason: "Vi vet at $T(n)$ er høyst $3\\,T(\\frac{n}{4}) + \\Theta(n\\lg n)$. La $S(n) = 3\\,S(\\frac{n}{4}) + \\Theta(n\\lg n)$. Da er $T(n) \\le S(n)$ for store $n$." }
          ]},
          { title: "Masterteoremet på S", lines: [
            { result: "c = \\log_4 3 \\approx 0{,}79", reason: "$a = 3$, $b = 4$, så $c = \\log_4 3 \\approx 0{,}79$." },
            { result: "3\\cdot\\frac{n}{4}\\lg\\frac{n}{4} \\le \\frac{3}{4}\\,n\\lg n", reason: "$f(n) = n\\lg n = \\Omega(n^{0{,}99})$, og $0{,}99 = c + 0{,}2$. Tilfelle 3 krever regularitet: $3\\,f(\\frac{n}{4}) \\le k\\,f(n)$ med $k < 1$." },
            { result: "S(n) = \\Theta(n\\lg n)", reason: "Regulariteten holder med $k = \\frac{3}{4}$, og da er $S(n) = \\Theta(n\\lg n)$." }
          ], answer: "$S(n) = \\Theta(n\\lg n)$." },
          { title: "Overfør til T", lines: [
            { result: "T(n) = O(n\\lg n)", reason: "Siden $T(n) \\le S(n)$, er $T(n) = O(n\\lg n)$." }
          ]}
        ]}
        answer="$T(n) = O(n\lg n)$. Denne ulikheten gir ingen nedre grense."
        done="Ulikheten med $\le$ gir bare en øvre grense. Regulariteten må sjekkes, fordi tilfelle 3 krever den, og $\frac{3}{4} < 1$ oppfyller kravet."
      />
      <WorkedExample
        title="Nedre grense, $T(n) \ge 2\,T(n/3) + O(n)$"
        task="$T(n) \ge 2\,T(\frac{n}{3}) + O(n)$. Leddet $O(n)$ er kjøretid, så det er aldri negativt. Hva kan vi si om $T(n)$?"
        find="en nedre grense for $T(n)$."
        steps={[
          { title: "Tegn treet for den nedre grensen", lines: [
            { result: "2^i \\text{ kall på nivå } i", reason: "Hvert kall gir $2$ kall, og argumentet deles med $3$. Etter $i$ nivåer er det $2^i$ kall, med argument $\\frac{n}{3^i}$." },
            { result: "2^{\\log_3 n} = n^{\\log_3 2}", reason: "Bladene er der argumentet er $1$, altså $i = \\log_3 n$. Da er antall blader $2^{\\log_3 n} = n^{\\log_3 2}$." }
          ], answer: "$n^{\\log_3 2}$ blader." },
          { title: "Bruk at f ikke er negativ", lines: [
            { result: "T(n) \\ge n^{\\log_3 2}", reason: "Hvert blad koster minst $1$, og $f \\ge 0$. Da er summen minst antall blader." }
          ]}
        ]}
        answer="$T(n) = \Omega(n^{\log_3 2})$. Denne ulikheten gir ingen øvre grense."
        done="Oppgave 22 gir derfor to svar: $\Omega(n^{\log_3 2})$ fra denne ulikheten, og $O(n\lg n)$ fra den forrige. Vi kan ikke kombinere dem til $\Theta$."
      />
      <p>{rt("Eksamen 2026 oppgir $\\log_2 3 \\approx 1{,}5496$ som hint. Riktig verdi er $\\log_2 3 \\approx 1{,}585$. Svaret $\\Theta(n^{\\log_2 3})$ gjelder.")}</p>
      <ExamSection ids={["e26a-13", "e25d-15", "e24d-11", "e23d-3b", "e22d-7", "e17d-c"]} />
    </div>
  );
}
