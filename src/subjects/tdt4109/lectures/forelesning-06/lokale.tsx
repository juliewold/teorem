import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 6.5: hvilke variabler som finnes hvor.
export function TemaLokale() {
  return (
    <div className="itgk-tema">
      <p>En variabel som får verdi inne i en funksjon, er <b>lokal</b>. Den finnes bare der:</p>
      <KodeMedUtskrift kode={PROGRAM.lokal} />
      <p>Navnene i parentesen på <code>def</code>-linjen, <code>b</code> og <code>h</code>, kalles <b>parametre</b>. Verdiene du skriver i kallet, her 3 og 4, kalles <b>argumenter</b>. Hver parameter får verdien av argumentet på samme plass.</p>
      <p>Kallet gikk fint, og vi fikk verdien 12 ut. Men <i>navnet</i> <code>svar</code> hører til funksjonen. Når funksjonen er ferdig, forsvinner navnet, og siste linje gir <code>NameError</code>.</p>
      <p>Tenk på en funksjon som et eget rom med en tavle. Alt som skrives på tavlen, viskes ut når funksjonen er ferdig. Det eneste som kommer ut av rommet, er verdien etter <code>return</code>.</p>

      <h3>Parametre er også lokale</h3>
      <p>Her heter variabelen <code>x</code> både inne i funksjonen og utenfor. Kolonnen «Hvor» viser hvilken av dem det gjelder:</p>
      <Sporing kode={PROGRAM.sammeNavn} />
      <p>Kallet <code>dobbel(x)</code> sender verdien 5 inn. Funksjonen lager sin egen <code>x</code> og ganger den med 2. Den andre <code>x</code>, i hovedprogrammet, blir ikke rørt og er fortsatt 5.</p>
      <Husk>Like navn i to funksjoner er to ulike variabler. En linje som <code>x = …</code> inne i en funksjon endrer aldri <code>x</code> utenfor.</Husk>

      <h3>Hver funksjon har sitt eget rom</h3>
      <p>Det samme gjelder når en funksjon kaller en annen. Her finnes det tre variabler som heter <code>t</code>:</p>
      <Sporing kode={PROGRAM.toFunksjoner} />
      <p>Når <code>f</code> er ferdig, fortsetter <code>g</code> med sin egen <code>t</code>, som fortsatt er 20. Derfor blir svaret 21 + 20 = 41.</p>
      <p>Dette er en stor fordel. Du kan skrive en funksjon uten å tenke på hvilke navn som er brukt andre steder i programmet.</p>

      <h3>Hvert kall starter på nytt</h3>
      <KodeMedUtskrift kode={PROGRAM.hvertKall} />
      <p>Funksjonen kalles tre ganger, men svaret er 1. Hver gang lages en ny <code>antall</code> som starter på 0. Skal noe huskes mellom kallene, må det sendes inn som argument og returneres.</p>
      <VanligFeil>Det er lett å blande sammen variabler med samme navn. Skriv navnet på funksjonen foran i sporingen din, for eksempel «f: a = 5» og «hoved: a = 1».</VanligFeil>

      <ProvSelv svar={<>
        <p>Kallet er <code>f(b, a)</code>, altså <code>f(4, 1)</code>. Inne i funksjonen er derfor <code>a</code> lik 4 og <code>b</code> lik 1. Det er plassen i parentesen som bestemmer, ikke navnet.</p>
        <SporingSvar kode={PROGRAM.prov1} />
      </>}>
        <p>Hva skrives ut? Pass på rekkefølgen i kallet.</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
