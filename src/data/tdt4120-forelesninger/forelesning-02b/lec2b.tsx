// Migrert fra TDT4120-artifacten (27-lec2b.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { ExamSection, Why, rt } from "../shared/felles-komponenter";
import { SimReduction } from "./lec2b-reduksjon-sim";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { LECTURE3 } from "../forelesning-03/lec3-splitt-og-hersk";

// ---------- Forelesning 2b: Problemer og reduksjoner ----------
// Støttestoff i pensumheftet 2026 (læringsmål B6–B7). Reduksjoner brukes i forelesning 13 og 14.
// Kilder: lysark forelesn02b.pdf (160 sider, tre deler: 1:3 Problemer, 2:3 Reduksjoner, 3:3 Dekomponering),
// pensumheftet, lysark lf-2b, øving 2b med løsning.

// Interaktiv: klassifiser et problem
export const PT_ITEMS = [
  { q: "Gitt et delvis utfylt sudokubrett: finnes det en gyldig fullføring?", a: "Et beslutningsproblem", why: "Svaret er bare ja eller nei. Det sier ikke hvordan fullføringen ser ut." },
  { q: "Gitt et delvis utfylt sudokubrett: finn en gyldig fullføring hvis den finnes.", a: "Et søkeproblem", why: "Svaret er en løsning, altså selve fullføringen. Hvis den ikke finnes, er svaret ingenting." },
  { q: "Gitt en graf og to noder: finn den korteste veien mellom dem.", a: "Et optimeringsproblem", why: "Vi ser etter den beste løsningen blant mange, nemlig den med minst kostnad." },
  { q: "Gitt et sudokubrett og en påstått fullføring: er påstanden en gyldig løsning?", a: "Et verifikasjonsproblem", why: "Vi får et svar sammen med input, og sjekker det. Det er raskt å sjekke, selv om det kan være tungt å finne svaret." }
];
export const PT_OPTS = ["Et beslutningsproblem", "Et søkeproblem", "Et optimeringsproblem", "Et verifikasjonsproblem"];

export function ProblemTypes() {
  const [pick, setPick] = React.useState({});
  return (
    <div>
      {PT_ITEMS.map((it, k) => {
        const p = pick[k];
        return (
          <div key={k} className="card" style={{ margin: "10px 0" }}>
            <p><b>{it.q}</b></p>
            <div className="row">
              {PT_OPTS.map(o => (
                <button key={o} disabled={p !== undefined}
                  className={p === undefined ? "" : o === it.a ? "opt right" : o === p ? "opt wrong" : ""}
                  onClick={() => setPick({ ...pick, [k]: o })}>{o}</button>
              ))}
            </div>
            {p !== undefined && (
              <div className="msg" style={{ borderLeftColor: p === it.a ? "var(--green)" : "var(--red)" }}>
                <b className={p === it.a ? "c-green" : "c-red"}>{p === it.a ? "Riktig." : "Ikke riktig."}</b> {it.a}. {it.why}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Retningen: hva følger av X ≤ Y
export function Direction() {
  const rows = [
    { t: "Hvis Y er lett, er X lett.", ok: true, why: "Vi oversetter X til Y og løser Y raskt. Derfor er X lett." },
    { t: "Hvis X er vanskelig, er Y vanskelig.", ok: true, why: "Hvis Y var lett, ville X vært lett. Derfor er Y minst like vanskelig som X." },
    { t: "Hvis Y er vanskelig, er X vanskelig.", ok: false, why: "Å redusere til et vanskelig problem sier ingenting. Vi vet ikke om X er lett eller vanskelig." },
    { t: "Hvis X er lett, er Y lett.", ok: false, why: "Å redusere et lett problem til et vanskelig sier ingenting om Y." }
  ];
  const [open, setOpen] = React.useState({});
  return (
    <div>
      <p>{rt("Anta at $X \\leq_P Y$. Hvilke av disse påstandene følger?")}</p>
      {rows.map((r, k) => (
        <div key={k} className="row" style={{ margin: "8px 0", alignItems: "flex-start" }}>
          <button onClick={() => setOpen({ ...open, [k]: !open[k] })} style={{ textAlign: "left" }}>{r.t}</button>
          {open[k] && (
            <span className={r.ok ? "c-green" : "c-red"} style={{ fontWeight: 700 }}>
              {r.ok ? "Følger. " : "Følger ikke. "}<span style={{ color: "var(--fg)", fontWeight: 400 }}>{r.why}</span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export const LECTURE_ENTRY_2B = {
  no: "2b", title: "Problemer og reduksjoner (støttestoff)", themes: [
    {
      id: 1, title: "Problemtyper", C: function T2b1() {
        return (
          <div>
            <div className="rule"><div><b>Støttestoff, ikke direkte eksamenspensum.</b></div><div><b>Må forstå:</b> {rt("forskjellen på søke-, beslutnings- og optimeringsproblemer (B6), og hva en reduksjon er (B7).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("detaljene i Turing- og Levin-reduksjoner. Reduksjoner brukes i forelesning 13 og 14.")}</div></div>
            <Why>Et problem er bare en beskrivelse av hva som er en riktig løsning. Vi må vite hva vi skal finne før vi kan finne det.</Why>

            <h3>Spesifikt og generelt problem</h3>
            <div className="rule"><b>Spesifikt problem:</b> {rt("en beskrivelse av akseptable løsninger.")}</div>
            <div className="rule"><b>Generelt problem:</b> {rt("en familie av spesifikke problemer. Sortering er et generelt problem. Å sortere ⟨5, 2, 4, 6, 1, 3⟩ er én instans.")}</div>
            <div className="rule"><b>Relasjon:</b> {rt("problemet er en relasjon $R$ mellom input $I$ og output $O$. $R$ sier hvilke outputs som er riktige for hvilke input. Noen input har ingen løsning. Vi kan se på dem som ugyldige.")}</div>

            <h3>Fire typer</h3>
            <table className="tab">
              <thead><tr><th>Type</th><th>Spørsmål</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td><b className="c-blue">Beslutning</b></td><td>Har den en løsning? Svaret er ja eller nei.</td><td>Har denne grafen en Hamilton-sykel?</td></tr>
                <tr><td><b className="c-purple">Søk</b></td><td>Finn en løsning.</td><td>Finn en Hamilton-sykel i denne grafen.</td></tr>
                <tr><td><b className="c-orange">Optimering</b></td><td>Finn den beste løsningen.</td><td>Finn den korteste veien mellom to noder.</td></tr>
                <tr><td><b className="c-green">Verifikasjon</b></td><td>Sjekk en gitt løsning (et sertifikat).</td><td>Er ⟨3, 6, 9⟩ en sortert utgave av ⟨6, 3, 9⟩?</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Sammenheng:</b> beslutningsproblemet er implisitt i søkeproblemet. Finner vi en løsning, er svaret ja. Finner vi ingen, er svaret nei.</div>
            <div className="rule"><b>Verifisere:</b> {rt("å sjekke en gitt $y$ kan være enklere enn å finne en $y$.")}</div>

            <h3>Eksempel: Is-Sorted og Sorts</h3>
            <div className="rule"><b>Is-Sorted(A, n):</b> {rt("sjekk at $A[i] \\leq A[i+1]$ for alle $i$. Det tar $\\Theta(n)$.")}</div>
            <div className="rule"><b>Sorts(A, π, n):</b> {rt("gitt en permutasjon $\\pi$, sjekk at $A[\\pi[i]] \\leq A[\\pi[i+1]]$. Det er lineært. Men å finne $\\omega$ tar $\\Omega(n \\lg n)$ i verste tilfelle (mer i forelesning 4).")}</div>
            <PseudoBlock title="IS-SORTED(A, n)" lines={["for i = 1 to n − 1", "  if A[i] > A[i + 1]", "    return FALSE", "return TRUE"]} />
            <PseudoBlock title="SORTS(A, π, n)" lines={["for i = 1 to n − 1", "  if A[π[i]] > A[π[i + 1]]", "    return FALSE", "return TRUE"]} />

            <h3>Eksempel: CLIQUE</h3>
            <div className="rule"><b>Instans:</b> {rt("en urettet graf $G$ og et tall $k$.")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("en mengde av $k$ noder som alle er nabo med hverandre. Det er lett å sjekke.")}</div>
            <div className="rule"><b>Søk, beslutning:</b> {rt("å finne en slik mengde er svært vanskelig. Et beslutningsproblem svarer «nei» når søkeproblemet ikke finner noen.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("det er lett å verifisere en $k$-klikk, men å finne en er svært vanskelig. Om det egentlig er en forskjell, er et åpent spørsmål.")}</div>

            <h3>Prøv selv</h3>
            <ProblemTypes />
            <div className="rule"><b>Huskeregel:</b> å sjekke en løsning er ofte raskt. Å finne den er ofte vanskelig.</div>
            <ExamSection ids={["o2b-2", "o2b-3", "o2b-4"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Reduksjoner", C: function T2b2() {
        return (
          <div>
            <div className="rule"><b>Polynomisk tid:</b> {rt("en kjøretid som $n^k$ for en fast $k$. Det er ikke eksponentielt, så det vokser ikke for raskt.")}</div>
            <div className="rule"><b>Definisjon:</b> {rt("$X \\leq_P Y$ betyr at det finnes en funksjon $f$ som kjører i polynomisk tid, slik at $x \\in X$ hvis og bare hvis $f(x) \\in Y$. Oversett $x$ til $f(x)$, løs $Y$, og bruk svaret for $X$.")}</div>
            <SimReduction />
            <ExamSection ids={["o2b-9"]} />

            <h3>Eksempel: Unique</h3>
            <PseudoBlock title="UNIQUE(A, n)" lines={["INSERTION-SORT(A, n)", "// TODO: Er naboverdier forskjellige?"]} />
            <div className="rule">{rt("Vi vil sjekke om alle elementene i $A$ er forskjellige. Vi reduserer til å sortere med Insertion-Sort, og så sjekker vi at naboene er forskjellige.")}</div>
            <PseudoBlock title="SOLVE-X(args)" lines={["do some work to reduce to Y", "// TODO: Solve problem Y"]} />
            <div className="rule"><b>Orakel:</b> {rt("løseren for problemet $Y$. Vi antar at den finnes, og at den svarer riktig. Vi bryr oss ikke om hvordan den virker inne i seg.")}</div>

            <div className="rule"><b>Gitt X ≤P Y:</b> {rt("$Y$ lett gir $X$ lett. $X$ vanskelig gir $Y$ vanskelig.")} De andre retningene følger ikke.</div>
            <h3>Prøv selv</h3>
            <Direction />
            <div className="rule"><b>Huskeregel:</b> for å vise at P er vanskelig, reduser et kjent vanskelig problem Q til P. For å vise at P er lett, reduser P til et kjent lett problem Q.</div>
            <ExamSection ids={["e25d-9", "e22d-14", "o2b-6"]} />

            <h3>Typer reduksjoner</h3>
            <p><b>Løseren</b> er en algoritme som løser problemet Y. Reduksjonen kaller den.</p>
            <table className="tab">
              <thead><tr><th>Type</th><th>Hva den gjør</th><th>Kall til løseren</th></tr></thead>
              <tbody>
                <tr><td><b className="c-blue">Karp</b></td><td>Oversetter x til f(x) og returnerer svaret for f(x).</td><td>Ett kall</td></tr>
                <tr><td><b className="c-purple">Cook (Turing)</b></td><td>Kan kalle løseren flere ganger, og bruke svarene videre.</td><td>Flere kall</td></tr>
                <tr><td><b className="c-teal">Levin</b></td><td>Brukes for søkeproblemer, der også løsningene må oversettes tilbake.</td><td>Ett kall, og svaret oversettes tilbake</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> en Karp-reduksjon er en Cook-reduksjon med ett kall.</div>
            <ExamSection ids={["e24a-18", "o2b-7"]} />

            <h3>Reduksjoner og vanskegrad</h3>
            <PseudoBlock title="TUNGVINT" lines={["transformer instansen", "// TODO: Noe vanskelig"]} />
            <PseudoBlock title="LETTVINT" lines={["transformer instansen", "// TODO: Noe enkelt"]} />
            <PseudoBlock title="LØS-ENKELT-PROBLEM" lines={["enkel reduksjon", "// TODO: Fritt valg"]} />
            <PseudoBlock title="LØS-VANSKELIG-PROBLEM" lines={["enkel reduksjon", "// TODO: Alltid vanskelig!"]} />
            <div className="rule"><b>Lås og kiste:</b> å åpne kista reduseres til å åpne låsen. Hvis låsen er lett å åpne, er kista lett å åpne. Kista kan aldri være lettere å åpne enn låsen.</div>
            <div className="rule"><b>Poenget:</b> {rt("man kan redusere til flere ulike problemer. Hvis ett av dem er enkelt, har vi funnet en løsning. Hvis vi vet at det vi reduserer fra ikke har en løsning, har ingen av dem vi reduserer til en løsning.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Dekomponering", C: function T2b3() {
        return (
          <div>
            <div className="rule"><b>Kjerneprinsippet:</b> bryt ned problemet så det kan løses trinn for trinn. Fokuser på ett representativt trinn.</div>

            <h3>Rekursjon og induksjon</h3>
            <div className="rule"><b>Rekursjon:</b> en rekursiv prosedyre kaller seg selv, eller bruker seg selv som subrutine.</div>
            <ol className="plain">
              <li><b>Del opp</b> i mindre problemer.</li>
              <li><b>Induksjonshypotese:</b> anta at du kan løse de mindre problemene.</li>
              <li><b>Induksjonssteg:</b> lag en fullstendig løsning ut fra delløsningene.</li>
            </ol>
            <div className="warn"><b>Terminering:</b> vi må også sørge for at rekursjonen stopper, altså at vi når grunntilfellet.</div>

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
            <div className="rule"><b>Hvorfor virker det?</b> {rt("Det er samme prinsipp som induksjon: grunntilfellet er riktig, dekomponeringen er riktig, og kombinasjonen er riktig. Da er alle svarene riktige.")}</div>

            <h3>Eksempel: Insertion-Sort som dekomponering</h3>
            <ol className="plain">
              <li><b className="c-blue">Dekomponer:</b> kutt av siste element. Delinstansen er resten av tabellen.</li>
              <li><b className="c-purple">Løs delinstansen:</b> induksjonshypotesen sier at vi kan sortere resten.</li>
              <li><b className="c-green">Kombiner:</b> sett inn siste element på riktig plass.</li>
            </ol>
            <div className="rule"><b>Grunntilfelle:</b> ett element er alltid sortert.</div>
            <div className="rule"><b>Merk:</b> dekomponeringen her er veldig enkel. Alt arbeidet ligger i kombineringen.</div>

            <h3>Samme idé, motsatt fordeling</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Dekomponering</th><th>Kombinering</th></tr></thead>
              <tbody>
                <tr><td><b className="c-blue">Insertion-Sort</b></td><td className="c-green">Enkel: kutt av siste element</td><td className="c-red">Krevende: sett inn riktig plass</td></tr>
                <tr><td><b className="c-purple">Sortering ved utvelgelse</b> (selection-sort)</td><td className="c-red">Krevende: finn det største elementet</td><td className="c-green">Enkel: sett det sist</td></tr>
              </tbody>
            </table>

            <h3>Løkkeinvarianter</h3>
            <div className="rule"><b>Samme som induksjon:</b> {rt("vis at invarianten holder før løkka (grunntilfellet), at løkka bevarer den (induksjonssteget), og at den gir svaret når løkka er ferdig.")}</div>
          </div>
        );
      }
    },
    { id: 4, title: "Øving 2b", C: function T2b5() {
        return (
          <div>
            <Why>Øvingen trener problemtyper og reduksjoner. Oppgavene med Python-kode og spillet Nim er utenfor pensum, og er ikke med her.</Why>
            <ExamSection ids={["o2b-2", "o2b-3", "o2b-4", "o2b-6", "o2b-7", "o2b-9"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Eksamensrepetisjon", C: function T2b4() {
        return (
          <div>
            <Why>Her er det viktigste fra forelesningen, på ett sted.</Why>

            <h3>Begrepene</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Betydning</th></tr></thead>
              <tbody>
                <tr><td><b className="c-blue">Instans</b></td><td>Ett konkret input til et generelt problem</td></tr>
                <tr><td><b className="c-purple">Sertifikat</b></td><td>Løsningen vi sjekker i en verifikasjon</td></tr>
                <tr><td><b className="c-orange">Søk, beslutning, optimering, verifikasjon</b></td><td>De fire typene problemer</td></tr>
                <tr><td><b className="c-teal">X ≤P Y</b></td><td>X kan reduseres til Y i polynomisk tid</td></tr>
                <tr><td><b className="c-pink">Karp, Cook, Levin</b></td><td>Typer reduksjoner: ett kall, flere kall, og søk med tilbakeoversetting</td></tr>
                <tr><td><b className="c-green">Dekomponering</b></td><td>Løs delinstanser, og kombiner delsvarene</td></tr>
              </tbody>
            </table>

            <h3>Vanlige feil</h3>
            <ul className="plain">
              <li>Å sjekke en løsning er ikke det samme som å finne den.</li>
              <li>Å redusere til et vanskelig problem sier ingenting om hvor vanskelig det første problemet er.</li>
              <li>Retningen i en reduksjon er viktig. Sjekk hva som er kjent, og hva som skal vises.</li>
            </ul>

            <h3>Du må kunne gjøre dette selv</h3>
            <ul className="plain">
              <li>Avgjøre om et problem er søk, beslutning, optimering eller verifikasjon.</li>
              <li>Velge riktig retning for en reduksjon.</li>
              <li>Forklare dekomponering og kombinering for Insertion-Sort.</li>
              <li>Forklare forskjellen mellom Karp og Cook.</li>
            </ul>
          </div>
        );
      }
    }
  ]
};
export const LECTURE_ENTRY_3 = LECTURE3;

