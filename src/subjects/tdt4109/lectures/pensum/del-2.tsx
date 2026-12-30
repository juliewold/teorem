import { Rutenett, Splitt } from "../shared/arrays";
import { Tabell } from "../shared/innhold";
import { Rekursjon } from "../shared/kall";
import { Kode } from "../shared/kode";
import { Jsonvei, Mengdefigur, Ordbokfigur } from "../shared/ordboker";
import { Metoder, Navnefigur, Utdrag } from "../shared/samlinger";
import { FL_BASE } from "../routes";
import { Eks, Eksempel, LesMer, Par, Tema, Uttrykk } from "./deler";
import { GRAF, PROGRAM } from "./eksempler";
import { rad } from "./rad";

// Forelesning 7 til 15 i pensumoppsummeringen.

export function Del7() {
  return (
    <>
      <p>Tekst kan ikke endres. Metodene gir et <b>nytt</b> svar, så ta vare på det: <code>s = s.strip()</code>.</p>
      <Uttrykk tittel="Hva metoden gjør" rader={[
        rad("' Hei\\n'.strip()", "Fjerner luft og linjeskift i endene"),
        rad("'Hei'.lower()", "Små bokstaver. upper() gir store."),
        rad("'banan'.replace('a', 'o')", "Bytter ut alle"),
        rad("'banan'.count('a')", "Teller"),
        rad("'banan'.find('n')", "Første plass. Gir −1 når teksten ikke finnes."),
        rad("'42'.isdigit()", "Bare siffer? isalpha() sjekker bokstaver."),
        rad("'bil.png'.endswith('.png')", "startswith() sjekker starten"),
        rad("'a,b'.split(',')", "Fra tekst til liste"),
        rad("'-'.join(['a', 'b'])", "Fra liste til tekst. Limet står først."),
      ]} />
      <h3>Del en linje, og gjør om tallene</h3>
      <Splitt uttrykk="'Ida;12;Oslo'" skille=";" />
      <Eksempel navn="delLinje" />
      <h3>Bygg en ny tekst</h3>
      <Eksempel navn="byggTekst" />
      <h3>Fallgruver</h3>
      <Uttrykk rader={[
        rad("'-5'.isdigit()", "Minus og punktum er ikke siffer"),
        rad("'a  b'.split(' ')", <>To mellomrom gir en tom del. <code>split()</code> gjør ikke det.</>),
        rad("'-'.join([1, 2])", <>Bare tekst kan settes sammen. Bruk <code>str(x)</code> på hvert tall.</>),
        rad("float('2,5')", "Python bruker punktum"),
        rad("len('a\\n')", "Linjeskiftet er ett tegn"),
      ]} />
      <LesMer temaer={["7.3", "7.4", "7.6", "7.8", "7.9", "7.10"]} />
    </>
  );
}

export function Del8() {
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
      <LesMer temaer={["8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7", "8.8", "8.9"]} />
    </>
  );
}

export function Del9() {
  return (
    <>
      <p>En liste med lister er et rutenett. Første tall er raden, andre tall er plassen i raden:</p>
      <Uttrykk rader={[
        rad("[[1, 2, 3], [4, 5, 6]][1][2]", "Rad 1, plass 2"),
        rad("len([[1, 2, 3], [4, 5, 6]])", "Antall rader"),
        rad("len([[1, 2, 3], [4, 5, 6]][0])", "Antall kolonner, når alle rader er like lange"),
      ]} />
      <p><code>[[0] * 3] * 2</code> gir to navn på den <i>samme</i> raden. Bygg tabellen med en løkke (<Tema nr="9.1" />).</p>
      <h3>Rader eller kolonner?</h3>
      <p>Det du vil ha ett svar per, står i den ytre løkken:</p>
      <Par>
        <Eks navn="radsum" tittel="Én sum per rad" />
        <Eks navn="kolonnesum" tittel="Én sum per kolonne" />
      </Par>
      <LesMer temaer={["9.1", "9.2", "9.3", "9.4"]} />
    </>
  );
}

export function Del10() {
  return (
    <>
      <Uttrykk tittel="Husk" rader={[
        rad("{'te': 30}['te']", "Slår opp på nøkkelen"),
        rad("{'te': 30}['kaffe']", "Nøkkelen mangler"),
        rad("{'te': 30}.get('kaffe', 0)", "Reserveverdi når nøkkelen mangler"),
        rad("'te' in {'te': 30}", "in leter blant nøklene"),
        rad("30 in {'te': 30}", <>Verdiene ligger i <code>d.values()</code></>),
        rad("{'te': 30}.pop('te')", "Fjerner nøkkelen, og gir verdien"),
      ]} />
      <p><code>d[k] = v</code> setter inn en ny nøkkel eller endrer verdien til en som finnes.</p>
      <Eksempel navn="gjennomOrdbok" />
      <h3>Telle og gruppere</h3>
      <Par>
        <Eks navn="tell" tittel={<>Telle: <code>get</code> med 0</>} />
        <Eks navn="grupper" tittel="Gruppere: tom liste første gang" />
      </Par>
      <h3>Nøstede data: ett par klammer per nivå</h3>
      <Ordbokfigur uttrykk="{'Oslo': {'temp': -4, 'vind': [6, 9]}, 'Bodø': {'temp': 2, 'vind': [11, 14]}}" sti={["'Bodø'", "'vind'"]} />
      <p>Den markerte veien er <code>d["Bodø"]["vind"]</code>. Legg til <code>[0]</code> for å få 11.</p>
      <h3>Mengder</h3>
      <Mengdefigur a="{1, 2, 3}" b="{3, 4}" />
      <p>En mengde har ingen like verdier og ingen plassnumre. Tom mengde er <code>set()</code>, for <code>{"{}"}</code> er en tom ordbok. <code>len(set(liste))</code> teller de ulike.</p>
      <LesMer temaer={["10.1", "10.2", "10.3", "10.4", "10.5", "10.6", "10.7", "10.8"]} />
    </>
  );
}

export function Del11() {
  return (
    <>
      <p>Alt i en fil er tekst, og linjene slutter med <code>\n</code>. Derfor: <b>strip, split, gjør om</b>.</p>
      <Eksempel navn="lesFil" />
      <p><code>f.readline()</code> før løkken hopper over overskriften.</p>
      <Eksempel navn="skrivFil" />
      <Tabell
        kolonner={["Kode", "Gir"]}
        rader={[
          [<code>open(navn)</code>, <>leser. <code>FileNotFoundError</code> når filen mangler</>],
          [<code>open(navn, "w")</code>, "skriver, og sletter det som sto der"],
          [<code>open(navn, "a")</code>, "legger til på slutten"],
          [<code>f.read()</code>, "hele filen som én tekst"],
          [<code>f.readlines()</code>, "en liste med linjer"],
        ]}
      />
      <h3>Unntak</h3>
      <ul>
        <li>Ved en feil hopper Python over resten av <code>try</code>, til den første <code>except</code> som passer.</li>
        <li><code>try</code> <i>inne i</i> løkken: bare denne runden avbrytes. <i>Rundt</i> løkken: hele løkken avbrytes.</li>
        <li><code>raise</code> avslutter funksjonen og gir feilen til den som kalte.</li>
      </ul>
      <Par>
        <Eks navn="hoppOver" tittel="Hopp over det som ikke går" />
        <Eks navn="raise" tittel={<>Si fra med <code>raise</code></>} />
      </Par>
      <h3>Hent data fra nettet: hent, sjekk, tolk, bruk</h3>
      <Eksempel navn="hent" />
      <p><code>svar.text</code> er en tekst, og <code>svar.json()</code> er en ordbok eller liste. 404 gir <b>ikke</b> et unntak, så du må sjekke statuskoden. Manglende nett gir et unntak.</p>
      <h3>JSON</h3>
      <Jsonvei />
      <p>Funksjonene med <b>s</b> til slutt gjelder tekst (<i>string</i>). I JSON er nøkler alltid tekst, og tupler blir lister.</p>
      <LesMer temaer={["11.1", "11.2", "11.4", "11.5", "11.6", "11.8", "11.10", "11.11", "11.12", "11.13", "11.15"]} />
    </>
  );
}

export function Del12() {
  return (
    <>
      <h3>Rekursjon</h3>
      <p>Du trenger et <b>grunntilfelle</b> og et kall på noe <b>mindre</b>. Skriv kallene nedover, og fyll inn svarene nedenfra:</p>
      <Eksempel navn="rekursiv" />
      <Rekursjon kode={PROGRAM.rekursiv} />
      <Tabell
        kolonner={["Feil", "Hva skjer"]}
        rader={[
          ["Mangler grunntilfelle", <code>RecursionError</code>],
          ["Kaller med samme verdi", <code>RecursionError</code>],
          [<>Mangler <code>return</code> foran kallet</>, <>Svaret blir <code>None</code>, eller <code>TypeError</code> når det brukes videre</>],
          ["Grunntilfellet gir feil startverdi", "Hele svaret blir galt. Sum starter på 0, produkt på 1."],
        ]}
      />
      <h3>Binærsøk</h3>
      <p>Halverer området i hver runde. Listen <b>må</b> være sortert.</p>
      <Eksempel navn="binaersok" />
      <h3>Funksjoner som verdier</h3>
      <p><code>f</code> er selve funksjonen. <code>f(x)</code> er svaret. Send inn funksjonen uten parenteser. <code>key</code> sier hva hvert element skal sammenlignes med, og svaret er elementene selv.</p>
      <Par>
        <Eks navn="funksjonInn" tittel="Funksjon som parameter" />
        <Eks navn="sorterNokkel" tittel={<><code>key</code>, med navn eller <code>lambda</code></>} />
      </Par>
      <LesMer temaer={["12.2", "12.3", "12.4", "12.5", "12.6", "12.7", "12.10", "12.11", "12.13"]} />
    </>
  );
}

export function Del13() {
  return (
    <>
      <p>En array regner element for element, har én type og fast lengde. Husk <code>import numpy as np</code>.</p>
      <Uttrykk tittel="Husk" rader={[
        rad("np.arange(0, 6, 2)", "Steget sist, uten stoppen"),
        rad("np.linspace(0, 6, 3)", "Antallet sist, med stoppen"),
        rad("np.zeros((2, 3)).shape", "Rader først, dobbel parentes"),
        rad("np.arange(4).reshape(2, 2)", "Fylles rad for rad"),
        rad("np.array([1, 2.5])", "Alle blir samme type"),
        rad("np.array([4, 7, 9]) > 5", "Ett svar per element"),
      ]} />
      <h3><code>m[rad, kolonne]</code></h3>
      <Rutenett navn="m" uttrykk="np.arange(1, 13).reshape(3, 4)" valg={["m[1]", "m[:, 1]", "m[0:2, 1:3]"]} />
      <ul>
        <li><code>len(m)</code> er antall rader. <code>len(m[0])</code> er antall kolonner. <code>m.shape</code> gir begge.</li>
        <li><code>m[1, 2]</code> virker bare på arrays. Liste i liste må ha <code>m[1][2]</code>.</li>
        <li>Et utdrag av en array viser de <b>samme</b> tallene. Bruk <code>.copy()</code> for en egen utgave.</li>
      </ul>
      <h3>Graf</h3>
      <Kode kode={GRAF} />
      <LesMer temaer={["13.1", "13.2", "13.3", "13.5", "13.8", "13.9"]} />
    </>
  );
}

export function Del14() {
  return (
    <>
      <h3>Grensetilfeller</h3>
      <Uttrykk rader={[
        rad("sum([]) / len([])", "Sjekk om listen er tom før du regner snitt"),
        rad("max([])", "Det finnes ikke noe største"),
        rad("None > 14", <>Skriv <code>x is not None and x {">"} 14</code></>),
        rad("5 - 3 + 1", "Antall dager fra dag 3 til og med dag 5"),
        rad("''.split(';')", "En tom linje gir én tom del"),
      ]} />
      <h3>Git, objekter og KI</h3>
      <Tabell
        kolonner={["", "Husk"]}
        rader={[
          [<code>git add</code>, "velger hva som skal lagres"],
          [<code>git commit</code>, "lagrer på din egen maskin"],
          [<code>git push</code>, "deler med andre"],
          [<code>git pull</code>, "henter det andre har delt"],
          ["Klasse og objekt", <>klassen er oppskriften, objektet er én ting laget etter den. <code>s.upper()</code> kaller en metode på et objekt.</>],
          ["KI", "bruk bare kode du kan forklare og har testet"],
        ]}
      />
      <LesMer temaer={["14.1", "14.2", "14.3", "14.4", "14.5", "14.6"]} />
    </>
  );
}

export function Del15() {
  return (
    <>
      <ol>
        <li><b>Les.</b> Hva får jeg inn, hva skal ut, hvilken regel gjelder, og hva er spesielt?</li>
        <li><b>Løs et lite eksempel for hånd.</b> Det du gjentar, blir løkken. Det du husker, blir variabler.</li>
        <li><b>Finn mønsteret</b>, og se etter funksjoner du allerede har skrevet.</li>
        <li><b>Skriv i steg:</b> <code>def</code> og <code>return</code>, så løkken, så regelen, så det spesielle.</li>
        <li><b>Kontroller</b> med eksempelet i oppgaven, en grenseverdi og noe tomt.</li>
      </ol>
      <p>Løkkene du trenger, står under <a href={`${FL_BASE}/pensum#monstre`}>Vanlige mønstre</a>. Tren på et helt sett i tema <Tema nr="15.12" />.</p>
      <LesMer temaer={["15.1", "15.2", "15.3", "15.4", "15.5", "15.12"]} />
    </>
  );
}
