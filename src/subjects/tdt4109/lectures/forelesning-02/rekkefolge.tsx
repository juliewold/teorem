import type { ReactNode } from "react";
import { Latex } from "../../../../components/common/MathText/Latex";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { Flervalg } from "../shared/aktiv";
import { EgetUttrykk, Utregning } from "../shared/utregning";

// Nivåene som vises i trappen. Den øverste regnes ut først.
const NIVAA: { nr: number; operator: string; merk: ReactNode }[] = [
  { nr: 1, operator: "( )", merk: "Innerste parentes først" },
  { nr: 2, operator: "**", merk: <>Potens, grupperes <b>fra høyre</b></> },
  { nr: 3, operator: "-x", merk: "Minustegn foran en verdi" },
  { nr: 4, operator: "* / // %", merk: <>Multiplikasjon, divisjon og rest. Fra venstre mot høyre</> },
  { nr: 5, operator: "+ -", merk: <>Addisjon og subtraksjon. Fra venstre mot høyre</> },
  { nr: 6, operator: "== != < > <= >=", merk: <>Sammenligning, se <span className="itgk-merk">forelesning 3</span></> },
];

function Trapp() {
  return (
    <ol className="itgk-trapp" aria-label="Rekkefølgen av operatorer, fra først til sist">
      {NIVAA.map(n => (
        <li key={n.nr} className={`itgk-trapp-steg is-niva-${n.nr}`}>
          <span className="itgk-trapp-nr">{n.nr}</span>
          <code>{n.operator}</code>
          <span className="itgk-trapp-merk">{n.merk}</span>
        </li>
      ))}
    </ol>
  );
}

// Tema 2.3: rekkefølgen i sammensatte uttrykk.
export function TemaRekkefolge() {
  return (
    <div className="itgk-tema">
      <p>Et <b>uttrykk</b> er noe Python kan regne ut til én verdi. Med flere operatorer regner Python ut én om gangen. Den understrekede delen regnes ut, og svaret settes inn på neste linje:</p>
      <Utregning uttrykk="2 + 3 * 4" />
      <p>Multiplikasjon (gange) går før addisjon (pluss), som i matematikk. Skriv det på samme måte når du regner for hånd: én operasjon på hver linje.</p>

      <h3>Parenteser går først</h3>
      <Utregning uttrykk="(2 + 3) * 4" />

      <h3>På samme nivå går du fra venstre</h3>
      <p>Multiplikasjon og divisjon er på samme nivå. Da går den som står lengst til venstre, først. Potens er et unntak. Den grupperes fra høyre, se under.</p>
      <Utregning uttrykk="12 / 2 * 3" />
      <VanligFeil>Mange regner ut <code>2 * 3</code> først, og får <code>12 / 6</code>, som er 2. Gange går ikke foran deling. Riktig er <code>12 / 2</code>, og så <code>6 * 3</code>.</VanligFeil>

      <h3>Hele rekkefølgen</h3>
      <p>Rekkefølgen er den samme for alle uttrykk. Gå fra toppen av trappen og nedover:</p>
      <Trapp />

      <h3>Potens går før minustegnet</h3>
      <Utregning uttrykk="-3 ** 2" />
      <p>Python regner ut <code>3 ** 2</code> og setter minus foran etterpå. Mener du «minus tre, opphøyd i to», må du skrive <code>(-3) ** 2</code>:</p>
      <Utregning uttrykk="(-3) ** 2" />

      <h3>Potens grupperes fra høyre</h3>
      <p>Når to potenser står etter hverandre, regnes den til høyre ut først. Det er et unntak fra regelen om å gå fra venstre.</p>
      <Utregning uttrykk="2 ** 3 ** 2" />
      <p>Her blir <code>3 ** 2</code> regnet ut først, altså 9, og så <code>2 ** 9</code>, som er 512. Med parenteser, <code>(2 ** 3) ** 2</code>, er svaret 64. Skriv parentesen når du mener den andre rekkefølgen.</p>

      <h3>Parenteser i parenteser</h3>
      <p>Innerste parentes regnes ut først. Så fortsetter Python utover:</p>
      <Utregning uttrykk="(6 + (5 - 2) // 3) * 4" />

      <h3>Alt sammen</h3>
      <Utregning uttrykk="20 - 2 * (1 + 3) ** 2 // 5" />

      <h3>Fra matematikk til Python</h3>
      <p>En brøkstrek samler det som står over og under den. Det samme gjør en hevet eksponent. I Python må du skrive den parentesen selv.</p>
      <Tabell
        kolonner={["Matematikk", "Python", "Hvorfor"]}
        rader={[
          [<Latex latex="\dfrac{3 + 5}{2}" display={false} />, <code>(3 + 5) / 2</code>, "Hele telleren skal deles"],
          [<Latex latex="\dfrac{12}{2 \cdot 3}" display={false} />, <code>12 / (2 * 3)</code>, "Hele nevneren hører sammen"],
          [<Latex latex="2^{1 + 3}" display={false} />, <code>2 ** (1 + 3)</code>, "Hele eksponenten hører sammen"],
          [<Latex latex="4[9 - (2 + 1)]" display={false} />, <code>4 * (9 - (2 + 1))</code>, "Klammene blir vanlige parenteser, og gangetegnet må skrives"],
        ]}
      />
      <Husk>Er du i tvil, setter du parentes. Det endrer ikke svaret når rekkefølgen allerede var riktig, og koden blir lettere å lese.</Husk>

      <h3>Prøv selv</h3>
      <Flervalg
        sporsmal="1. Hva blir svaret på 18 - 2 * 3 ** 2 / 6, og hvilken type har det?"
        valg={[
          { tekst: <code>15.0</code>, riktig: true, forklaring: <>Potensen først: <code>3 ** 2</code> er 9. Så ganger og deler fra venstre: <code>2 * 9</code> er 18, og <code>18 / 6</code> er 3.0. Til slutt <code>18 - 3.0</code>, som er 15.0.</> },
          { tekst: <code>15</code>, riktig: false, forklaring: <>Verdien er riktig, men typen ikke. Deling med <code>/</code> gir alltid float. Med <code>//</code> hadde svaret vært int.</> },
          { tekst: <code>24.0</code>, riktig: false, forklaring: <>Her er <code>18 - 2 * 3</code> regnet først. Det er ikke rekkefølgen i Python.</> },
          { tekst: <code>384.0</code>, riktig: false, forklaring: <>Her har alt blitt regnet fra venstre mot høyre. Gange og potens går før det.</> },
        ]}
      />

      <h3>Kontroller dine egne utregninger</h3>
      <p>Lag et uttrykk, regn det ut på papir, og skriv det inn her for å sammenligne.</p>
      <EgetUttrykk start="7 + 17 % 5 - 2" />
    </div>
  );
}
