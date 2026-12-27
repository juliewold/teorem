import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Splitt } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Utregning } from "../shared/utregning";
import { PROGRAM } from "./eksempler";
import { SUM_AV_TALL } from "./oppgaver";

// Tema 7.10: hent tall ut av tekst.
export function TemaTall() {
  return (
    <div className="itgk-tema">
      <p>«42 km», «3:45» og «1 234,50» er tall for oss, men tekst for Python. <code>int</code> og <code>float</code> godtar bare selve tallet. Du må først klippe ut delen som er et tall:</p>
      <KodeMedUtskrift kode={PROGRAM.enhet} />

      <h3>Tid med kolon</h3>
      <Splitt uttrykk="'3:45'" skille=":" />
      <KodeMedUtskrift kode={PROGRAM.sekunder} />
      <p><code>int("09")</code> går fint og gir 9. Men skriver du <code>09</code> direkte i koden, får du SyntaxError.</p>

      <h3>Når en del mangler</h3>
      <p>Hva om noen skriver <code>"3:"</code> og mener tre minutter?</p>
      <KodeMedUtskrift kode={PROGRAM.tomTall} />
      <p>Den manglende delen er en tom tekst, og <code>int("")</code> gir ValueError. Lag en liten hjelpefunksjon som tar seg av det. Da blir resten av koden like enkel som før:</p>
      <KodeMedUtskrift kode={PROGRAM.hjelper} />

      <h3>Tall uten mellomrom foran enheten</h3>
      <p>I <code>"2.5kg"</code> er det ikke noe skilletegn å dele på. Gå fremover så lenge tegnene hører til tallet:</p>
      <KodeMedUtskrift kode={PROGRAM.utenMellomrom} />
      <p><code>i &lt; len(maal)</code> må stå først i betingelsen. Når teksten er slutt, stopper <code>and</code> der, og <code>maal[i]</code> blir aldri forsøkt.</p>

      <h3>Norske tall</h3>
      <p>Python bruker punktum i desimaltall og ingen mellomrom mellom tusenene:</p>
      <Utregning uttrykk="float('1 234,50'.replace(' ', '').replace(',', '.'))" />
      <p>Skriver du <code>float("49,90")</code> direkte, får du ValueError.</p>

      <h3>Tilbake til tekst</h3>
      <p>Skal svaret vises som tid igjen, deler du med <code>//</code> og <code>%</code>. <code>:02d</code> fyller ut med null til to siffer:</p>
      <KodeMedUtskrift kode={PROGRAM.tilbake} />

      <h3>Hvilket verktøy passer?</h3>
      <Tabell
        kolonner={["Teksten", "Fremgangsmåte"]}
        rader={[
          ["Fast skilletegn: 3:45", <>del med <code>split(":")</code></>],
          ["Fast lengde: 24122026", <>klipp med <code>s[:2]</code>, <code>s[2:4]</code> og <code>s[4:]</code></>],
          ["Noe rundt tallet: kr 49", <>fjern med <code>replace</code> og <code>strip</code></>],
          ["Et kjennetegn i midten: 2t30", <>finn det med <code>find</code>, og klipp på hver side</>],
          ["Tall uten skille: 2.5kg", "gå gjennom tegn for tegn"],
        ]}
      />
      <VanligFeil><code>"3" * 60</code> gjentar teksten 60 ganger. Gjør om til tall <i>før</i> du regner: <code>int("3") * 60</code>.</VanligFeil>
      <Husk>Prøv alltid funksjonen med en vanlig verdi, en med ett siffer og en der noe mangler.</Husk>

      <h3>Skriv selv</h3>
      <p>Finn tallene i teksten, og ignorer ordene som ikke er tall.</p>
      <KodeOppgave oppgave={SUM_AV_TALL} />
      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov10} />}>
        <p>Følg hver av de to tekstene gjennom funksjonen. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov10} />
      </ProvSelv>
    </div>
  );
}
