import type { ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeMedUtskrift } from "../shared/kode";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { Flervalg, Forutsi, Klassifisering } from "../shared/aktiv";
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
      {Array.from({ length: fulle }, (_, i) => <span key={i} className="is-pose">{prikker(plass)}Pose {i + 1}</span>)}
      <span className="is-rest">{prikker(rest)}Til overs</span>
    </figure>
  );
}

// Tema 1.3: operatorene, og typen de gir.
export function TemaOperatorer() {
  return (
    <div className="itgk-tema">
      <p>Et regnetegn i Python kalles en <b>operator</b>. De tre første virker som du er vant til:</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Betydning"]} rader={[rad("9 + 4", "Addisjon (pluss)"), rad("9 - 4", "Subtraksjon (minus)"), rad("9 * 4", "Multiplikasjon (gange)")]} />

      <h3>Deling gir alltid flyttall</h3>
      <Tabell kolonner={["Uttrykk", "Svar", "Hva skjer"]} rader={[rad("9 / 4", "Går ikke opp"), rad("8 / 4", "Går opp, men svaret er likevel float")]} />
      <p>Python velger float for all divisjon med <code>/</code>. Da slipper typen å avhenge av om akkurat disse tallene går opp i hverandre.</p>

      <h3>Hele grupper og rest</h3>
      <p>Du har 17 boller og poser med plass til 5. Hvor mange poser blir fulle, og hvor mange boller blir til overs?</p>
      <Poser boller={17} plass={5} />
      <p className="itgk-likning"><span>17</span> = <span className="is-del">3</span> · 5 + <span className="is-rest">2</span></p>
      <Tabell kolonner={["Uttrykk", "Svar", "Betydning"]} rader={[
        rad("17 // 5", <><b>Heltallsdivisjon:</b> antall fulle poser</>),
        rad("17 % 5", <><b>Rest</b>, også kalt modulo: boller til overs</>),
      ]} />
      <p>De to hører sammen: <code>17 // 5</code> gir antall hele grupper, og <code>17 % 5</code> gir resten. Begge er int, fordi 17 og 5 er int.</p>
      <p>Er det for få boller til én pose, er alle til overs. Derfor er <code>3 // 5</code> lik <Svar uttrykk="3 // 5" />, og <code>3 % 5</code> lik <Svar uttrykk="3 % 5" />.</p>

      <h3>Også med desimaltall</h3>
      <p><code>//</code> og <code>%</code> virker også når tallene ikke er hele. Svaret blir float så snart ett av tallene er float:</p>
      <Tabell kolonner={["Uttrykk", "Svar", "Betydning"]} rader={[
        rad("5.3 // 0.8", "0.8 går 6 ganger opp i 5.3"),
        rad("9.25 % 1", "Desimaldelen av 9.25"),
      ]} />

      <h3>Potens</h3>
      <p><b>Potens</b> skrives med to gangetegn, og betyr «opphøyd i». <code>2 ** 3</code> er 2 · 2 · 2, som er <Svar uttrykk="2 ** 3" />. Potens grupperes fra høyre, se tema 1.4.</p>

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
      <KodeMedUtskrift kode={PROGRAM.film} side />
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
      <VanligFeil>Skriver du <code>2 * * 3</code> eller <code>7 / / 2</code>, gir det syntaksfeil. <code>**</code> og <code>//</code> skrives uten mellomrom inni. Kopierer du et regnestykke fra et PDF-dokument, kan minustegnet bli et annet tegn enn vanlig bindestrek. Python godtar bare vanlig bindestrek, <code>-</code>.</VanligFeil>

      <h3>Prøv selv</h3>
      <Klassifisering
        sporsmal="1. Hvilken type har svaret?"
        typer={["int", "float"]}
        rader={[
          { kode: "23 // 4", riktig: "int", forklaring: <>Begge tallene er int, så svaret er int.</> },
          { kode: "12 / 3", riktig: "float", forklaring: <>Deling med <code>/</code> gir alltid float, også når svaret går opp.</> },
          { kode: "23 % 4", riktig: "int", forklaring: <>23 og 4 er heltall, så resten er et heltall.</> },
          { kode: "7.0 // 2", riktig: "float", forklaring: <>7.0 er float, så svaret er float, selv om det er et helt tall.</> },
        ]}
      />
      <Forutsi
        sporsmal="2. Hva skrives ut?"
        kode={'print(17 // 5, 17 % 5)'}
        valg={[
          { linjer: ["3 2"], forklaring: <>Det er to verdier på samme linje, og de skilles med mellomrom. <code>17 // 5</code> er 3, og <code>17 % 5</code> er 2.</> },
          { linjer: ["3.4 2"], forklaring: <><code>//</code> gir ikke desimaltall når begge er int. Det er ikke 17 / 5.</> },
          { linjer: ["2 3"], forklaring: <>Det er byttet om. <code>//</code> gir antall hele grupper, og <code>%</code> gir resten.</> },
          { linjer: ["3 0"], forklaring: <>Det er ikke 0 til overs. 17 er ikke delelig med 5.</> },
        ]}
      />
      <Flervalg
        sporsmal="3. Hvilken operator gir desimaldelen av 9.25?"
        valg={[
          { tekst: <code>9.25 // 1</code>, riktig: false, forklaring: <>Det gir 9.0, altså de hele enhetene. Desimaldelen er resten.</> },
          { tekst: <code>9.25 % 1</code>, riktig: true, forklaring: <>Resten når 9.25 deles på 1 er 0.25. Det er desimaldelen.</> },
          { tekst: <code>9.25 / 1</code>, riktig: false, forklaring: <>Det gir 9.25 igjen. Deling endrer ikke tallet når du deler på 1.</> },
        ]}
      />

      <LectureFold title="Negative tall med // og %" tag="Ikke pensum" ownTag>
        <p>Pensumnotatet for I-3 viser ikke <code>//</code> og <code>%</code> med negative tall, og oppgir at dette ikke er pensum. <code>//</code> runder alltid nedover på tallinjen. Derfor er <code>-7 // 2</code> lik <Svar uttrykk="-7 // 2" />, ikke -3. Resten er <Svar uttrykk="-7 % 2" />, fordi -4 · 2 + 1 er -7.</p>
      </LectureFold>
    </div>
  );
}
