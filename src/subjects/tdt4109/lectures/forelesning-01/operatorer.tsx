import type { ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeMedUtskrift } from "../shared/kode";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, forklaring: ReactNode) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, forklaring];

/** Boller fordelt i poser: de fulle posene er //, og bollene til overs er %. */
function Poser({ boller, plass }: { boller: number; plass: number }) {
  const fulle = Math.floor(boller / plass);
  const rest = boller % plass;
  const prikker = (n: number) => <span className="itgk-prikker">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;
  return (
    <figure className="itgk-grupper" role="img" aria-label={`${boller} boller gir ${fulle} fulle poser og ${rest} til overs`}>
      {Array.from({ length: fulle }, (_, i) => <span key={i}>{prikker(plass)}Pose {i + 1}</span>)}
      <span className="is-rest">{prikker(rest)}Til overs</span>
    </figure>
  );
}

// Tema 1.3: operatorene, og typen de gir.
export function TemaOperatorer() {
  return (
    <div className="itgk-tema">
      <p>Et regnetegn i Python kalles en <b>operator</b>. De tre første virker som du er vant til:</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Betydning"]} rader={[rad("9 + 4", "Pluss"), rad("9 - 4", "Minus"), rad("9 * 4", "Gange")]} />

      <h3>Deling gir alltid flyttall</h3>
      <Tabell kolonner={["Uttrykk", "Svar", ""]} rader={[rad("9 / 4", "Går ikke opp"), rad("8 / 4", "Går opp, men svaret er likevel float")]} />
      <p>Python velger float for all deling med <code>/</code>. Da slipper typen å avhenge av om akkurat disse tallene går opp i hverandre.</p>

      <h3>Hele grupper og rest</h3>
      <p>Du har 17 boller og poser med plass til 5. Hvor mange poser blir fulle, og hvor mange boller blir til overs?</p>
      <Poser boller={17} plass={5} />
      <Tabell kolonner={["Uttrykk", "Svar", "Betydning"]} rader={[
        rad("17 // 5", <><b>Heltallsdivisjon:</b> antall fulle poser</>),
        rad("17 % 5", <><b>Rest</b>, også kalt modulo: boller til overs</>),
      ]} />
      <p>De to hører sammen: 3 poser med 5 boller, pluss 2 til overs, er 17 boller.</p>
      <p>Er det for få boller til én pose, er alle til overs. Derfor er <code>3 // 5</code> lik <Svar uttrykk="3 // 5" />, og <code>3 % 5</code> lik <Svar uttrykk="3 % 5" />.</p>

      <h3>Potens</h3>
      <p>To gangetegn betyr «opphøyd i». <code>2 ** 3</code> er 2 · 2 · 2, som er <Svar uttrykk="2 ** 3" />.</p>

      <h3>Hvilken type får svaret?</h3>
      <p>Still to spørsmål når begge sidene er tall:</p>
      <ol>
        <li>Er operatoren <code>/</code>? Da er svaret float.</li>
        <li>Er minst ett av tallene float? Da er svaret float. Hvis ikke er det int.</li>
      </ol>
      <Tabell
        kolonner={["Operator", "To heltall", "Ett flyttall"]}
        rader={["+", "-", "*", "//", "%", "**", "/"].map(op => [<code>{op}</code>, ...[`6 ${op} 2`, `6 ${op} 2.0`].map(u => <><code>{u}</code> er <Svar uttrykk={u} /></>)])}
      />
      <p>Det finnes ett unntak: En negativ eksponent gir float også med to heltall. <code>2 ** -1</code> er en halv, altså <Svar uttrykk="2 ** -1" />.</p>
      <VanligFeil>Mange tror at <code>//</code> alltid gir int. <code>17.0 // 5</code> gir <Svar uttrykk="17.0 // 5" />. Svaret er et helt tall, men typen er float fordi 17.0 er float.</VanligFeil>

      <h3>Når er // og % nyttige?</h3>
      <p>En film varer i 200 minutter. Hvor mange hele timer er det, og hvor mange minutter kommer i tillegg?</p>
      <KodeMedUtskrift kode={PROGRAM.film} />
      <p>Filmen varer i 3 timer og 20 minutter. Samme idé løser flere oppgaver:</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Hva du får vite"]}
        rader={[
          rad("38 % 2", "Partall gir rest 0, oddetall gir rest 1"),
          rad("386 % 10", "Siste siffer i et positivt heltall"),
          rad("386 // 10", "Tallet uten siste siffer"),
          rad("6.25 % 1", "Desimaldelen av et positivt tall"),
        ]}
      />
      <Husk>Operatorene <code>/</code>, <code>//</code> og <code>%</code> gir alle kjørefeilen <code>ZeroDivisionError</code> når du deler på 0.</Husk>
      <VanligFeil>Skriver du <code>2 * * 3</code> eller <code>7 / / 2</code>, gir det syntaksfeil. <code>**</code> og <code>//</code> skrives uten mellomrom inni. Kopierer du et regnestykke fra et PDF-dokument, kan minustegnet være <code>−</code> i stedet for bindestrek <code>-</code>. Python godtar ikke det tegnet.</VanligFeil>

      <ProvSelv svar={<Tabell kolonner={["Uttrykk", "Svar", "Hvorfor"]} rader={[
        rad("23 // 4", "4 går 5 hele ganger opp i 23"), rad("23 % 4", "23 − 20 er 3"),
        rad("12 / 3", "Deling gir alltid float"), rad("3 % 8", "8 går 0 ganger opp i 3, så hele 3 blir til overs"),
      ]} />}>
        <p>Finn verdien og typen til <code>23 // 4</code>, <code>23 % 4</code>, <code>12 / 3</code> og <code>3 % 8</code>.</p>
      </ProvSelv>
      <LectureFold title="Negative tall med // og %" tag="Ikke pensum" ownTag>
        <p><code>//</code> runder alltid nedover på tallinjen. Derfor er <code>-7 // 2</code> lik <Svar uttrykk="-7 // 2" />, ikke −3. Resten er <Svar uttrykk="-7 % 2" />, fordi −4 · 2 + 1 er −7.</p>
      </LectureFold>
    </div>
  );
}
