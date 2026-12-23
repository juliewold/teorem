import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Veier } from "../shared/valg";
import { PROGRAM, VEIER } from "./eksempler";
import { Kjor } from "./kjor";

// Tema 10.5: try og except.
export function TemaUnntak() {
  return (
    <div className="itgk-tema">
      <p>Når Python ikke kan gjøre det en linje sier, oppstår et <b>unntak</b>. Til nå har det stoppet programmet:</p>
      <Kjor navn="krasj" />
      <p>Men brukeren har bare skrevet alderen på en uventet måte. Programmet kan svare på det i stedet for å stoppe:</p>
      <Kjor navn="forsteTry" />
      <p>Les det som en setning: <b>prøv</b> dette, og hvis det blir ValueError, gjør <b>dette i stedet</b>. Programmet fortsetter etterpå, og derfor skrives «Ferdig» ut.</p>

      <h3>Hvilke linjer kjøres?</h3>
      <p>Her er den samme koden med to ulike svar. De svake linjene hopper Python over:</p>
      <Veier kode={VEIER.veierTry} starter={['svar = "12"', 'svar = "tolv"']} />
      <ul>
        <li>Går alt bra, hoppes <code>except</code>-blokken over.</li>
        <li>Går noe galt, hopper Python rett til <code>except</code>. <b>Resten av <code>try</code>-blokken blir aldri kjørt</b>, og Python går ikke tilbake til den.</li>
      </ul>
      <p>Det siste er det eksamensoppgavene oftest spør om. I sporingen ser du hoppet som en rad med feil, og så raden med <code>except</code>:</p>
      <Sporing kode={PROGRAM.sporTry} />
      <p><code>andel</code> får aldri noen verdi, for delingen på linje 3 feilet.</p>

      <h3>Hvorfor ikke bare bruke <code>if</code>?</h3>
      <p>Du kunne sjekket svaret før du gjør det om. <code>isdigit</code> er et naturlig forsøk:</p>
      <Kjor navn="isdigit" />
      <p><code>int</code> klarer både −3 og 7 med mellomrom rundt, men <code>isdigit</code> sier nei. Det er vanskelig å skrive en betingelse som er enig med <code>int</code> i alt. Enklere er det å la <code>int</code> prøve:</p>
      <Kjor navn="erHeltall" />
      <Tabell
        kolonner={["Bruk", "Når"]}
        rader={[
          [<code>if</code>, "betingelsen er enkel og sier akkurat det du mener: er listen tom, er nevneren null, finnes nøkkelen"],
          [<code>try</code>, "det er lettere å prøve enn å beskrive alt som kan gå galt: gjøre om tekst, åpne filer, hente fra nettet"],
        ]}
      />
      <VanligFeil>Å bruke en variabel etterpå som bare fikk verdi i <code>try</code>. Feilet linjen, finnes den ikke, og du får NameError. Gi den en verdi i <code>except</code> også.</VanligFeil>
      <Husk>Ved feil: rett til <code>except</code>. Resten av <code>try</code> hoppes over.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov5" />
        <p>I det andre kallet skrives «start», så feiler delingen. «delt» hoppes over.</p>
      </>}>
        <p>Hvilke linjer skrives ut?</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
    </div>
  );
}
