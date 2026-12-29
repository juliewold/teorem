import { Husk, Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

// Tema 1.4: datamaskinen som programmet kjører på, og hvordan tall og tegn lagres som 0 og 1.
export function TemaDatamaskin() {
  return (
    <div className="itgk-tema">
      <p>Programmet ditt kjører på en datamaskin med fire deler. Du ser sjelden delene direkte, men hver del forklarer noe du må vite om programmer: hvorfor variabler forsvinner når programmet stopper, og hvorfor en fil blir værende.</p>
      <Tabell
        kolonner={["Del", "Gjør", "Programmet bruker den til"]}
        rader={[
          ["Prosessor", "Utfører beregninger og sammenligninger, veldig raskt", "Regnestykkene, sammenligningene og løkkene"],
          ["Arbeidsminne (RAM)", "Holder det som kjører nå. Tømmes når maskinen slås av", "Variablene, listene og funksjonskallene"],
          ["Lagring (disk eller SSD)", "Beholder filer etter at maskinen er slått av", "Filene du leser og skriver med open"],
          ["Inn og ut", "Tastatur, skjerm og nettverk", "input, print og kall til nettet"],
        ]}
      />

      <h3>Alt er 0 og 1</h3>
      <p>Minnet er en lang rekke små brytere. Hver bryter er <b>en bit</b>, med verdien 0 eller 1. Åtte bits er <b>en byte</b>. Med åtte bits kan du lage <Svar uttrykk="2 ** 8" utenType /> ulike mønstre.</p>
      <Tabell
        kolonner={["Bits", "Tall"]}
        rader={[
          ["0000", "0"],
          ["0101", "5"],
          ["1011", "11"],
          ["1111", "15"],
        ]}
      />
      <p>Les mønsteret fra høyre. Hver plass er dobbelt så stor som plassen til høyre for seg, så <code>1011</code> er 8 + 2 + 1, altså 11.</p>

      <h3>Tekst er også tall</h3>
      <p>Hvert tegn har et nummer. Det er nummeret som lagres, og tegnet vises bare for deg.</p>
      <Tabell
        kolonner={["Uttrykk", "Gir", "Forklaring"]}
        rader={[
          [<code>ord("A")</code>, <Svar uttrykk='ord("A")' utenType />, "nummeret til tegnet A"],
          [<code>chr(97)</code>, <Svar uttrykk="chr(97)" utenType />, "tegnet som har nummeret 97"],
          [<code>ord("a") - ord("A")</code>, <Svar uttrykk='ord("a") - ord("A")' utenType />, "avstanden mellom små og store bokstaver"],
        ]}
      />

      <Husk>Datamaskinen lagrer bare 0 og 1. Tall og tegn er mønstre av dem. Minnet tømmes når programmet stopper, og det er derfor en fil må lagres på disk.</Husk>

      <p>I Thonny kan du kjøre ett steg om gangen og se hva som ligger i minnet akkurat da. Det er den samme metoden som sporingstabellen, bare at maskinen gjør det for deg.</p>
    </div>
  );
}
