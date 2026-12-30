import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { Mengdefigur } from "../shared/ordboker";
import { PROGRAM } from "./eksempler";
import { FELLES_VENNER } from "./oppgaver";

// Tema 10.8: union, snitt og differanse.
export function TemaOperasjoner() {
  return (
    <div className="itgk-tema">
      <p>Hvilke land har både Ada og Bo besøkt? Hvilke har bare Ada besøkt? Slike spørsmål har hver sin operasjon. Her er <code>a = {"{1, 2, 3, 4}"}</code> og <code>b = {"{3, 4, 5}"}</code>:</p>
      <Mengdefigur a="{1, 2, 3, 4}" b="{3, 4, 5}" />
      <KodeMedUtskrift kode={PROGRAM.operasjoner} />
      <p>Rekkefølgen betyr noe for minus. <code>ada - bo</code> er det bare Ada har, og <code>bo - ada</code> er det bare Bo har. For de tre andre er svaret likt begge veier.</p>

      <h3>Tegn eller metode</h3>
      <p>Hver operasjon har også et navn. Metodene gir en ny mengde og endrer ingenting:</p>
      <KodeMedUtskrift kode={PROGRAM.metoder} />
      <Tabell
        kolonner={["Tegn", "Metode", "Svaret er det som er"]}
        rader={[
          [<code>a | b</code>, <code>a.union(b)</code>, "i minst én av dem"],
          [<code>a &amp; b</code>, <code>a.intersection(b)</code>, "i begge"],
          [<code>a - b</code>, <code>a.difference(b)</code>, "i a, men ikke i b"],
          [<code>a ^ b</code>, <code>a.symmetric_difference(b)</code>, "i nøyaktig én av dem"],
          [<code>a &lt;= b</code>, <code>a.issubset(b)</code>, "True når alt i a også er i b"],
          [<code>a &gt;= b</code>, <code>a.issuperset(b)</code>, "True når alt i b også er i a"],
        ]}
      />

      <h3>Hva mangler?</h3>
      <KodeMedUtskrift kode={PROGRAM.mangler} />

      <h3>Felles for mange lister</h3>
      <p>Start med den første listen, og ta snittet med hver av de andre:</p>
      <Runder kode={PROGRAM.alleHar} linje={3} variabler={["l", "felles"]} />
      <p>Du kan ikke starte med en tom mengde. Ingenting er felles med «ingenting»:</p>
      <KodeMedUtskrift kode={PROGRAM.tomStart} />
      <p>For union er det omvendt. Der er <code>set()</code> riktig start, som 0 er det for en sum.</p>
      <VanligFeil><code>a + b</code> gir TypeError for mengder. Bruk <code>|</code>.</VanligFeil>
      <Husk><code>|</code> er «eller», <code>&amp;</code> er «og», <code>-</code> er «men ikke».</Husk>

      <KodeOppgave oppgave={FELLES_VENNER} />

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov8} />
        <p>Linje 5 er det samme som <code>a ^ partall</code>. Snittet av to mengder er alltid en del av hver av dem, så den siste linjen gir alltid True.</p>
      </>}>
        <p>Tegn to sirkler for linje 5. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
    </div>
  );
}
