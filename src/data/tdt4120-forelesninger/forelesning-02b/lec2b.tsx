// Migrert fra TDT4120-artifacten (27-lec2b.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { ExamSection, Why, rt } from "../shared/felles-komponenter";
import { SimReduction } from "./lec2b-reduksjon-sim";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 2b: Problemer og reduksjoner ----------
// Støttestoff i pensumheftet 2026 (læringsmål B6–B7). Reduksjoner brukes i forelesning 13 og 14.
// Kilder: lysark forelesn02b.pdf (tre deler: 1:3 Problemer, 2:3 Reduksjoner, 3:3 Dekomponering),
// pensumheftet (appendiks B.1), og øving 2b med spørsmål 9 (INDEPENDENT-SET → CLIQUE).

// Interaktiv: klassifiser et problem
export const IS_SORTED_LINES = ["for i = 1 to n − 1", "  if A[i] > A[i + 1]", "    return FALSE", "return TRUE"];

export const SORTS_LINES = ["for i = 1 to n − 1", "  if A[π[i]] > A[π[i + 1]]", "    return FALSE", "return TRUE"];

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

// Flytdiagram: bokser med piler. Under 600 px står boksene under hverandre, og pilene peker ned.
const FLYT_CSS = ".flyt{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:center;margin:12px 0}" +
  ".flyt .pil{font-size:18px;color:var(--muted)}" +
  "@media (max-width:600px){.flyt{flex-direction:column}.flyt .pil{transform:rotate(90deg);line-height:1}}";

function Flyt({ label, children }) {
  return (
    <div className="flyt" role="img" aria-label={label}>
      <style>{FLYT_CSS}</style>
      {children}
    </div>
  );
}
function Boks({ tittel, tekst, farge }) {
  return (
    <div style={{ border: "2px solid " + farge, borderRadius: 10, padding: "6px 10px", minWidth: 120, textAlign: "center", background: "var(--surface)" }}>
      <div style={{ fontWeight: 800, color: farge, fontSize: 13 }}>{tittel}</div>
      <div style={{ fontSize: 16, fontWeight: 800 }}>{tekst}</div>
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

export const LECTURE_ENTRY_2B = {
  no: "2b", title: "Problemer og reduksjoner (støttestoff)", themes: [
    {
      id: 1, title: "Problemtyper", C: function T2b1() {
        return (
          <div>
            <div className="rule"><b>Støttestoff, ikke direkte eksamenspensum.</b> {rt("Du må forstå søk-, beslutnings- og optimeringsproblemer (B6), og hva en reduksjon er (B7).")}</div>
            <Why>Et problem sier hva et riktig svar er. Før vi kan finne svaret, må vi vite hva vi leter etter.</Why>

            <h3>Fra problem til svar</h3>
            <FraProblemTilSvar />
            <div className="rule"><b>Problem:</b> {rt("alle oppgaver av denne typen.")} <b>Instans:</b> {rt("én konkret input.")} <b>Algoritme:</b> {rt("fremgangsmåten som gir riktig svar for hver instans.")}</div>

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
            <div className="rule"><b>Sammenheng:</b> {rt("beslutningsproblemet ligger i søkeproblemet. Finner vi en løsning, er svaret ja. Finner vi ingen, er svaret nei.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("å sjekke en løsning er ofte raskt. Å finne den er ofte vanskelig.")}</div>

            <h3>Eksempel: Is-Sorted og Sorts</h3>
            <PseudoBlock title="IS-SORTED(A, n)" lines={IS_SORTED_LINES} />
            <PseudoBlock title="SORTS(A, π, n)" lines={SORTS_LINES} />
            <div className="rule">{rt("Begge er lineære. Å finne permutasjonen π krever Ω(n lg n) i verste fall (forelesning 4).")}</div>

            <h3>Eksempel: CLIQUE</h3>
            <div className="rule"><b>Instans:</b> {rt("en urettet graf $G$ og et tall $k$.")} <b>Sertifikat:</b> {rt("$k$ noder som alle har kant til hverandre. Det er lett å sjekke.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("å verifisere en $k$-klikk er lett, men å finne en er svært vanskelig. Om det egentlig er en forskjell, er et åpent spørsmål.")}</div>

            <h3>Prøv selv</h3>
            <ProblemTypes />
            <ExamSection ids={["o2b-2", "o2b-3", "o2b-4"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Reduksjoner", C: function T2b2() {
        return (
          <div>
            <div className="rule"><b>Polynomisk tid:</b> {rt("kjøretid som $n^k$ for en fast $k$.")}</div>
            <div className="rule"><b>Definisjon:</b> {rt("$X \\leq_P Y$ betyr: vi kan oversette hver instans $x$ av $X$ til en instans $f(x)$ av $Y$ i polynomisk tid, slik at svaret for $x$ er ja hvis og bare hvis svaret for $f(x)$ er ja.")}</div>
            <Omforming />
            <div className="rule">{rt("Vi endrer ikke svaret, bare instansen. Derfor kan løseren for $Y$ gi svaret for $X$.")}</div>

            <h3>Eksempel: INDEPENDENT-SET → CLIQUE</h3>
            <SimReduction />
            <div className="rule"><b>Hva endres:</b> {rt("kantene. Hva beholdes: nodene og $k$.")}</div>
            <ExamSection ids={["o2b-9"]} />

            <h3>Retningen</h3>
            <Direction />
            <div className="rule"><b>Huskeregel:</b> {rt("for å vise at $P$ er vanskelig, reduser et kjent vanskelig problem $Q$ til $P$. For å vise at $P$ er lett, reduser $P$ til et kjent lett problem $Q$.")}</div>
            <ExamSection ids={["e25d-9", "e22d-14", "o2b-6"]} />

            <h3>Eksempel: Unique</h3>
            <PseudoBlock title="UNIQUE(A, n)" lines={["INSERTION-SORT(A, n)", "// TODO: Er naboverdier forskjellige?"]} />
            <div className="rule">{rt("Vi sorterer, og så må vi bare sjekke at naboene er forskjellige. Sjekken er den delen som står igjen.")}</div>
            <div className="rule"><b>Orakel:</b> {rt("løseren for $Y$. Vi antar at den finnes og svarer riktig. Vi bryr oss ikke om hvordan den virker.")}</div>

            <h3>Typer reduksjoner</h3>
            <table className="tab">
              <thead><tr><th>Type</th><th>Kall til løseren for Y</th><th>Hva som gjøres med svaret</th></tr></thead>
              <tbody>
                <tr><td><b className="c-blue">Turing</b></td><td>Så mange som trengs</td><td>Brukes fritt. Ingen krav til tid.</td></tr>
                <tr><td><b className="c-purple">Cook</b></td><td>Flere, i polynomisk tid</td><td>Brukes fritt, med polynomisk tid.</td></tr>
                <tr><td><b className="c-green">Karp</b></td><td>Ett kall</td><td>Svaret fra løseren er svaret for X.</td></tr>
                <tr><td><b className="c-teal">Levin</b></td><td>Ett kall</td><td>Løsningen for Y oversettes tilbake til en løsning for X.</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Forholdet:</b> {rt("Karp og Levin er spesialtilfeller av Cook, og Cook er en polynomisk Turing-reduksjon. En Karp-reduksjon er en Cook-reduksjon med ett kall. Karp brukes til å definere NP-kompletthet.")}</div>
            <ExamSection ids={["e24a-18", "o2b-7"]} />

            <h3>Reduksjoner og vanskegrad</h3>
            <PseudoBlock title="LØS-ENKELT-PROBLEM" lines={["enkel reduksjon", "// TODO: Fritt valg"]} />
            <PseudoBlock title="LØS-VANSKELIG-PROBLEM" lines={["enkel reduksjon", "// TODO: Alltid vanskelig!"]} />
            <div className="rule"><b>Lås og kiste:</b> {rt("å åpne kista reduseres til å åpne låsen. Hvis låsen er lett å åpne, er kista lett. Kista kan aldri være lettere å åpne enn låsen.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Dekomponering", C: function T2b3() {
        return (
          <div>
            <div className="rule"><b>Kjerneprinsippet:</b> {rt("bryt ned problemet så det kan løses trinn for trinn. Fokuser på ett representativt trinn.")}</div>

            <h3>Rekursjon og induksjon</h3>
            <ol className="plain">
              <li><b>Del opp</b> i mindre problemer.</li>
              <li><b>Induksjonshypotese:</b> anta at du kan løse de mindre problemene.</li>
              <li><b>Induksjonssteg:</b> lag en fullstendig løsning ut fra delløsningene.</li>
            </ol>
            <div className="warn"><b>Terminering:</b> {rt("rekursjonen må nå grunntilfellet.")}</div>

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
            <div className="rule"><b>Hvorfor virker det?</b> {rt("Det er samme prinsipp som induksjon: grunntilfellet er riktig, og hvert trinn er riktig gitt at forrige trinn er riktig.")}</div>

            <h3>Eksempel: Insertion-Sort</h3>
            <ol className="plain">
              <li><b className="c-blue">Dekomponer:</b> kutt av siste element. Delinstansen er resten.</li>
              <li><b className="c-purple">Løs delinstansen:</b> induksjonshypotesen sier at vi kan sortere resten.</li>
              <li><b className="c-green">Kombiner:</b> sett inn siste element på riktig plass.</li>
            </ol>
            <div className="rule"><b>Grunntilfelle:</b> ett element er alltid sortert.</div>

            <h3>Samme idé, motsatt fordeling</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Dekomponering</th><th>Kombinering</th></tr></thead>
              <tbody>
                <tr><td><b className="c-blue">Insertion-Sort</b></td><td className="c-green">Enkel: kutt av siste element</td><td className="c-red">Krevende: sett inn på riktig plass</td></tr>
                <tr><td><b className="c-purple">Sortering ved utvelgelse</b> (selection-sort)</td><td className="c-red">Krevende: finn det største elementet</td><td className="c-green">Enkel: sett det sist</td></tr>
              </tbody>
            </table>

            <h3>Løkkeinvarianter</h3>
            <div className="rule"><b>Samme som induksjon:</b> {rt("vis at invarianten holder før løkka, at løkka bevarer den, og at den gir svaret når løkka er ferdig.")}</div>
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
                <tr><td><b className="c-blue">Problem og instans</b></td><td>Problemet er hele familien av oppgaver. Instansen er én konkret input.</td></tr>
                <tr><td><b className="c-purple">Sertifikat</b></td><td>Løsningen vi sjekker i en verifikasjon</td></tr>
                <tr><td><b className="c-orange">Søk, beslutning, optimering, verifikasjon</b></td><td>De fire typene problemer</td></tr>
                <tr><td><b className="c-teal">X ≤P Y</b></td><td>X kan reduseres til Y i polynomisk tid</td></tr>
                <tr><td><b className="c-pink">Turing, Cook, Karp, Levin</b></td><td>Typer reduksjoner: generell, polynomisk, ett kall, og søk med tilbakeoversetting</td></tr>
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
              <li>Si hva som endres og hva som beholdes i en reduksjon, og hvorfor svaret er det samme.</li>
              <li>Forklare dekomponering og kombinering for Insertion-Sort.</li>
              <li>Forklare forskjellen mellom Karp og Cook.</li>
            </ul>
          </div>
        );
      }
    }
  ]
};
