import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { FILER, PROGRAM } from "./eksempler";
import { Fil, Kjor } from "./kjor";

// Tema 10.3: fra linjer med tekst til data du kan regne med.
export function TemaData() {
  return (
    <div className="itgk-tema">
      <p>I en fil med tabelldata står verdiene på en linje med et skilletegn mellom. Slike filer heter ofte noe på <code>.csv</code>. Veien fra linje til verdier har tre steg: <b>rens, del, gjør om</b>.</p>
      <Kjor navn="deler" />
      <p><code>split</code> gir alltid tekster. Du må selv vite hvilke deler som er tall, og gjøre om akkurat dem.</p>

      <h3>Hele filen til en liste</h3>
      <p>Filen <code>temp.csv</code>:</p>
      <Fil navn="lesTabell" />
      <Kjor navn="lesTabell" />
      <p>Mønsteret er det samme som før: tom liste foran løkken, <code>append</code> i løkken og <code>return</code> etter. Nå kommer verdiene bare fra en fil. Linje 5 pakker ut to deler i to navn, og det virker fordi alle linjene har nøyaktig to deler.</p>

      <h3>Når første linje er en overskrift</h3>
      <p>Mange filer forteller hva kolonnene betyr på første linje:</p>
      <Fil navn="overskrift" />
      <p>Glemmer du det, prøver programmet å gjøre ordet «antall» til et tall:</p>
      <Kjor navn="utenHopp" />
      <p>Les den første linjen for seg, så starter løkken på linje to:</p>
      <Kjor navn="overskrift" />
      <Runder kode={PROGRAM.overskrift} filer={FILER.overskrift} linje={4} variabler={["vare", "antall", "pris", "total"]} utenKode />

      <h3>Til en ordbok</h3>
      <p>Skal du slå opp på navn etterpå, bygger du en ordbok i stedet. Her står eple to ganger i filen, og antallene legges sammen:</p>
      <Kjor navn="tilOrdbok" />

      <h3>Tomme linjer</h3>
      <p>Mange filer har en tom linje midt i eller på slutten. Den er ikke helt tom, for den har et linjeskift. Etter <code>strip</code> er den <code>""</code>, og da gir <code>split</code> bare én del:</p>
      <Kjor navn="tomFeil" />
      <p>Hopp over linjen før du deler den:</p>
      <Kjor navn="tomLinje" />
      <VanligFeil>Å dele med feil tegn. <code>"Oslo;4.5".split(",")</code> gir én del, og utpakkingen stopper med ValueError. Se på filen først.</VanligFeil>
      <Husk><code>linje.strip().split(";")</code>, og så <code>int</code> eller <code>float</code> på delene som er tall.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov3" />
        <p>Finn og Gro er like gamle. <code>&gt;</code> bytter bare når den nye er <i>eldre</i>, så den første beholdes. Med <code>&gt;=</code> ville svaret blitt Gro.</p>
      </>}>
        <p>Filen <code>personer.csv</code> inneholder:</p>
        <Fil navn="prov3" />
        <p>Hvem returneres, og hvorfor? Hva må endres for å få den andre?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
    </div>
  );
}
