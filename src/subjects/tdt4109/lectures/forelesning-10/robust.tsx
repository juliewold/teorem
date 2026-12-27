import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { LES_POENG } from "./oppgaver";
import { FILER, PROGRAM } from "./eksempler";
import { Fil, Kjor } from "./kjor";

// Tema 10.9: filer som ikke er som ventet, og opplysninger over flere linjer.
export function TemaRobust() {
  return (
    <div className="itgk-tema">
      <p>Ekte filer har feil i seg. Når du leser en fil, kan tre ting gå galt:</p>
      <Tabell
        kolonner={["Hva", "Unntak", "Eksempel"]}
        rader={[
          ["Filen finnes ikke", "FileNotFoundError", "feil navn eller mappe"],
          ["En del mangler på linjen", "IndexError", <code>"Cam".split(";")[1]</code>],
          ["En del kan ikke gjøres om", "ValueError", <><code>int("syv")</code>, <code>float("3,5")</code></>],
        ]}
      />
      <p>Filen <code>poeng.csv</code> har to dårlige linjer. De andre skal likevel med:</p>
      <Fil navn="robust" />
      <Kjor navn="robust" />
      <p><code>try</code> står inne i løkken, så én dårlig linje ødelegger ikke for resten. Den er også kort. Det gjør det lett å se hva som kan feile.</p>

      <h3>Når filen kan mangle</h3>
      <p>Første gang et program starter, finnes kanskje ikke filen det skal lese. Da kan en reserveverdi være riktig:</p>
      <Kjor navn="reserve" />
      <p>Her står <code>try</code> utenfor <code>with</code>, for det er <code>open</code> som feiler.</p>

      <h3>Én ting over flere linjer</h3>
      <p>I <code>turer.txt</code> fyller hver tur to linjer, og en tom linje skiller turene:</p>
      <Fil navn="blokker" />
      <p>Du kan ikke behandle én linje for seg. Samle opplysningene i en ordbok, og lagre den når turen er ferdig:</p>
      <Kjor navn="blokker" />
      <Runder kode={PROGRAM.blokker} filer={FILER.blokker} linje={5} variabler={["linje", "tur", "turer"]} utenKode />
      <p>Den siste turen, Senja, lagres aldri. Etter den kommer det ingen tom linje, så løkken lagrer den ikke. I denne versjonen mangler <code>turer.append(tur)</code> etter løkken, og listen får ikke med Senja:</p>
      <Kjor navn="blokkerFeil" />
      <VanligFeil>Å glemme den siste gruppen. Når noe lagres «når den neste starter», må den siste lagres etter løkken.</VanligFeil>
      <Husk>Dårlig linje: <code>try</code> i løkken. Manglende fil: <code>try</code> rundt <code>with</code>.</Husk>

      <KodeOppgave oppgave={LES_POENG} />

      <ProvSelv svar={<>
        <Kjor navn="prov9" />
        <p><code>float("2.5\n")</code> går bra, for <code>float</code> ser bort fra linjeskiftet. Den tomme linjen og «feil» hoppes over, og snittet av 2.5 og 3.5 er 3.0. Den siste <code>except</code> er for en fil uten noen tall.</p>
      </>}>
        <p>Filen <code>maalt.txt</code> inneholder dette. <code>borte.txt</code> finnes ikke. Hva skrives ut, og hvilken fil trenger den siste <code>except</code>?</p>
        <Fil navn="prov9" />
        <Kode kode={PROGRAM.prov9} />
      </ProvSelv>
    </div>
  );
}
