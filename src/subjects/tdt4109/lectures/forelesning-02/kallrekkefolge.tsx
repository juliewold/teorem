import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kalltre } from "../shared/kall";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 2.8: hvilken linje som kjøres når, og hvilke variabler som finnes hvor.
export function TemaKallrekkefolge() {
  return (
    <div className="itgk-tema">
      <p>Når en linje kaller en funksjon, setter Python linjen på vent. Den kjører funksjonen og går så tilbake til samme sted. Se på linje 5:</p>
      <Sporing kode={PROGRAM.kallflyt} />
      <p>Kolonnen «Hvor» viser om Python er i hovedprogrammet eller inne i en funksjon. Linje 5 står to ganger: først når den kaller <code>moms</code>, og igjen når svaret er kommet og resten regnes ut.</p>

      <h3>Hvert kall har sine egne variabler</h3>
      <p>Her heter variabelen <code>x</code> både inne i funksjonen og utenfor:</p>
      <Sporing kode={PROGRAM.ulikeNavn} />
      <p>Det er to ulike variabler med samme navn. Kallet kopierer ikke navnet, bare verdien 10. Når <code>x</code> inne i <code>halver</code> blir 5.0, er <code>x</code> i hovedprogrammet fortsatt 10.</p>
      <Husk>Funksjonen får verdien, ikke variabelen. Parameteren kan hete det samme som variabelen utenfor, eller noe helt annet.</Husk>
      <p>Variabler som lages i funksjonen, er <b>lokale</b>. De finnes bare mens funksjonen kjører:</p>
      <KodeMedUtskrift kode={PROGRAM.lokal} />
      <p>Verdien 15 kom ut med <code>return</code>, men navnet <code>svar</code> finnes bare inne i funksjonen. Utenfor den gir <code>print(svar)</code> NameError, fordi Python ikke finner navnet. Forelesning 5 går grundigere inn på dette.</p>

      <h3>En funksjon kan kalle en annen</h3>
      <Sporing kode={PROGRAM.kallerAnnen} />
      <p>Den som ble kalt sist, blir ferdig først. <code>volum</code> må vente på <code>grunnflate</code>, og <code>print</code> må vente på <code>volum</code>. Figuren viser hvem som kaller hvem:</p>
      <Kalltre kode={PROGRAM.kallerAnnen} tittel="Hovedprogrammet kaller volum, som kaller grunnflate" />
      <p>Slik kan du løse en stor oppgave med flere små funksjoner.</p>
      <p>Det spiller ingen rolle hvilken av de to funksjonene som er skrevet først i koden. Begge må bare være definert før linjen som setter det hele i gang.</p>

      <h3>Kall inni kall</h3>
      <KodeMedUtskrift kode={PROGRAM.innenfra} />
      <p><code>dobbel(pluss_en(3))</code> regnes ut innenfra: <code>pluss_en(3)</code> er 4, og <code>dobbel(4)</code> er 8. Bytter du rekkefølgen, får du 3 · 2 + 1 = 7.</p>
      <VanligFeil>Når du følger kode for hånd, er det fristende å starte på linje 1 i funksjonen. Start i hovedprogrammet, og gå inn i en funksjon først når den blir kalt.</VanligFeil>

      <ProvSelv svar={<>
        <p>Den lokale <code>b</code> blir 6, og funksjonen returnerer 12. I hovedprogrammet er <code>b</code> fortsatt 5, så <code>c</code> blir 17.</p>
        <SporingSvar kode={PROGRAM.prov8} />
      </>}>
        <p>Hva skrives ut? Lag en rad for hver linje som kjøres, og noter hvor Python er.</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
    </div>
  );
}
