import { Tabell } from "../shared/innhold";
import { Eks, LesMer, Par, Tema, Uttrykk } from "./deler";
import { rad } from "./rad";

// Det som går på tvers av forelesningene: forskjeller, mønstre, feilmeldinger og den siste kontrollen.

export function Samlinger() {
  return (
    <>
      <Tabell
        kolonner={["", "Tekst", "Liste", "Tuppel", "Ordbok", "Mengde", "Array"]}
        rader={[
          ["Skrives", <code>"ab"</code>, <code>[1, 2]</code>, <code>(1, 2)</code>, <code>{'{"a": 1}'}</code>, <code>{"{1, 2}"}</code>, <code>np.array(…)</code>],
          ["Tom", <code>""</code>, <code>[]</code>, <code>()</code>, <code>{"{}"}</code>, <code>set()</code>, <code>np.array([])</code>],
          ["Slå opp med", "plass", "plass", "plass", "nøkkel", "bare in", "plass"],
          ["Kan endres", "nei", "ja", "nei", "ja", "ja", "ja, men ikke lengden"],
          ["Like verdier", "ja", "ja", "ja", "ikke nøkler", "nei", "ja"],
          ["Kan være nøkkel", "ja", "nei", "ja", "nei", "nei", "nei"],
        ]}
      />
      <p><b>Velg slik:</b> oppslag på navn eller kode: ordbok. Ulike eller felles verdier: mengde. Regning på mange tall: array. Faste par: tuppel. Ellers liste.</p>
      <LesMer temaer={["10.9"]} />
    </>
  );
}

export function Operatorer() {
  return (
    <>
      <p>Finn typen før du regner. Det samme tegnet gjør ulike ting:</p>
      <Uttrykk rader={[
        rad("2 + 3", "Tall legges sammen"),
        rad("'2' + '3'", "Tekst skjøtes"),
        rad("[1, 2] + [3, 4]", "Lister settes etter hverandre"),
        rad("np.array([1, 2]) + [3, 4]", "En array regner plass for plass"),
        rad("[1, 2] * 2", "Listen gjentas"),
        rad("np.array([1, 2]) * 2", "Hvert tall ganges"),
        rad("[1, 2] - [2]", "Lister har ikke minus"),
        rad("{1, 2} - {2}", "Mengder har minus, men ikke +"),
        rad("'an' in 'banan'", "Tekst: leter etter en del av teksten"),
        rad("[1] in [1, 2]", "Liste: leter etter ett element"),
      ]} />
      <LesMer temaer={["1.2", "6.3", "7.5", "8.2", "10.2"]} />
    </>
  );
}

export function EndrerEllerNytt() {
  return (
    <>
      <p>Spør alltid: Endrer kallet verdien, eller må jeg ta vare på svaret?</p>
      <Tabell
        kolonner={["", "Eksempler", "Slik bruker du det"]}
        rader={[
          [<b>Endrer, og gir None</b>, <><code>append</code>, <code>extend</code>, <code>insert</code>, <code>remove</code>, <code>sort</code>, <code>reverse</code>, <code>add</code>, <code>update</code>, <code>resize</code></>, <code>a.sort()</code>],
          [<b>Endrer, og gir en verdi</b>, <><code>pop</code> på liste og ordbok</>, <code>siste = a.pop()</code>],
          [<b>Endrer ikke, gir noe nytt</b>, <>alle tekstmetoder, <code>sorted</code>, <code>copy</code>, <code>round</code>, <code>np.append</code>, <code>+</code> og utdrag av lister</>, <code>a = sorted(a)</code>],
        ]}
      />
      <LesMer temaer={["6.3", "7.3", "8.3"]} />
    </>
  );
}

export function Forveksles() {
  return (
    <Tabell
      kolonner={["Dette", "gjør", "Men dette", "gjør", "Tema"]}
      rader={[
        [<code>=</code>, "gir en verdi til et navn", <code>==</code>, "sammenligner", <Tema nr="3.1" />],
        [<code>/</code>, "vanlig deling", <code>//</code>, "hele ganger", <Tema nr="2.2" />],
        [<code>print</code>, "viser på skjermen", <code>return</code>, "gir svaret til den som kalte", <Tema nr="6.3" />],
        [<code>f</code>, "selve funksjonen", <code>f(x)</code>, "svaret", <Tema nr="12.10" />],
        [<code>range(1, 6)</code>, "6 er ikke med", <code>randint(1, 6)</code>, "6 er med", <Tema nr="5.3" />],
        [<code>append</code>, "legger til ett element", <code>extend</code>, "legger til hvert element i en liste", <Tema nr="8.2" />],
        [<code>remove(x)</code>, "fjerner en verdi", <code>pop(i)</code>, "fjerner fra en plass, og gir verdien", <Tema nr="8.2" />],
        [<code>b = a</code>, "samme liste", <code>b = a.copy()</code>, "en egen liste", <Tema nr="8.6" />],
        [<code>find</code>, "−1 når teksten ikke finnes", <code>index</code>, "ValueError", <Tema nr="7.6" />],
        [<code>split()</code>, "deler på all luft", <code>split(" ")</code>, "deler på ett og ett mellomrom", <Tema nr="7.10" />],
        [<code>arange</code>, "siste tall er steget", <code>linspace</code>, "siste tall er antallet", <Tema nr="13.2" />],
        [<code>reshape</code>, "gir en array", <code>np.resize</code>, "gir en ny array, og lar a være", <Tema nr="13.5" />],
        [<code>d[k]</code>, "KeyError når nøkkelen mangler", <code>d.get(k)</code>, "None når nøkkelen mangler", <Tema nr="10.3" />],
        [<code>json.load</code>, "leser fra en fil", <code>json.loads</code>, "leser fra en tekst", <Tema nr="11.12" />],
        [<code>"w"</code>, "skriver over filen", <code>"a"</code>, "legger til på slutten", <Tema nr="11.4" />],
        [<code>svar.text</code>, "en tekst", <code>svar.json()</code>, "en ordbok eller liste", <Tema nr="11.13" />],
      ]}
    />
  );
}

export function Monstre() {
  return (
    <>
      <p>Hva skal ut? Det bestemmer mønsteret. Se på startverdien, og på hvor <code>return</code> står:</p>
      <Par>
        <Eks navn="monsterTell" tittel="«Hvor mange»: tell" />
        <Eks navn="monsterForste" tittel="«Finn en som»: finn første" />
        <Eks navn="monsterPlukk" tittel="«Alle som»: plukk ut" />
        <Eks navn="monsterBrudd" tittel="«Stemmer det for alle»: let etter brudd" />
      </Par>
      <p>«Gjelder det <i>minst én</i>?» er speilbildet: <code>return True</code> i løkken, og <code>return False</code> etter.</p>
      <Eks navn="monsterBest" tittel={<>«Størst», «billigst», «flest»: best til nå. Start med <code>None</code>.</>} />
      <Eks navn="monsterNaboer" tittel="«To etter hverandre»: sammenlign naboer, og stopp ett hakk før slutten" />
      <Eks navn="monsterNostet" tittel="«Per lag» i nøstede data: ytre løkke over nøklene, indre over listen" />
      <p>«For hver» uten ferdige grupper løses med telling eller gruppering i en ordbok, som i del 9.</p>
      <LesMer temaer={["12.4", "12.8", "12.9", "12.10", "12.11"]} />
    </>
  );
}

export function Feilmeldinger() {
  return (
    <>
      <Uttrykk tittel="Betyr" rader={[
        rad("navnet + 1", "Navnet har ingen verdi. Ofte en skrivefeil."),
        rad("'2' + 2", "Typene passer ikke sammen"),
        rad("int('to')", "Riktig type, men innholdet kan ikke brukes"),
        rad("[4, 8][2]", "Plassen finnes ikke"),
        rad("{'te': 30}['kaffe']", "Nøkkelen finnes ikke"),
        rad("(1, 2).append(3)", "Verdien har ikke denne metoden"),
        rad("5 / 0", "Deling på null"),
        rad("5 =< 6", "Koden er skrevet feil. Ingenting kjøres."),
      ]} />
      <p>I tillegg: <code>UnboundLocalError</code> når <code>x += 1</code> står i en funksjon og <code>x</code> er global, <code>FileNotFoundError</code> når filen mangler, og <code>RecursionError</code> når rekursjonen aldri stopper.</p>
      <LesMer temaer={["10.5", "10.6"]} />
    </>
  );
}

export function SisteSjekk() {
  return (
    <>
      <h3>Når du leser kode</h3>
      <ul>
        <li>Skriv en tabell med én kolonne per variabel, og én rad per runde.</li>
        <li>Skriv opp typen. Er det <code>3</code>, <code>3.0</code> eller <code>"3"</code>?</li>
        <li>Er grensen med? Sjekk <code>range</code>, slicing og <code>{"<"}</code> mot <code>{"<="}</code>.</li>
        <li>Viser to navn til samme liste?</li>
        <li>Finnes det en vei gjennom funksjonen uten <code>return</code>?</li>
      </ul>
      <h3>Når du skriver kode</h3>
      <ul>
        <li>Navn, parametre og <code>return</code> er nøyaktig som i oppgaven. Ingen <code>print</code> når den ber om retur.</li>
        <li>Startverdien står før løkken, og <code>return svar</code> etter den.</li>
        <li>Tekst er gjort om til tall før du regner.</li>
        <li>Tom liste, manglende nøkkel og <code>None</code> er tenkt på.</li>
        <li>Du bruker funksjonene fra tidligere deloppgaver, også når du ikke fikk dem til.</li>
      </ul>
      <LesMer temaer={["2.10", "12.7", "12.13", "12.14"]} />
    </>
  );
}
