import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 12.13: lambda, og key i sorted, min og max.
export function TemaLambda() {
  return (
    <div className="itgk-tema">
      <p>Noen funksjoner er så korte at det er mye arbeid å gi dem en <code>def</code>. <code>lambda</code> lager en funksjon på én linje. Disse to gjør det samme:</p>
      <KodeMedUtskrift kode={PROGRAM.lambda} />
      <Deler deler={[{ kode: "lambda", navn: "lag en funksjon" }, { kode: "x", navn: "parameteren" }, { kode: ":", navn: "" }, { kode: "x ** 2", navn: "det den returnerer" }]} />
      <p>Det står ingen <code>return</code>. Verdien av uttrykket returneres alltid. Vanligvis brukes <code>lambda</code> rett i et kall:</p>
      <KodeMedUtskrift kode={PROGRAM.lambdaArg} />
      <p>Du må kunne <i>lese</i> <code>lambda</code>. Når du skriver selv, kan du alltid bruke <code>def</code>.</p>

      <h3>Bestem hva det skal sorteres etter</h3>
      <p><code>sorted</code>, <code>sort</code>, <code>min</code> og <code>max</code> kan ta imot en funksjon i <code>key</code>. Den regner ut <b>hva hvert element skal sammenlignes med</b>:</p>
      <KodeMedUtskrift kode={PROGRAM.keyLen} />
      <p>Uten <code>key</code> er rekkefølgen alfabetisk. Med <code>key=len</code> er det lengden som sammenlignes. Listen inneholder fortsatt ordene, ikke lengdene.</p>
      <SlaOpp><code>sorted</code> står under <PyDok sti="library/functions.html#sorted">innebygde funksjoner</PyDok>. Der står <code>key</code> og <code>reverse</code>, og at <code>sorted</code> gir en ny liste.</SlaOpp>
      <Tabell
        kolonner={["Element", "Nøkkelen key=len gir", "Plass i svaret"]}
        rader={[["'banan'", "5", "2"], ["'is'", "2", "0"], ["'eple'", "4", "1"]]}
      />

      <h3>Par og ordbøker</h3>
      <p>En liste med tupler sorteres vanligvis etter det første i hvert tuppel. Her skal den sorteres etter poeng, som er det andre:</p>
      <KodeMedUtskrift kode={PROGRAM.keyPar} />
      <p>En liste med ordbøker <i>må</i> ha en <code>key</code>, for to ordbøker kan ikke sammenlignes med <code>&lt;</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.keyBok} />

      <h3>Når to er like</h3>
      <p>Er nøklene like, beholdes rekkefølgen fra før. Vil du bestemme selv, lar du nøkkelen være et tuppel. Da sammenlignes først det første, og så det andre hvis det første er likt:</p>
      <KodeMedUtskrift kode={PROGRAM.keyTo} />
      <p>Minustegnet i den siste linjen gir flest poeng først, mens navnene fortsatt går fra A til Å. Med <code>reverse=True</code> ville begge blitt snudd.</p>
      <VanligFeil><code>key=len()</code> eller <code>key=len(ord)</code>. <code>key</code> skal ha funksjonen, uten parenteser. Python kaller den selv for hvert element.</VanligFeil>
      <Husk><code>key</code> bestemmer hva som sammenlignes, ikke hva som er med i svaret.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov13} />
        <p><code>a</code> er sortert etter pris, og is er billigst. <code>b</code> er sortert etter lengden på navnet. <code>te</code> og <code>is</code> er like lange, og te sto først. <code>c</code> sammenligner minus prisen. Den minste av de negative prisene er den største prisen, altså kaffe.</p>
      </>}>
        <p>Hva er det sammenlignes på i hver av de tre linjene? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov13} />
      </ProvSelv>
    </div>
  );
}
