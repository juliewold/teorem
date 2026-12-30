import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";

// Tema 10.4: løkker over ordbøker.
export function TemaGjennom() {
  return (
    <div className="itgk-tema">
      <p>En <code>for</code>-løkke over en ordbok gir <b>nøklene</b>. Verdien henter du med et oppslag:</p>
      <KodeMedUtskrift kode={PROGRAM.forNokkel} />
      <p>Trenger du begge deler hver gang, gir <code>items()</code> nøkkel og verdi samtidig:</p>
      <KodeMedUtskrift kode={PROGRAM.forItems} />
      <p>Hvert par er en tuppel, og de to navnene i <code>for</code> pakker den ut. Rekkefølgen er den parene ble satt inn i.</p>
      <SlaOpp><code>items()</code>, <code>keys()</code> og <code>values()</code> står under <PyDok sti="library/stdtypes.html#typesmapping">Mapping Types</PyDok>. De gir en visning, ikke en liste.</SlaOpp>

      <h3>Bare nøklene, bare verdiene eller parene</h3>
      <KodeMedUtskrift kode={PROGRAM.tre} />
      <p><code>list(…)</code> gjør svaret om til en vanlig liste. <code>sum</code> og <code>max</code> virker direkte på <code>rom.values()</code>.</p>

      <h3>Finn nøkkelen med størst verdi</h3>
      <p>Her skal svaret være <i>navnet</i>, ikke poengsummen. Ta vare på den beste nøkkelen så langt, og slå opp når du sammenligner:</p>
      <Runder kode={PROGRAM.storst} linje={3} variabler={["navn", "best"]} />
      <p><code>max(poeng)</code> gir noe annet: den siste nøkkelen i alfabetet.</p>

      <h3>Plukk ut noen av parene</h3>
      <KodeMedUtskrift kode={PROGRAM.filter} />

      <h3>Bytt om nøkkel og verdi</h3>
      <p>Skal du slå opp andre veien mange ganger, lager du en ny ordbok der de har byttet plass:</p>
      <KodeMedUtskrift kode={PROGRAM.snu} />
      <p>Det går bare bra når alle verdiene er ulike. Ellers skriver den siste over de andre.</p>

      <h3>I alfabetisk rekkefølge</h3>
      <KodeMedUtskrift kode={PROGRAM.sortert} />

      <h3>Ikke fjern noe mens du går gjennom</h3>
      <KodeMedUtskrift kode={PROGRAM.sletterILokke} />
      <p>Python stopper når ordboken endrer størrelse underveis. Gå gjennom en egen liste med nøklene i stedet:</p>
      <KodeMedUtskrift kode={PROGRAM.sletterRiktig} />
      <Tabell
        kolonner={["Du trenger", "Skriv"]}
        rader={[["nøklene", <code>for k in d:</code>], ["nøkler og verdier", <code>for k, v in d.items():</code>], ["bare verdiene", <code>for v in d.values():</code>]]}
      />
      <VanligFeil><code>for k, v in d:</code> uten <code>.items()</code>. Da prøver Python å pakke ut selve nøkkelen.</VanligFeil>
      <Husk><code>for x in d</code> gir nøkler. Du kan alltid komme fra nøkkel til verdi med <code>d[x]</code>.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov4} />
        <p><code>max(d)</code> sammenligner nøklene, og <code>'c'</code> er den siste i alfabetet. At den også har størst verdi her, er tilfeldig.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
    </div>
  );
}
