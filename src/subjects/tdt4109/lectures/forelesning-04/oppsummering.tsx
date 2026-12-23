import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF4() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>x += 1</code> leser den gamle verdien og lagrer en ny. Variabelen må finnes fra før.</li>
        <li><code>while</code> sjekker betingelsen før hver runde, og bare der. Betingelsen sier når løkken skal fortsette.</li>
        <li>Noe i blokken må gjøre betingelsen usann til slutt. Ellers stopper løkken aldri.</li>
        <li><code>for</code> henter én og én verdi fra en samling og stopper selv.</li>
        <li><code>range(start, stopp, steg)</code> har med starten, men aldri grensen.</li>
        <li>Startverdien står før løkken, oppdateringen i den, og svaret brukes etter den.</li>
        <li><code>continue</code> avslutter runden, <code>break</code> løkken og <code>return</code> funksjonen.</li>
        <li>I nøstede løkker kjøres hele den indre løkken i hver runde av den ytre.</li>
        <li>Velg <code>for</code> når du vet hva du skal gå gjennom, og <code>while</code> når du skal fortsette til noe skjer.</li>
      </ul>

      <h3>Rekker</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("list(range(4))", "Starter på 0, og grensen er ikke med"),
          rad("list(range(1, 5))", "Fra 1 til og med 4"),
          rad("list(range(0, 10, 3))", "Hopper med steget"),
          rad("list(range(4, 0, -1))", "Nedover til og med 1"),
          rad("list(range(4, 0))", "Tom, for steget er +1"),
          rad("len(range(2, 9))", "Antallet er 9 − 2"),
          rad("range(4 / 2)", "/ gir float, og range tar bare heltall"),
        ]}
      />

      <h3>Mønstrene</h3>
      <Tabell
        kolonner={["Oppgaven sier", "Slik løser du det"]}
        rader={[
          ["«summen av», «antall»", <>start på <code>0</code>, øk i hver runde</>],
          ["«produktet av»", <>start på <code>1</code></>],
          ["«den største»", "start på første verdi, eller None når det er krav"],
          ["«returner True hvis alle»", <><code>return False</code> i løkken, <code>return True</code> etter</>],
          ["«returner True hvis minst én»", <><code>return True</code> i løkken, <code>return False</code> etter</>],
          ["«til brukeren skriver …»", <><code>while</code>, og les neste verdi sist i blokken</>],
          ["«to like etter hverandre»", <><code>range(len(t) - 1)</code>, og sammenlign <code>t[i]</code> med <code>t[i + 1]</code></>],
        ]}
      />
      <Tabell
        kolonner={["Regning", "Svar", "Brukes til"]}
        rader={[
          rad("4072 % 10", "Siste siffer"),
          rad("4072 // 10", "Tallet uten siste siffer"),
          rad("84 % 7 == 0", "Sjekke om 7 går opp i 84"),
        ]}
      />

      <h3>Er du klar for forelesning 5?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Lage en tabell med én rad per runde for en løkke du ikke har sett før.</li>
        <li>Si hvor mange runder en løkke får, og om den stopper.</li>
        <li>Skrive en funksjon som summerer, teller eller finner det største av verdiene som oppfyller et krav.</li>
        <li>Forklare hvorfor <code>return True</code> må stå etter løkken når noe skal gjelde alle.</li>
      </ul>
    </div>
  );
}
