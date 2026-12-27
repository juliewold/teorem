import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF12() {
  return (
    <div className="itgk-tema">
      <h3>Fra oppgavetekst til funksjon</h3>
      <ol>
        <li><b>Les.</b> Hva får jeg inn, hva skal ut, hvilken regel gjelder, og hva er spesielt?</li>
        <li><b>Løs et lite eksempel for hånd.</b> Det du gjentar, blir løkken. Det du husker, blir variabler.</li>
        <li><b>Finn mønsteret.</b> Tell, finn første, let etter brudd, plukk ut, best til nå eller grupper.</li>
        <li><b>Se etter hjelp.</b> Hvilken funksjon har du allerede?</li>
        <li><b>Skriv i steg.</b> Skjelett, løkke, regel, spesielt.</li>
        <li><b>Kontroller.</b> Form, eksempel, grenser.</li>
      </ol>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("sum([]) / len([])", "Tom liste gir deling på null"),
          rad("max([])", "Det finnes ikke noe største"),
          rad("None > 14", "Sjekk None før du sammenligner"),
          rad("None is not None and None > 14", "and stopper ved det første usanne"),
          rad("5 - 3 + 1", "Antall dager når begge er med"),
          rad("{'telt': 2}['ski']", "Nøkkelen mangler"),
          rad("{'telt': 2}.get('ski', 0)", "Reserveverdi når nøkkelen mangler"),
          rad("list({'telt': 2})", "En løkke over en ordbok gir nøkler"),
          rad("'telt'['antall']", "Løkkevariabelen er bare en tekst"),
          rad("[3, 1][:5]", "Utdrag tåler for stor grense"),
          rad("sorted({'Omar': 1, 'Eva': 1})[0]", "Først i alfabetet"),
          rad("''.split(';')", "En tom linje gir én tom tekst"),
          rad("int('')", "En tom del er ikke et tall"),
        ]}
      />

      <h3>Hvor du finner det igjen</h3>
      <p>Oppgavene i denne forelesningen bruker stoff fra hele kurset. Går du i stå, vet du hvor du skal lete:</p>
      <Tabell
        kolonner={["Forelesning", "Du brukte det til"]}
        rader={[
          ["1 og 2", "typer, omregning med int, f-strenger og de første funksjonene"],
          ["3", "regelen i oppgaven, og sjekken for det spesielle"],
          ["4", "løkker, tellere og best til nå"],
          ["5", "parametre, return, oppdeling og testing"],
          ["6 og 8", "lister, endring av det du får inn, og rader og kolonner"],
          ["7", "å dele opp linjer og sette sammen tekst"],
          ["9", "ordbøker, grupper og data i flere nivåer"],
          ["10", "filer, raise, try og data fra nettet"],
          ["11", "sortering med key, funksjon som parameter og rekursjon"],
        ]}
      />

      <h3>Git, objekter og KI</h3>
      <ul>
        <li><code>git add</code> velger hva som skal lagres, <code>git commit</code> lagrer på din egen maskin, og <code>git push</code> deler med andre.</li>
        <li>En klasse er oppskriften, og et objekt er én ting laget etter den. <code>tekst.upper()</code> kaller en metode på et objekt.</li>
        <li>Bruk bare kode fra KI som du kan forklare linje for linje og har testet selv.</li>
      </ul>

      <h3>Er du klar for oppgavesett?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Finne inn, ut, regel og det spesielle i en oppgavetekst før du skriver kode.</li>
        <li>Komme fra ytterst til innerst i en ordbok med lister og ordbøker.</li>
        <li>Skrive en funksjon som grupperer, og en som finner den beste gruppen.</li>
        <li>Skrive en funksjon som endrer dataene, og som gir ValueError når det ikke går.</li>
        <li>Lese en fil inn i riktig form, med riktige typer.</li>
        <li>Finne feil i din egen kode med papir og blyant.</li>
        <li>Løse oppgavesettet i tema 12.14 uten hjelp.</li>
      </ul>
    </div>
  );
}
