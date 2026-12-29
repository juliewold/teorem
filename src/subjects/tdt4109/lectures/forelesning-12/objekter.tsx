import { Husk, KunnskapsTag, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 12.16: kjennskap til objektorientert programmering og bruk av objekter og metoder. Å skrive egne klasser er ikke pensum.
export function TemaObjekter() {
  return (
    <div className="itgk-tema">
      <p>Du har brukt objekter siden første forelesning. Et <b>objekt</b> er data sammen med funksjonene som hører til. Teksten <code>"ida"</code> er et objekt, og <code>upper</code> hører til den: <KunnskapsTag type="grunn" /></p>
      <KodeMedUtskrift kode={PROGRAM.brukObjekter} />
      <p>Python skriver <code>class</code> når du spør om typen. En <b>klasse</b> er oppskriften, og objektene er tingene som er laget etter den. <code>[3, 1, 2]</code> og <code>[5]</code> er to objekter av klassen <code>list</code>. De har ulike data, men de samme metodene.</p>

      <h3>Hvorfor punktum?</h3>
      <p>En <b>metode</b> er en funksjon som hører til en klasse. Punktumet sier hvilket objekt den skal arbeide med:</p>
      <Tabell
        kolonner={["Kode", "Er", "Arbeider med"]}
        rader={[
          [<code>len(tall)</code>, "funksjon", "argumentet i parentesen"],
          [<code>tall.sort()</code>, "metode", "objektet foran punktumet"],
          [<code>svar.status_code</code>, "attributt, altså en verdi objektet husker", "objektet foran punktumet"],
        ]}
      />
      <p>Derfor finnes <code>sort</code> for lister og ikke for tekster. Metoden hører til klassen.</p>

      <Husk>Klassen er oppskriften. Objektet er tingen. Metoden kalles med punktum.</Husk>

      <ProvSelv svar={<>
        <p><code>linje</code> er et objekt av klassen <code>str</code>, <code>split</code> er en metode, og <code>deler</code> er et objekt av klassen <code>list</code>. <code>len</code> er en vanlig funksjon, for det står ikke noe objekt og punktum foran den.</p>
      </>}>
        <p>Pek ut objektene, metoden og den vanlige funksjonen. Hvilken klasse hører hvert objekt til?</p>
        <Kode kode={'linje = "Ida;Varden;12"\ndeler = linje.split(";")\nprint(len(deler))'} />
      </ProvSelv>
    </div>
  );
}
