import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { Veier } from "../shared/valg";
import { Deler } from "../shared/verdier";
import { PROGRAM, VEIER } from "./eksempler";

// Tema 3.2: if og else, og innrykket som bestemmer hva som hører til.
export function TemaIfElse() {
  return (
    <div className="itgk-tema">
      <p>Til nå har Python kjørt alle linjene. Med <code>if</code> kan den hoppe over noen av dem. Her er samme program med to ulike temperaturer. Linjene Python hopper over, vises svakt:</p>
      <Veier {...VEIER.frost} />
      <p>Les linje 2 som «hvis grader er mindre enn 0». Med −4 er svaret <code>True</code>, og linje 3 kjøres. Med 6 er svaret <code>False</code>, og Python går rett til linje 4.</p>
      <Deler deler={[{ kode: "if", navn: "hvis" }, { kode: "grader < 0", navn: "betingelsen" }, { kode: ":", navn: "her kommer blokken" }]} />
      <p>Spørsmålet kalles en <b>betingelse</b>. Linjene som er rykket inn under, kalles en <b>blokk</b>. Blokken kjøres bare når betingelsen er sann.</p>

      <h3>Ellers: <code>else</code></h3>
      <p>Med <code>else</code> sier du hva som skal skje når betingelsen er usann:</p>
      <Veier {...VEIER.frostElse} />
      <p>Nøyaktig én av de to blokkene kjøres. Aldri begge, og aldri ingen. <code>else</code> har ingen betingelse, for den tar resten.</p>

      <h3>Innrykket bestemmer hva som hører til</h3>
      <p>Lageret har 12 varer, så det trengs ikke noe nytt. Likevel gir de to programmene ulik utskrift:</p>
      <KodeMedUtskrift kode={PROGRAM.innrykkUt} />
      <KodeMedUtskrift kode={PROGRAM.innrykkInn} />
      <p>I det andre programmet er linje 4 ikke rykket inn. Da hører den ikke til <code>if</code>, og kjøres uansett. Det er ikke en feil Python kan oppdage. Du må se den selv.</p>
      <Husk>En linje hører til <code>if</code> bare når den er rykket inn under den.</Husk>

      <h3>Endre en variabel i blokken</h3>
      <Sporing kode={PROGRAM.oppdater} />
      <p><code>student</code> er allerede <code>True</code> eller <code>False</code>. Da trenger du ikke å skrive <code>if student == True</code>. Hadde <code>student</code> vært <code>False</code>, ville <code>pris</code> beholdt verdien 200.</p>

      <h3>Feilmeldinger du kommer til å møte</h3>
      <p>Kolonet mangler:</p>
      <KodeMedUtskrift kode={PROGRAM.manglerKolon} />
      <p>Innrykket mangler:</p>
      <KodeMedUtskrift kode={PROGRAM.manglerInnrykk} />
      <p>Ett likhetstegn i stedet for to:</p>
      <KodeMedUtskrift kode={PROGRAM.enkeltLik} />
      <VanligFeil><code>else</code> skal stå på samme innrykk som <code>if</code>, og den har aldri en betingelse. <code>else grader &gt; 0:</code> er en syntaksfeil.</VanligFeil>

      <ProvSelv svar={<>
        <p>Den første <code>if</code>-en endrer <code>x</code> til 4. Den andre er en ny sjekk som bruker den <i>nye</i> verdien. 4 er et partall, så <code>x</code> blir 2.</p>
        <SporingSvar kode={PROGRAM.prov2} />
      </>}>
        <p>Hva skrives ut? Noter verdien til <code>x</code> etter hver linje.</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
    </div>
  );
}
