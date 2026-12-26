import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { DATA, KOSTNAD, LAAN_UT, LEDIG, LEVER, PROGRAM, UTE } from "./eksempler";

// Tema 12.10: funksjoner som endrer dataene.
export function TemaEndre() {
  return (
    <div className="itgk-tema">
      <p>Noen funksjoner skal ikke bare svare på noe, men <b>endre dataene</b>. Teksten sier «registrer», «oppdater» eller «legg til». Etterpå må alt stemme, slik at de andre funksjonene fortsatt gir riktig svar.</p>

      <Kode kode={DATA} />

      <h3>Et nytt utlån</h3>
      <p><i>Skriv <code>laan_ut(utstyr, utlaan, navn, ting, dag)</code>, som registrerer at en person låner en ting fra og med <code>dag</code>. Er ingen ledige, skal funksjonen gi ValueError.</i></p>
      <p>Sjekk først, endre etterpå. Da er ingenting ødelagt hvis det går galt:</p>
      <Kode kode={LAAN_UT} />
      <KodeMedUtskrift kode={PROGRAM.laanUt} kjent={[UTE, LEDIG, LAAN_UT, DATA]} />
      <p>Den nye ordboken har <b>nøyaktig de samme nøklene</b> som de andre. Glemmer du <code>"til": None</code>, går denne funksjonen fint, men <code>ute</code> gir KeyError neste gang den brukes.</p>
      <p>Etter det første kallet er begge teltene ute, så det andre kallet gir ValueError. Antallet i <code>utstyr</code> skal ikke endres, for det sier hvor mange de <i>eier</i>. Hvor mange som er ute, blir talt på nytt hver gang.</p>

      <h3>Lever tilbake</h3>
      <p><i>Skriv <code>lever(utstyr, utlaan, navn, ting, dag)</code>, som registrerer at tingen er levert, og returnerer hva det kostet. Har personen ikke lånt tingen, skal funksjonen gi ValueError.</i></p>
      <p>Du må finne det rette utlånet, altså «finn første». Tre ting skal stemme: navnet, tingen, og at det ikke er levert før.</p>
      <Kode kode={LEVER} />
      <KodeMedUtskrift kode={PROGRAM.lever} kjent={[KOSTNAD, LEVER, DATA]} />
      <p>Rekkefølgen på linje 5 og 6 betyr noe. <code>kostnad</code> gir 0 så lenge <code>til</code> er None, så dagen må lagres før prisen regnes ut. Det andre kallet gir ValueError, for kajakken er allerede levert.</p>

      <h3>Endre det du fikk, ikke en kopi</h3>
      <p><code>laan["til"] = dag</code> endrer ordboken som ligger i listen, for <code>laan</code> viser til den samme ordboken. Men gir du parameteren en <i>ny</i> verdi, merker ikke den som kalte, noe:</p>
      <KodeMedUtskrift kode={PROGRAM.nyListe} />
      <KodeMedUtskrift kode={PROGRAM.sammeListe} />
      <Tabell
        kolonner={["Endrer dataene utenfor", "Gjør det ikke"]}
        rader={[
          [<code>utlaan.append(ny)</code>, <code>utlaan = utlaan + [ny]</code>],
          [<code>laan["til"] = dag</code>, <code>til = dag</code>],
          [<code>utstyr[ting]["antall"] += 1</code>, <code>antall = utstyr[ting]["antall"] + 1</code>],
        ]}
      />
      <VanligFeil><code>else: raise ValueError(…)</code> inne i løkken. Da kommer feilen allerede når det <i>første</i> utlånet tilhører en annen. <code>raise</code> skal stå etter løkken.</VanligFeil>
      <Husk>Sjekk alt, endre så, og returner til slutt.</Husk>

      <ProvSelv svar={<>
        <Kode kode={PROGRAM.prov11.split("\n\n")[0]} />
        <KodeMedUtskrift kode={PROGRAM.prov11} kjent={[PROGRAM.prov11.split("\n\n")[0], DATA]} />
        <p>Den har ingen <code>return</code>, for oppgaven ber bare om en endring. Nøkkelen må stå på venstre side: <code>utstyr[ting]["pris"] = …</code></p>
      </>}>
        <p>Skriv <code>sett_opp_pris(utstyr, prosent)</code>, som øker alle prisene med så mange prosent og runder av til hele kroner. Funksjonen skal ikke returnere noe.</p>
      </ProvSelv>
    </div>
  );
}
