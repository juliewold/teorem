import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { FILER, PROGRAM } from "./eksempler";

const fil = (navn: keyof typeof FILER) => Object.values(FILER[navn] ?? {})[0].trimEnd();

// Tema 13.6: les tall fra fil, og endre dem i en løkke.
export function TemaFil() {
  return (
    <div className="itgk-tema">
      <p>Måledata ligger ofte i en fil med ett rutenett av tall. Filen <code>nedbor.txt</code> har to linjer:</p>
      <pre className="itgk-fil">{fil("last")}</pre>
      <p><code>np.loadtxt</code> leser hele filen til en array. Hver linje blir en rad:</p>
      <KodeMedUtskrift kode={PROGRAM.last} filer={FILER.last} />
      <p>Tallene blir <code>float</code>. Har filen bare én linje eller én kolonne, får du en array med én dimensjon.</p>

      <h3>Komma og overskrift</h3>
      <p>Mange filer har komma mellom tallene og en overskrift på den første linjen:</p>
      <pre className="itgk-fil">{fil("lastKomma")}</pre>
      <p><code>delimiter</code> sier hva som skiller tallene, og <code>skiprows</code> hvor mange linjer som skal hoppes over:</p>
      <KodeMedUtskrift kode={PROGRAM.lastKomma} filer={FILER.lastKomma} />
      <p><code>np.savetxt("ut.txt", data)</code> skriver en array til fil. Andre måter å lese og skrive filer på kommer i forelesning 11.</p>

      <h3>Endre dataene i en løkke</h3>
      <p>Dette går igjen i mange oppgaver. Går du gjennom en array med <code>for</code>, er <code>rad</code> ikke en kopi, men en del av arrayen selv. Endrer du en plass i raden, endres dataene:</p>
      <KodeMedUtskrift kode={PROGRAM.endreRad} filer={FILER.endreRad} />
      <p>Men gir du et <i>navn</i> en ny verdi, skjer det ingenting med dataene:</p>
      <KodeMedUtskrift kode={PROGRAM.endreVerdi} filer={FILER.endreVerdi} />
      <p><code>verdi = 0</code> flytter bare navnet <code>verdi</code> til et annet tall. Skal du endre en rute, må du ha en indeks til venstre for likhetstegnet:</p>
      <KodeMedUtskrift kode={PROGRAM.endrePlass} filer={FILER.endrePlass} />
      <p>Hver rad får trukket fra sin minste verdi. Merk at <code>minst</code> regnes ut <i>før</i> den indre løkken. Hadde <code>np.min(rad)</code> stått inne i den, kunne den endret seg underveis.</p>
      <Tabell
        kolonner={["I løkken står det", "Endres dataene?"]}
        rader={[[<code>rad[k] = 0</code>, "Ja, en plass får ny verdi"], [<code>rad[k] -= 1</code>, "Ja"], [<code>data[r, k] = 0</code>, "Ja"], [<code>verdi = 0</code>, "Nei, bare navnet flyttes"], [<code>rad = rad - 1</code>, "Nei, det lages en ny array"]]}
      />
      <VanligFeil>Å tro at <code>for verdi in rad: verdi = 0</code> nullstiller raden.</VanligFeil>
      <Husk>Klammer til venstre for <code>=</code> endrer dataene. Et navn alene gjør det ikke.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov11} filer={FILER.prov11} />
        <p>Hver kolonne blir delt på den største verdien sin. Den største blir derfor 1.</p>
      </>}>
        <p>Filen inneholder nå linjene <code>4 0 10</code> og <code>8 3 5</code>. Hva gjør løkken, og hva skrives ut?</p>
        <Kode kode={PROGRAM.prov11} />
      </ProvSelv>
    </div>
  );
}
