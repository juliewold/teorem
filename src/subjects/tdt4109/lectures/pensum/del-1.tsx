import { Tabell } from "../shared/innhold";
import { Rangelinje } from "../shared/lokker";
import { Metoder, Navnefigur, Utdrag } from "../shared/samlinger";
import { Tallinje } from "../shared/valg";
import { Eks, Eksempel, LesMer, Par, Tema, Uttrykk } from "./deler";
import { PROGRAM } from "./eksempler";
import { rad } from "./rad";

// Forelesning 1 til 6 i pensumoppsummeringen.

export function Del1() {
  return (
    <>
      <Tabell
        kolonner={["Type", "Skrives", "False når"]}
        rader={[
          [<b>int</b>, <code>42</code>, <code>0</code>],
          [<b>float</b>, <><code>3.0</code> eller <code>1e3</code></>, <code>0.0</code>],
          [<b>str</b>, <><code>"42"</code> eller <code>'42'</code></>, <><code>""</code> (tom tekst)</>],
          [<b>bool</b>, <><code>True</code> eller <code>False</code></>, <code>False</code>],
          [<b>NoneType</b>, <code>None</code>, "alltid"],
        ]}
      />
      <Uttrykk rader={[
        rad("17 / 5", "Vanlig deling. Svaret er alltid float."),
        rad("17 // 5", "Hele ganger 5 går opp i 17"),
        rad("17 % 5", "Resten"),
        rad("2 ** 3", "Potens"),
        rad("-3 ** 2", "Potensen går før minustegnet"),
        rad("7 % 2 == 1", "Er tallet et oddetall?"),
      ]} />
      <p><b>Rekkefølgen:</b> <code>()</code>, <code>**</code>, minus foran, <code>* / // %</code>, <code>+ -</code>, sammenligning og <code>in</code>, <code>not</code>, <code>and</code>, <code>or</code>. På samme nivå går du fra venstre.</p>
      <h3>Fra én type til en annen</h3>
      <Uttrykk rader={[
        rad("int(8.9)", "Kutter desimalene, runder ikke av"),
        rad("int('8.9')", <>Teksten er ikke et heltall. Bruk <code>int(float(…))</code>.</>),
        rad("'3' + 4", "Tekst og tall kan ikke legges sammen"),
        rad("'3' * 4", "Teksten gjentas"),
        rad("bool('False')", "Bare tom tekst er False"),
        rad("round(2.5)", "Midt mellom to heltall: til partallet"),
      ]} />
      <p>Høyre side av <code>=</code> regnes ut først. Derfor kan du bytte to verdier på én linje:</p>
      <Eksempel navn="bytt" />
      <LesMer temaer={["1.2", "1.3", "1.4", "1.7", "1.8"]} />
    </>
  );
}

export function Del2() {
  return (
    <>
      <ul>
        <li><code>input</code> gir alltid <b>str</b>. Gjør om før du regner.</li>
        <li><code>return</code> sender svaret til den som kalte. <code>print</code> viser det bare på skjermen.</li>
        <li>En funksjon uten <code>return</code> gir <code>None</code>.</li>
      </ul>
      <Eksempel navn="innUt" />
      <Uttrykk tittel="Hva koden gjør" rader={[
        rad("f'{3.14159:.2f}'", "To desimaler. Svaret er tekst."),
        rad("f'{0.256:.1%}'", "Prosent"),
        rad("f'{7:>4}'", "Fire tegn bredt, til høyre"),
        rad("f'{1500000:,}'", "Tusenskille"),
        rad("round(12.5, 2)", "Et tall, uten ekstra nuller"),
      ]} />
      <p><code>print(a, b, sep="-", end="")</code>: <code>sep</code> står mellom verdiene, og <code>end</code> erstatter linjeskiftet.</p>
      <LesMer temaer={["2.2", "2.4", "2.6", "2.7", "2.8"]} />
    </>
  );
}

export function Del3() {
  return (
    <>
      <p>I en kjede vinner den <b>første</b> sanne betingelsen. Flere <code>if</code> etter hverandre sjekkes hver for seg:</p>
      <Par>
        <Eks navn="kjede" tittel={<><code>elif</code>: én gren</>} />
        <Eks navn="flereIf" tittel={<>Flere <code>if</code>: den siste sanne overskriver</>} />
      </Par>
      <h3>Intervaller, <code>and</code>, <code>or</code> og <code>not</code></h3>
      <Tallinje navn="x" fra={0} til={9} uttrykk={["3 <= x < 7", "x >= 3 and x < 7", "x < 3 or x >= 7", "not 3 <= x < 7"]} />
      <p>Når du snur en betingelse med <code>not</code>, blir <code>and</code> til <code>or</code>, og <code>{">="}</code> til <code>{"<"}</code>.</p>
      <h3>Fallgruver</h3>
      <Uttrykk rader={[
        rad("5 == 1 or 2", <>Skriv <code>x == 1 or x == 2</code>, eller <code>x in [1, 2]</code></>),
        rad("False and 1 / 0 > 1", "Høyre side blir ikke regnet ut"),
        rad("True or True and False", "and går før or"),
        rad("'10' < '9'", "Tekst sammenlignes tegn for tegn"),
        rad("'Zebra' < 'ape'", "Store bokstaver kommer før små"),
        rad("'5' == 5", "Tekst og tall er aldri like, men det gir ingen feil"),
      ]} />
      <LesMer temaer={["3.3", "3.4", "3.5", "3.7"]} />
    </>
  );
}

export function Del4() {
  return (
    <>
      <p>Bruk <code>for</code> når du vet hva du skal gå gjennom, og <code>while</code> når du skal fortsette til noe skjer.</p>
      <Par>
        <Eks navn="forLokke" tittel={<><code>for</code> henter neste verdi selv</>} />
        <Eks navn="whileLokke" tittel={<><code>while</code> må ha start og oppdatering</>} />
      </Par>
      <h3><code>range(start, stopp, steg)</code></h3>
      <Rangelinje fra={0} til={9} rekker={["range(4)", "range(2, 6)", "range(1, 9, 3)", "range(5, 0, -1)"]} />
      <p>Starten er med, stoppen er aldri med. Nedover trenger du <code>-1</code> som steg.</p>
      <Tabell
        kolonner={["Ord", "Hva det avslutter"]}
        rader={[
          [<code>continue</code>, "denne runden"],
          [<code>break</code>, "den innerste løkken"],
          [<code>return</code>, "hele funksjonen, også midt i en løkke"],
        ]}
      />
      <h3>Løkke i løkke, og tall siffer for siffer</h3>
      <Par>
        <Eks navn="nostet" tittel="Hele den indre går for hver ytre runde" />
        <Eks navn="siffer" tittel={<><code>% 10</code> gir siste siffer, <code>// 10</code> fjerner det</>} />
      </Par>
      <h3>Fallgruver</h3>
      <Tabell
        kolonner={["Feil", "Hva skjer"]}
        rader={[
          ["Startverdien står inne i løkken", "Svaret nullstilles hver runde"],
          [<><code>return</code> har for mye innrykk</>, "Bare første runde blir med"],
          [<><code>while</code> uten oppdatering</>, "Løkken stopper aldri"],
          [<><code>range(len(t))</code> sammen med <code>t[i + 1]</code></>, <><code>IndexError</code> i siste runde. Bruk <code>len(t) - 1</code>.</>],
        ]}
      />
      <LesMer temaer={["4.2", "4.4", "4.5", "4.7", "4.8", "4.9"]} />
    </>
  );
}

export function Del5() {
  return (
    <>
      <Eksempel navn="toSvar" />
      <ul>
        <li><code>return a, b</code> gir en tuppel. Antall navn på venstre side må stemme.</li>
        <li>Parametre med standardverdi står sist: <code>def f(b, a=1)</code>.</li>
        <li>Navngitte argumenter kan stå i valgfri rekkefølge, men etter de vanlige.</li>
      </ul>
      <h3>Hva kan en funksjon endre utenfor seg selv?</h3>
      <Par>
        <Eks navn="lokal" tittel={<>En ny verdi er lokal: den ytre <code>x</code> er urørt</>} />
        <Eks navn="endrerListe" tittel="En liste kan endres. En ny liste merkes ikke." />
      </Par>
      <Tabell
        kolonner={["Fallgruve", "Hva skjer", "Gjør i stedet"]}
        rader={[
          [<><code>x += 1</code> når <code>x</code> er global</>, <code>UnboundLocalError</code>, <>send inn <code>x</code>, og returner den nye verdien</>],
          [<><code>dobbel(x)</code> på en egen linje</>, "Svaret forsvinner", <code>x = dobbel(x)</code>],
          [<><code>if er_partall:</code> uten kall</>, "Alltid sant", <code>if er_partall(n):</code>],
          [<>En gren uten <code>return</code></>, <>Svaret blir <code>None</code></>, "return i alle tilfeller"],
        ]}
      />
      <LesMer temaer={["5.1", "5.2", "5.3", "5.4", "5.5"]} />
    </>
  );
}

export function Del6() {
  return (
    <>
      <h3>Slicing: <code>[start:stopp:steg]</code></h3>
      <Utdrag navn="a" uttrykk="[10, 20, 30, 40, 50]" utdrag={["1:3", ":2", "-2:", "::2", "::-1"]} />
      <p>Stoppen er ikke med. Slicing virker likt på lister, tekst og tupler, og gir aldri <code>IndexError</code>.</p>
      <h3>Listemetodene</h3>
      <p>Hver rad starter med <code>a = [5, 2, 8]</code>. Bare <code>pop</code> gir noe tilbake av dem som endrer listen:</p>
      <Metoder navn="a" start="[5, 2, 8]" kall={[
        ["a.append(3)", "legger til sist"],
        ["a.insert(1, 7)", "setter inn på plass 1"],
        ["a.extend([3, 4])", "legger til hvert element"],
        ["a.pop()", "fjerner siste, og gir det"],
        ["a.pop(0)", "fjerner fra en plass"],
        ["a.remove(8)", "fjerner en verdi"],
        ["a.sort()", "sorterer listen"],
        ["sorted(a)", "gir en ny, sortert liste"],
        ["a.index(8)", "plassen til en verdi"],
      ]} />
      <h3>To navn på samme liste</h3>
      <Eksempel navn="sammeListe" />
      <Navnefigur kode={PROGRAM.sammeListe} linjer={[4]} />
      <h3>Gå gjennom, bygg og fjern</h3>
      <Par>
        <Eks navn="plassOgVerdi" tittel="Trenger du plassen? Bruk range(len(…))" />
        <Eks navn="fjern" tittel="Fjern bakfra, så hopper du ikke over noen" />
      </Par>
      <Eksempel navn="uttrykk" />
      <h3>Fallgruver</h3>
      <Uttrykk rader={[
        rad("[1, 2].append(3)", <>Skriv aldri <code>a = a.append(3)</code></>),
        rad("[1, 2, 3][3]", "Siste plass er 2"),
        rad("[1, 2, 3][3:]", "Et utdrag blir tomt i stedet for å gi feil"),
        rad("(5)", "Et tall. En tuppel med ett element trenger komma: (5,)"),
        rad("[[1, 2], [3, 4]][1][0]", "Først rad, så plass i raden"),
      ]} />
      <p><code>[[0] * 3] * 2</code> gir to navn på den <i>samme</i> raden. Bygg tabellen med en løkke (<Tema nr="6.10" />).</p>
      <LesMer temaer={["6.3", "6.5", "6.6", "6.7", "6.8", "6.9", "6.10"]} />
    </>
  );
}
