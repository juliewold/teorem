import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Utdrag } from "../shared/samlinger";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { ER_PALINDROM } from "./oppgaver";

// Tema 8.5: utdrag med start, stopp og steg.
export function TemaSlicing() {
  return (
    <div className="itgk-tema">
      <p>Med kolon mellom hakeparentesene henter du flere elementer på én gang. Det kalles <b>slicing</b>, eller et utdrag. Her er <code>a = [10, 20, 30, 40, 50]</code>:</p>
      <Utdrag navn="a" uttrykk="[10, 20, 30, 40, 50]" utdrag={["1:4", "0:2", "3:5"]} />
      <p><code>a[1:4]</code> starter på plass 1 og stopper <i>før</i> plass 4. Det er samme regel som for <code>range(1, 4)</code>. Utdraget er en ny liste, og <code>a</code> er uendret.</p>
      <Husk>Starten er med, stoppen er ikke med. Antallet er stopp minus start.</Husk>

      <h3>Utelat starten eller stoppen</h3>
      <Utdrag navn="a" uttrykk="[10, 20, 30, 40, 50]" utdrag={[":2", "2:", ":"]} />
      <p>Uten start begynner du helt foran. Uten stopp går du helt til slutt, og da er siste element med. <code>a[:2]</code> og <code>a[2:]</code> deler listen i to uten overlapp.</p>

      <h3>Negative plasser</h3>
      <Utdrag navn="a" uttrykk="[10, 20, 30, 40, 50]" utdrag={["-2:", ":-1", "1:-1"]} />
      <p><code>a[-2:]</code> er de to siste, og <code>a[:-1]</code> er alt unntatt det siste. Legg merke til at <code>a[-2:0]</code> <i>ikke</i> gir de to siste. 0 er plassen helt foran.</p>

      <h3>Tekst virker på samme måte</h3>
      <Utdrag navn="s" uttrykk="'python'" utdrag={["0:3", "2:5", "-3:"]} />
      <p>Et utdrag av en tekst er en tekst, og et utdrag av en liste er en liste. Det gjelder også når det bare er ett element: <code>a[1:2]</code> er <Svar uttrykk="[10, 20, 30][1:2]" utenType />, mens <code>a[1]</code> er <Svar uttrykk="[10, 20, 30][1]" utenType />.</p>

      <h3>Steg</h3>
      <p>Et tredje tall sier hvor langt du skal hoppe:</p>
      <Utdrag navn="s" uttrykk="'python'" utdrag={["::2", "1::2", "0:5:3"]} />

      <h3>Baklengs</h3>
      <p>Med negativt steg går du nedover. Da må starten være <i>høyere</i> enn stoppen:</p>
      <Utdrag navn="s" uttrykk="'python'" utdrag={["::-1", "4:1:-1", "::-2"]} />
      <p><code>s[::-1]</code> snur hele teksten. I <code>s[4:1:-1]</code> hentes plass 4, 3 og 2. Stoppen er fortsatt ikke med. Slik kan du sjekke om et ord er likt begge veier:</p>
      <KodeMedUtskrift kode={PROGRAM.snu} />

      <h3>Utdrag gir aldri <code>IndexError</code></h3>
      <KodeMedUtskrift kode={PROGRAM.utenforGrensen} />
      <p>Python tar med det som finnes. Linje 3 gir en tom tekst. Linje 4 henter ett bestemt tegn, og da må plassen finnes.</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Hvorfor"]}
        rader={[
          [<code>[1, 2, 3][2:1]</code>, <Svar uttrykk="[1, 2, 3][2:1]" utenType />, "Starten er etter stoppen, og steget er +1"],
          [<code>[1, 2, 3][0:3:-1]</code>, <Svar uttrykk="[1, 2, 3][0:3:-1]" utenType />, "Steget går feil vei"],
          [<code>[1, 2, 3][5:]</code>, <Svar uttrykk="[1, 2, 3][5:]" utenType />, "Ingenting etter plass 5"],
          [<code>[1, 2, 3][::0]</code>, <Svar uttrykk="[1, 2, 3][::0]" utenType />, "Steget kan ikke være 0. Python gir ValueError"],
        ]}
      />

      <h3>Bytt ut eller slett et utdrag</h3>
      <KodeMedUtskrift kode={PROGRAM.byttUtdrag} />
      <p>Står utdraget på venstre side, endres listen. To elementer kan byttes ut med tre, og da blir listen lengre. <code>del</code> fjerner det du peker på. Dette virker bare på lister, ikke på tekst.</p>
      <VanligFeil>De tre første elementene er <code>a[:3]</code>, ikke <code>a[:2]</code>. Tallet i <code>a[:n]</code> er antallet du får, ikke den siste plassen.</VanligFeil>

      <ProvSelv svar={<>
        <Utdrag navn="s" uttrykk="'eksamen'" utdrag={["1:4", "-3:", "::3", "4:1:-1"]} />
      </>}>
        <p>Hva skrives ut? Skriv plassnumrene over bokstavene først.</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Et utdrag med steg −1 snur teksten. Bruk det til å sjekke om en tekst er lik begge veier.</p>
      <KodeOppgave oppgave={ER_PALINDROM} />
    </div>
  );
}
