import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";

// Tema 12.2: løs et lite eksempel for hånd og oversett stegene.
export function TemaForHand() {
  return (
    <div className="itgk-tema">
      <p>Neste steg er å løse oppgaven selv, på papir, med et lite eksempel. Velg data der noe skal være med, noe ikke, og det spesielle tilfellet dukker opp:</p>
      <p><code>{'{"man": 12, "tir": None, "ons": 19, "tor": 15}'}</code> med grense 14</p>
      <Tabell
        kolonner={["Dag", "Forbruk", "Hva jeg tenker", "Svaret så langt"]}
        rader={[
          ["man", "12", "ikke over 14", <code>[]</code>],
          ["tir", "None", "ikke målt, hopp over", <code>[]</code>],
          ["ons", "19", "over 14, ta med", <code>["ons"]</code>],
          ["tor", "15", "over 14, ta med", <code>["ons", "tor"]</code>],
        ]}
      />
      <p>Tabellen er algoritmen. Du gjorde det samme på hver rad, så det blir en løkke. Du så på dagen og forbruket, og det er to variabler. Den siste kolonnen vokste, og det er svaret som bygges.</p>

      <h3>Oversett linje for linje</h3>
      <Tabell
        kolonner={["Det jeg gjorde", "Python"]}
        rader={[
          ["Startet med ingenting", <code>svar = []</code>],
          ["Så på én dag om gangen", <code>for dag in forbruk:</code>],
          ["Slo opp forbruket", <code>kwh = forbruk[dag]</code>],
          ["Er det målt, og er det over?", <code>if kwh is not None and kwh &gt; grense:</code>],
          ["Tok med dagen", <code>svar.append(dag)</code>],
          ["Ga fra meg svaret til slutt", <code>return svar</code>],
        ]}
      />
      <KodeMedUtskrift kode={PROGRAM.ferdig} />
      <p>Nå kan du sammenligne med papiret. Verdiene i løkken er de samme som i tabellen din:</p>
      <Runder kode={PROGRAM.runder} linje={4} variabler={["dag", "kwh", "svar"]} utenKode />

      <h3>Rekkefølgen i betingelsen</h3>
      <p>Sjekken for None må stå først. <code>and</code> ser ikke på høyre side når venstre side er usann:</p>
      <KodeMedUtskrift kode={PROGRAM.feilRekkefolge} />
      <VanligFeil>Å velge et eksempel der alt er enkelt. Med bare målte dager over grensen ville du aldri oppdaget at koden mangler en sjekk.</VanligFeil>
      <Husk>Det du gjentar på papiret, blir løkken. Det du husker underveis, blir variabler.</Husk>

      <ProvSelv svar={<>
        <Tabell
          kolonner={["Navn", "Tegn", "Hva jeg tenker", "Best til nå"]}
          rader={[["Bo", "2", "passer, og er det første", "Bo"], ["Ingrid", "6", "for langt", "Bo"], ["Omar", "4", "passer og er lengre", "Omar"], ["Kari", "4", "passer, men er ikke lengre", "Omar"]]}
        />
        <KodeMedUtskrift kode={PROGRAM.prov2} />
        <p><code>best</code> starter på None. Da er svaret riktig av seg selv når ingen passer.</p>
      </>}>
        <p>Ta <code>lengste_navn</code> fra forrige tema. Lag en tabell for <code>["Bo", "Ingrid", "Omar", "Kari"]</code> med <code>maks = 5</code>, og skriv så funksjonen.</p>
        <Kode kode={"def lengste_navn(navneliste, maks):\n    ..."} />
      </ProvSelv>
    </div>
  );
}
