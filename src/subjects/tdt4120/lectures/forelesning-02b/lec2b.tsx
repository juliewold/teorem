// Se docs/fag/tdt4120-forelesninger.md.
import { useState, type ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { PseudoBlock } from "../shared/felles-komponenter";
import { SimReduction } from "./lec2b-reduksjon-sim";

// ---------- Forelesning 2b: Problemer og reduksjoner ----------
// Støttestoff i pensumheftet 2026 (læringsmål B6–B7). Reduksjoner brukes i forelesning 13 og 14.
// Kilder: lysark forelesn02b.pdf (tre deler: 1:3 Problemer, 2:3 Reduksjoner, 3:3 Dekomponering),
// pensumheftet (appendiks B.1), og øving 2b med spørsmål 9 (INDEPENDENT-SET → CLIQUE).

export const IS_SORTED_LINES = ["for i = 1 to n − 1", "  if A[i] > A[i + 1]", "    return FALSE", "return TRUE"];

export const SORTS_LINES = ["for i = 1 to n − 1", "  if A[π[i]] > A[π[i + 1]]", "    return FALSE", "return TRUE"];

const PROBLEM_TYPES = ["Et beslutningsproblem", "Et søkeproblem", "Et optimeringsproblem", "Et verifikasjonsproblem"];
const TYPE_QUESTIONS = [
  { question: "Gitt et delvis utfylt sudokubrett: finnes det en gyldig fullføring?", answer: "Et beslutningsproblem", why: "Svaret er bare ja eller nei. Det sier ikke hvordan fullføringen ser ut." },
  { question: "Gitt et delvis utfylt sudokubrett: finn en gyldig fullføring hvis den finnes.", answer: "Et søkeproblem", why: "Svaret er en løsning, altså selve fullføringen. Hvis den ikke finnes, er svaret ingenting." },
  { question: "Gitt en graf og to noder: finn den korteste veien mellom dem.", answer: "Et optimeringsproblem", why: "Vi ser etter den beste løsningen blant mange, nemlig den med minst kostnad." },
  { question: "Gitt et sudokubrett og en påstått fullføring: er påstanden en gyldig løsning?", answer: "Et verifikasjonsproblem", why: "Vi får et svar sammen med input, og sjekker det. Det er raskt å sjekke, selv om det kan være tungt å finne svaret." },
];

// Studenten velger problemtype for hvert spørsmål. Svaret vises etterpå.
function ProblemTypeQuestions() {
  const [picked, setPicked] = useState<Record<number, string>>({});
  return TYPE_QUESTIONS.map(({ question, answer, why }, k) => {
    const choice = picked[k];
    return (
      <div key={question}>
        <p><b>{k + 1}. {question}</b></p>
        <div className="row">
          {PROBLEM_TYPES.map(type => (
            <button key={type} disabled={choice !== undefined}
              className={choice === undefined ? "" : type === answer ? "opt right" : type === choice ? "opt wrong" : ""}
              onClick={() => setPicked({ ...picked, [k]: type })}>{type}</button>
          ))}
        </div>
        {choice !== undefined && (
          <div role="status">
            <div className={"verdict " + (choice === answer ? "ok" : "bad")}>{choice === answer ? "Riktig!" : "Ikke riktig."}</div>
            <p>{answer}. {why}</p>
          </div>
        )}
      </div>
    );
  });
}

// Retningen: hva følger av X ≤ Y
const DIRECTION_CLAIMS = [
  { claim: "Hvis Y er lett, er X lett.", follows: true, why: "Vi oversetter X til Y og løser Y raskt. Derfor er X lett." },
  { claim: "Hvis X er vanskelig, er Y vanskelig.", follows: true, why: "Hvis Y var lett, ville X vært lett. Derfor er Y minst like vanskelig som X." },
  { claim: "Hvis Y er vanskelig, er X vanskelig.", follows: false, why: "Å redusere til et vanskelig problem sier ingenting. Vi vet ikke om X er lett eller vanskelig." },
  { claim: "Hvis X er lett, er Y lett.", follows: false, why: "Å redusere et lett problem til et vanskelig sier ingenting om Y." },
];

// Flytdiagram: bokser med piler. Under 600 px står boksene under hverandre, og pilene peker ned.
const FLYT_CSS = ".flyt{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:center;margin:12px 0}" +
  ".flyt .pil{font-size:18px;color:var(--muted)}" +
  "@media (max-width:600px){.flyt{flex-direction:column}.flyt .pil{transform:rotate(90deg);line-height:1}}";

function Flyt({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flyt" role="img" aria-label={label}>
      <style>{FLYT_CSS}</style>
      {children}
    </div>
  );
}
function Boks({ tittel, tekst, farge }: { tittel: string; tekst: string; farge: string }) {
  return (
    <div style={{ border: "2px solid " + farge, borderRadius: 10, padding: "6px 10px", minWidth: 120, textAlign: "center", background: "var(--surface)" }}>
      <div style={{ fontWeight: 600, color: farge, fontSize: 13 }}>{tittel}</div>
      <div style={{ fontSize: 16, fontWeight: 600 }}>{tekst}</div>
    </div>
  );
}
const Pil = () => <span aria-hidden="true" className="pil">→</span>;

// Figur: fra problem til svar. Én konkret instans går gjennom algoritmen.
function FraProblemTilSvar() {
  return (
    <Flyt label="Fra problem til svar: problemet, instansen, algoritmen og svaret">
      <Boks tittel="Problem" tekst="Sorter tall" farge="var(--blue)" />
      <Pil />
      <Boks tittel="Instans" tekst="⟨5, 2, 4⟩" farge="var(--blue)" />
      <Pil />
      <Boks tittel="Algoritme" tekst="Insertion-Sort" farge="var(--purple)" />
      <Pil />
      <Boks tittel="Svar" tekst="⟨2, 4, 5⟩" farge="var(--green)" />
    </Flyt>
  );
}

// Figur: én instans omformes til en instans av et annet problem, og svaret kommer tilbake.
function Omforming() {
  return (
    <Flyt label="Reduksjon: instansen omformes, løseren svarer, og svaret gjelder for den opprinnelige instansen">
      <Boks tittel="Instans x i X" tekst="G, k = 2" farge="var(--blue)" />
      <Pil />
      <Boks tittel="Reduksjon f" tekst="polynomisk" farge="var(--muted)" />
      <Pil />
      <Boks tittel="Instans f(x) i Y" tekst="G′, k = 2" farge="var(--purple)" />
      <Pil />
      <Boks tittel="Løser for Y" tekst="ja / nei" farge="var(--green)" />
      <Pil />
      <Boks tittel="Svar for x" tekst="samme svar" farge="var(--green)" />
    </Flyt>
  );
}

function ProblemKinds() {
  return (
    <div>
      <p><b>Støttestoff, ikke direkte eksamenspensum.</b> Du må forstå søk-, beslutnings- og optimeringsproblemer (B6), og hva en reduksjon er (B7).</p>
      <p>Et problem sier hva et riktig svar er. Før vi kan finne svaret, må vi vite hva vi leter etter.</p>

      <h3>Fra problem til svar</h3>
      <FraProblemTilSvar />
      <ul className="plain">
        <li><b>Problem:</b> alle oppgaver av denne typen.</li>
        <li><b>Instans:</b> én konkret input.</li>
        <li><b>Algoritme:</b> fremgangsmåten som gir riktig svar for hver instans.</li>
      </ul>

      <h3>Fire typer</h3>
      <LessonTable label="De fire typene problemer" rowNames columns={["Type", "Spørsmål", "Eksempel"]} rows={[
        ["Beslutning", "Har den en løsning? Svaret er ja eller nei.", "Har denne grafen en Hamilton-sykel?"],
        ["Søk", "Finn en løsning.", "Finn en Hamilton-sykel i denne grafen."],
        ["Optimering", "Finn den beste løsningen.", "Finn den korteste veien mellom to noder."],
        ["Verifikasjon", "Sjekk en gitt løsning (et sertifikat).", "Er ⟨3, 6, 9⟩ en sortert utgave av ⟨6, 3, 9⟩?"],
      ]} />
      <p><b>Sammenheng:</b> Beslutningsproblemet ligger i søkeproblemet. Finner vi en løsning, er svaret ja. Finner vi ingen, er svaret nei.</p>
      <Reminder>Å sjekke en løsning er ofte raskt. Å finne den er ofte vanskelig.</Reminder>

      <h3>Eksempel: Is-Sorted og Sorts</h3>
      <PseudoBlock title="IS-SORTED(A, n)" lines={IS_SORTED_LINES} />
      <PseudoBlock title="SORTS(A, π, n)" lines={SORTS_LINES} />
      <p>{rt("Begge er lineære. Å finne permutasjonen $\\pi$ krever $\\Omega(n \\lg n)$ i verste fall (forelesning 4).")}</p>

      <h3>Eksempel: CLIQUE</h3>
      <p><b>Instans:</b> {rt("En urettet graf $G$ og et tall $k$.")}</p>
      <p><b>Sertifikat:</b> {rt("$k$ noder som alle har kant til hverandre. Det er lett å sjekke.")}</p>
      <CommonMistake>{"Blande det å sjekke og det å finne. Å verifisere en $k$-klikk er lett, men å finne en er svært vanskelig. Om det egentlig er en forskjell, er et åpent spørsmål."}</CommonMistake>

      <h3>Prøv selv</h3>
      <ProblemTypeQuestions />
      <ExamSection ids={["o2b-2", "o2b-3", "o2b-4"]} title="Øving 2b" />
    </div>
  );
}

function Reductions() {
  return (
    <div>
      <LessonDefinitions definitions={[
        { term: "Polynomisk tid", text: "Kjøretid som $n^k$ for en fast $k$." },
        { term: "Reduksjon, $X \\leq_P Y$", text: "Vi kan oversette hver instans $x$ av $X$ til en instans $f(x)$ av $Y$ i polynomisk tid, slik at svaret for $x$ er ja hvis og bare hvis svaret for $f(x)$ er ja." },
      ]} />
      <Omforming />
      <p>{rt("Vi endrer ikke svaret, bare instansen. Derfor kan løseren for $Y$ gi svaret for $X$.")}</p>

      <h3>Eksempel: INDEPENDENT-SET → CLIQUE</h3>
      <SimReduction />
      <p><b>Hva endres:</b> kantene. <b>Hva beholdes:</b> nodene og {rt("$k$")}.</p>
      <ExamSection ids={["o2b-9"]} title="Øving 2b" />

      <h3>Retningen</h3>
      <p>{rt("Anta at $X \\leq_P Y$. Hvilke av disse påstandene følger?")}</p>
      {DIRECTION_CLAIMS.map(({ claim, follows, why }) => (
        <LectureFold key={claim} title={claim}><p><b>{follows ? "Følger." : "Følger ikke."}</b> {why}</p></LectureFold>
      ))}
      <Reminder>{"For å vise at $P$ er vanskelig, reduser et kjent vanskelig problem $Q$ til $P$. For å vise at $P$ er lett, reduser $P$ til et kjent lett problem $Q$."}</Reminder>
      <ExamSection ids={["e25d-9", "e22d-14", "o2b-6"]} />

      <h3>Eksempel: Unique</h3>
      <PseudoBlock title="UNIQUE(A, n)" lines={["INSERTION-SORT(A, n)", "// TODO: Er naboverdier forskjellige?"]} />
      <p>Vi sorterer, og så må vi bare sjekke at naboene er forskjellige. Sjekken er den delen som står igjen.</p>
      <p><b>Orakel:</b> {rt("Løseren for $Y$. Vi antar at den finnes og svarer riktig. Vi bryr oss ikke om hvordan den virker.")}</p>

      <h3>Typer reduksjoner</h3>
      <LessonTable label="Typer reduksjoner" rowNames columns={["Type", "Kall til løseren for Y", "Hva som gjøres med svaret"]} rows={[
        ["Turing", "Så mange som trengs", "Brukes fritt. Ingen krav til tid."],
        ["Cook", "Flere, i polynomisk tid", "Brukes fritt, med polynomisk tid."],
        ["Karp", "Ett kall", "Svaret fra løseren er svaret for X."],
        ["Levin", "Ett kall", "Løsningen for Y oversettes tilbake til en løsning for X."],
      ]} />
      <p><b>Forholdet:</b> Karp og Levin er spesialtilfeller av Cook, og Cook er en polynomisk Turing-reduksjon. En Karp-reduksjon er en Cook-reduksjon med ett kall. Karp brukes til å definere NP-kompletthet.</p>
      <ExamSection ids={["e24a-18", "o2b-7"]} />

      <h3>Reduksjoner og vanskegrad</h3>
      <PseudoBlock title="LØS-ENKELT-PROBLEM" lines={["enkel reduksjon", "// TODO: Fritt valg"]} />
      <PseudoBlock title="LØS-VANSKELIG-PROBLEM" lines={["enkel reduksjon", "// TODO: Alltid vanskelig!"]} />
      <p><b>Lås og kiste:</b> Å åpne kista reduseres til å åpne låsen. Hvis låsen er lett å åpne, er kista lett. Kista kan ikke være vanskeligere å åpne enn låsen, for låsen er én vei inn. Den kan være lettere, hvis det finnes en annen vei.</p>
    </div>
  );
}

function Decomposition() {
  return (
    <div>
      <p><b>Kjerneprinsippet:</b> Bryt ned problemet så det kan løses trinn for trinn. Fokuser på ett representativt trinn.</p>

      <h3>Rekursjon og induksjon</h3>
      <ol className="plain">
        <li><b>Del opp</b> i mindre problemer.</li>
        <li><b>Induksjonshypotese:</b> anta at du kan løse de mindre problemene.</li>
        <li><b>Induksjonssteg:</b> lag en fullstendig løsning ut fra delløsningene.</li>
      </ol>
      <Reminder>Rekursjonen må nå grunntilfellet, ellers terminerer den ikke.</Reminder>

      <h3>Skjemaet</h3>
      <div aria-label="Dekomponering og kombinasjon" style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "8px 10px", alignItems: "center", maxWidth: 460, margin: "12px auto", textAlign: "center" }}>
        <b className="c-blue">instans</b>
        <span className="muted">- - - - - - - - - →</span>
        <b className="c-green">svar</b>
        <span className="c-orange">dekomp. ↓</span>
        <span />
        <span className="c-orange">↑ komb.</span>
        <b>delinstans</b>
        <span className="c-purple">antatt delløsning →</span>
        <b>delsvar</b>
      </div>
      <p><b>Hvorfor virker det?</b> Det er samme prinsipp som induksjon: grunntilfellet er riktig, og hvert trinn er riktig gitt at forrige trinn er riktig.</p>

      <h3>Eksempel: Insertion-Sort</h3>
      <ol className="plain">
        <li><b>Dekomponer:</b> kutt av siste element. Delinstansen er resten.</li>
        <li><b>Løs delinstansen:</b> induksjonshypotesen sier at vi kan sortere resten.</li>
        <li><b>Kombiner:</b> sett inn siste element på riktig plass.</li>
      </ol>
      <p><b>Grunntilfelle:</b> Ett element er alltid sortert.</p>

      <h3>Samme idé, motsatt fordeling</h3>
      <LessonTable label="Dekomponering og kombinering i to sorteringsalgoritmer" rowNames columns={["Algoritme", "Dekomponering", "Kombinering"]} rows={[
        ["Insertion-Sort", "Enkel: kutt av siste element", "Krevende: sett inn på riktig plass"],
        ["Sortering ved utvelgelse (selection-sort)", "Krevende: finn det største elementet", "Enkel: sett det sist"],
      ]} />

      <h3>Løkkeinvarianter</h3>
      <p><b>Samme som induksjon:</b> Vis at invarianten holder før løkka, at løkka bevarer den, og at den gir svaret når løkka er ferdig.</p>
    </div>
  );
}

function Exercise2b() {
  return (
    <div>
      <p>Øvingen trener problemtyper og reduksjoner. Oppgavene med Python-kode og spillet Nim er utenfor pensum, og er ikke med her.</p>
      <ExamSection ids={["o2b-2", "o2b-3", "o2b-4", "o2b-6", "o2b-7", "o2b-9"]} title="Øving 2b" />
    </div>
  );
}

function Review() {
  return (
    <div>
      <p>Her er det viktigste fra forelesningen, på ett sted.</p>

      <h3>Begrepene</h3>
      <LessonTable label="Begreper" rowNames columns={["Begrep", "Betydning"]} rows={[
        ["Problem og instans", "Problemet er hele familien av oppgaver. Instansen er én konkret input."],
        ["Sertifikat", "Løsningen vi sjekker i en verifikasjon"],
        ["Søk, beslutning, optimering, verifikasjon", "De fire typene problemer"],
        ["$X \\leq_P Y$", "X kan reduseres til Y i polynomisk tid"],
        ["Turing, Cook, Karp, Levin", "Typer reduksjoner: generell, polynomisk, ett kall, og søk med tilbakeoversetting"],
        ["Dekomponering", "Løs delinstanser, og kombiner delsvarene"],
      ]} />

      <CommonMistake several>
        <ul>
          <li>Blande det å sjekke en løsning og det å finne den.</li>
          <li>Tro at en reduksjon til et vanskelig problem viser at det første problemet er vanskelig. Den sier ingenting om det.</li>
          <li>Snu retningen i en reduksjon. Sjekk hva som er kjent, og hva som skal vises.</li>
        </ul>
      </CommonMistake>

      <h3>Du må kunne gjøre dette selv</h3>
      <ul className="plain">
        <li>Avgjøre om et problem er søk, beslutning, optimering eller verifikasjon.</li>
        <li>Velge riktig retning for en reduksjon.</li>
        <li>Si hva som endres og hva som beholdes i en reduksjon, og hvorfor svaret er det samme.</li>
        <li>Forklare dekomponering og kombinering for Insertion-Sort.</li>
        <li>Forklare forskjellen mellom Karp og Cook.</li>
      </ul>
    </div>
  );
}

export const LECTURE_ENTRY_2B = {
  no: "2b", title: "Problemer og reduksjoner (støttestoff)", themes: [
    { id: 1, title: "Problemtyper", C: ProblemKinds },
    { id: 2, title: "Reduksjoner", C: Reductions },
    { id: 3, title: "Dekomponering", C: Decomposition },
    { id: 4, title: "Øving 2b", C: Exercise2b },
    { id: 5, title: "Eksamensrepetisjon", C: Review },
  ]
};
