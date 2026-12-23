import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { Kjor } from "./kjor";

const feil = (uttrykk: string, hvorfor: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, hvorfor];

// Tema 10.6: ulike slags unntak, og flere except-blokker.
export function TemaFeiltyper() {
  return (
    <div className="itgk-tema">
      <p><code>except ValueError</code> fanger bare ValueError. Alle andre feil stopper programmet som før:</p>
      <Kjor navn="feilType" />
      <p>Du må altså vite hvilken feil som kan komme. Disse har du møtt:</p>
      <Tabell
        kolonner={["Uttrykk", "Feil", "Hvorfor"]}
        rader={[
          feil("int('to')", "Riktig type, men en verdi som ikke kan brukes"),
          feil("int([2])", "Feil type"),
          feil("'2' + 2", "Typene passer ikke sammen"),
          feil("[4, 8][2]", "Plassen finnes ikke"),
          feil("{'te': 30}['kaffe']", "Nøkkelen finnes ikke"),
          feil("5 / 0", "Deling på null"),
          feil("navnet + 1", "Navnet har ingen verdi"),
          feil("(1, 2).append(3)", "Verdien har ikke en slik metode"),
        ]}
      />
      <p>To blandes ofte: <b>TypeError</b> betyr feil <i>slags</i> verdi. <b>ValueError</b> betyr riktig slags verdi, men et innhold som ikke går. <code>int("to")</code> får en tekst, og det er lov. Bare innholdet er galt.</p>
      <p>I tillegg har filer <b>FileNotFoundError</b>. <b>SyntaxError</b> er annerledes: Den oppdages før programmet starter, så en <code>try</code> i samme fil hjelper ikke.</p>

      <h3>Ulike svar på ulike feil</h3>
      <p>Du kan ha flere <code>except</code>. Python leser dem ovenfra og bruker den første som passer:</p>
      <Kjor navn="flere" />
      <p>Skal to feil behandles likt, skriver du dem i en parentes:</p>
      <Kjor navn="sammen" />

      <h3>Les meldingen med <code>as</code></h3>
      <p>Bak feiltypen kan du gi unntaket et navn. Skriver du det ut, får du meldingen Python ellers ville vist:</p>
      <Kjor navn="somE" />

      <h3><code>Exception</code> fanger nesten alt</h3>
      <p>Den kan stå sist, som et nett under de andre. Står den først, kommer Python aldri til dem under:</p>
      <Kjor navn="rekkefolge" />
      <p><code>except:</code> uten noe bak fanger også alt. Det høres trygt ut, men skjuler feil du selv har laget. Se godt på linje 3:</p>
      <Kjor navn="skjuler" />
      <p>Prisene er tall. Variabelen er skrevet feil, <code>prisr</code>, og Python ville sagt NameError. Nå leter du på feil sted. Fang bare det du venter, og ha få linjer i <code>try</code>.</p>
      <VanligFeil>Å tro at to <code>except</code> kan kjøre etter hverandre. Bare den første som passer, kjøres. Oppstår det en ny feil inne i den, blir den ikke fanget av de andre.</VanligFeil>
      <Husk>Mest spesifikke feil øverst, <code>Exception</code> nederst.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov6" />
        <p><code>10 // 5</code> er 2. Nøkkelen <code>"b"</code> gir 0, og delingen feiler: B. Nøkkelen <code>"c"</code> gir teksten <code>"2"</code>, og <code>10 // "2"</code> er TypeError, som bare den siste fanger: C. Nøkkelen <code>"d"</code> finnes ikke: A.</p>
        <Sporing kode={PROGRAM.prov6} utenKode />
      </>}>
        <p>Hvilke fire verdier skrives ut?</p>
        <Kode kode={PROGRAM.prov6} />
      </ProvSelv>
    </div>
  );
}
