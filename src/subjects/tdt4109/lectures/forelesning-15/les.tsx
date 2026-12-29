import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Oppgavetekst } from "../shared/oppgave";

// Tema 15.1: fra oppgavetekst til krav.
export function TemaLes() {
  return (
    <div className="itgk-tema">
      <p>Du har nå gått gjennom det meste av pensum i Python. Det som ofte er vanskeligst, er å komme fra en tekst til den første linjen med kode. I de tre første temaene tar vi én oppgave hele veien, i den rekkefølgen du kan bruke selv.</p>
      <p>Les teksten én gang uten å tenke på kode. Les den så en gang til, og marker det som må bli til noe i koden:</p>
      <Oppgavetekst
        tekst="Skriv funksjonen {dager_over(forbruk, grense)}, der {forbruk er en ordbok} med dager som nøkler og strømforbruk i kWh som verdier. Funksjonen skal {returnere en liste} med dagene der forbruket var {høyere enn grensen}. {Er forbruket None, ble det ikke målt}, og dagen skal ikke være med."
        krav={[
          <>linjen med <code>def</code>. Navnet og rekkefølgen på parametrene må være nøyaktig slik</>,
          <>en løkke gjennom ordboken, der <code>forbruk[dag]</code> gir verdien</>,
          <><code>svar = []</code> først og <code>return svar</code> sist</>,
          <><code>&gt;</code>, ikke <code>&gt;=</code>. Forbruk likt grensen er ikke med</>,
          <>en sjekk som må komme før sammenligningen</>,
        ]}
      />

      <h3>Fire spørsmål</h3>
      <p>Alle oppgaver om å skrive en funksjon kan deles i de samme fire spørsmålene. Skriv svarene på kladdearket:</p>
      <Tabell
        kolonner={["Spørsmål", "Svar her"]}
        rader={[
          [<b>Hva får jeg inn?</b>, "en ordbok fra tekst til tall eller None, og et tall"],
          [<b>Hva skal ut?</b>, "en liste med tekster"],
          [<b>Hvilken regel gjelder?</b>, "ta med dagen når tallet er høyere enn grensen"],
          [<b>Hva er spesielt?</b>, "None skal hoppes over"],
        ]}
      />
      <p>Det andre spørsmålet er det viktigste. Når du vet at en liste skal ut, vet du allerede den første og den siste linjen i funksjonen.</p>

      <h3>Ord som bestemmer koden</h3>
      <Tabell
        kolonner={["Står det", "betyr det"]}
        rader={[
          ["returner", <><code>return</code>. Ikke <code>print</code></>],
          ["skriv ut", <><code>print</code>. Funksjonen gir da None</>],
          ["oppdater, endre, legg til i", "listen eller ordboken du fikk inn, skal være annerledes etterpå"],
          ["en ny liste", "det du fikk inn, skal være uendret"],
          ["over, mer enn, høyere enn", <code>&gt;</code>],
          ["minst, fra og med", <code>&gt;=</code>],
          ["høyst, til og med", <code>&lt;=</code>],
          ["hvis ingen finnes", "et eget tilfelle, og teksten sier hva som skal gis"],
          ["du kan anta at", "dette trenger du ikke sjekke"],
        ]}
      />
      <p>Oppgaven har ofte et eksempel med et kall og et svar. Bruk det til å kontrollere at du har forstått regelen. Men skriv aldri tall eller navn fra eksemplet inn i funksjonen, for den blir prøvd med andre data.</p>
      <VanligFeil>Å skrive ut svaret når teksten sier «returner». Det ser riktig ut på skjermen, men funksjonen som kaller din, får None.</VanligFeil>
      <Husk>Inn, ut, regel, spesielt.</Husk>

      <ProvSelv svar={<>
        <p><b>Inn:</b> en liste med tekster og et heltall. <b>Ut:</b> én tekst, eller None. <b>Regel:</b> blant navnene med høyst <code>maks</code> tegn (<code>&lt;=</code>), velg det lengste. <b>Spesielt:</b> ingen navn er korte nok, og da skal None ut. Det gjelder også en tom liste. Er to like lange, skal det første velges, så sammenligningen må være <code>&gt;</code>.</p>
      </>}>
        <p>Svar på de fire spørsmålene, uten å skrive kode:</p>
        <p><i>Et navneskilt har plass til et bestemt antall tegn. Skriv funksjonen <code>lengste_navn(navneliste, maks)</code>, som returnerer det lengste navnet med høyst <code>maks</code> tegn. Er flere like lange, returneres det første av dem. Passer ingen navn, returneres None.</i></p>
      </ProvSelv>
    </div>
  );
}
