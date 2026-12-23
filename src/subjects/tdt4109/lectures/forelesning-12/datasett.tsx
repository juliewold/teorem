import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Ordbokfigur } from "../shared/ordboker";
import { DATA, PROGRAM } from "./eksempler";

// Tema 12.8: forstå et felles datasett.
export function TemaDatasett() {
  return (
    <div className="itgk-tema">
      <p>Den siste delen av eksamen er åtte eller ni små funksjoner om <i>de samme dataene</i>. Den teller omtrent en tredel. I de neste temaene løser vi et slikt sett sammen, fra den første funksjonen til et helt program.</p>
      <p><i>En forening låner ut turutstyr. <code>utstyr</code> sier hvor mange de har av hver ting, og prisen per dag. <code>utlaan</code> er en liste med alle utlån. <code>fra</code> og <code>til</code> er dagnumre, og <code>til</code> er None så lenge tingen ikke er levert tilbake.</i></p>
      <Kode kode={DATA} />

      <h3>Bruk fem minutter på dataene</h3>
      <p>Ikke begynn på første funksjon ennå. Finn ut hvordan du kommer fra ytterst til innerst. <code>utstyr</code> er en ordbok med ordbøker:</p>
      <Ordbokfigur uttrykk="{'telt': {'antall': 2, 'pris': 80}, 'kajakk': {'antall': 1, 'pris': 200}, 'primus': {'antall': 5, 'pris': 30}}" sti={["'telt'", "'pris'"]} nokler="Ting" verdier="Opplysninger" />
      <p><code>utlaan</code> er en <i>liste</i> med ordbøker. Der må du ha et plassnummer først:</p>
      <KodeMedUtskrift kode={PROGRAM.data} />
      <p>Den siste linjen er den viktigste. Utlånet sier bare <i>hvilken</i> ting det er. Prisen står i den andre ordboken. Les innenfra:</p>
      <Tabell
        kolonner={["Uttrykk", "Gir", "Type"]}
        rader={[
          [<code>utlaan[1]</code>, "hele utlånet til Omar", "dict"],
          [<code>utlaan[1]["ting"]</code>, <code>"kajakk"</code>, "str"],
          [<code>utstyr[utlaan[1]["ting"]]</code>, <code>{'{"antall": 1, "pris": 200}'}</code>, "dict"],
          [<code>utstyr[utlaan[1]["ting"]]["pris"]</code>, <code>200</code>, "int"],
        ]}
      />
      <p>Synes du det er vanskelig å lese, så del det opp: <code>ting = utlaan[1]["ting"]</code> og så <code>utstyr[ting]["pris"]</code>.</p>

      <h3>Skriv løkkene på kladdearket</h3>
      <p>Du kommer til å trenge de samme to løkkene i nesten alle oppgavene. Skriv ned hva løkkevariabelen er:</p>
      <Tabell
        kolonner={["Løkke", "Variabelen er", "Slik fortsetter du"]}
        rader={[
          [<code>for ting in utstyr:</code>, "en nøkkel, altså en tekst", <code>utstyr[ting]["antall"]</code>],
          [<code>for laan in utlaan:</code>, "en hel ordbok", <code>laan["navn"]</code>],
        ]}
      />
      <VanligFeil>Å blande de to løkkene. <code>ting["antall"]</code> gir TypeError, for <code>ting</code> er bare teksten "telt". <code>utlaan[laan]</code> gir også TypeError, for en ordbok kan ikke være plassnummer.</VanligFeil>
      <Husk>Ordbok: løkken gir nøkler. Liste: løkken gir elementene.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov9} />
        <p>For hvert utlån skrives navnet, og hvor mange foreningen <i>eier</i> av den tingen. Ida står to ganger, for navnet er på to av utlånene.</p>
      </>}>
        <p>Dataene er de samme som over. Hva skriver denne løkken ut?</p>
        <Kode kode={PROGRAM.prov9.slice(DATA.length + 1)} />
      </ProvSelv>
    </div>
  );
}
