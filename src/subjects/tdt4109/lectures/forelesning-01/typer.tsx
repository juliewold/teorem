import { KodeMedUtskrift } from "../shared/kode";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { Flervalg, Forutsi, Klassifisering } from "../shared/aktiv";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 1.2: verdier og typer. Typen er det Python ser på før den bestemmer hva en operator gjør.
export function TemaTyper() {
  return (
    <div className="itgk-tema">
      <p>Alt Python regner med, er <b>verdier</b>, for eksempel tall og tekst. Hver verdi har en <b>type</b>. Typen forteller Python hva slags verdi det er, og dermed hva Python kan gjøre med den.</p>

      <h3>Fire grunnleggende datatyper</h3>
      <p>Python har flere typer enn disse. Int, float, str og bool er de fire du trenger først, og de kommer igjen i alle forelesningene.</p>
      <div className="itgk-typer">
        <article className="itgk-typekort is-tall">
          <p className="itgk-typekort-navn"><b>int</b> <span>heltall</span></p>
          <p className="itgk-typekort-verdier"><code>42</code> <code>-3</code></p>
          <p className="itgk-typekort-kjennetegn">Ingen punktum og ingen anførselstegn.</p>
        </article>
        <article className="itgk-typekort is-tall">
          <p className="itgk-typekort-navn"><b>float</b> <span>flyttall</span></p>
          <p className="itgk-typekort-verdier"><code>42.0</code> <code>3.5</code> <code>1e2</code></p>
          <p className="itgk-typekort-kjennetegn">Har punktum eller e. Punktum gjør det til et flyttall, også når desimalen er 0.</p>
        </article>
        <article className="itgk-typekort is-tekst">
          <p className="itgk-typekort-navn"><b>str</b> <span>tekst</span></p>
          <p className="itgk-typekort-verdier"><code>'hei'</code> <code>"42"</code></p>
          <p className="itgk-typekort-kjennetegn">Står i anførselstegn, også når innholdet bare er sifre.</p>
        </article>
        <article className="itgk-typekort is-bool">
          <p className="itgk-typekort-navn"><b>bool</b> <span>sant eller usant</span></p>
          <p className="itgk-typekort-verdier"><code>True</code> <code>False</code></p>
          <p className="itgk-typekort-kjennetegn">Bare disse to ordene, uten anførselstegn og med stor forbokstav.</p>
        </article>
      </div>
      <Husk>Når du skriver en verdi direkte i koden, er det skrivemåten som avgjør typen. <code>2</code> er int, <code>2.0</code> er float og <code>"2"</code> er str. Verdien ligner på hverandre, men typen er ulik.</Husk>

      <h3>Sant og usant</h3>
      <p>Du kan spørre Python om noe stemmer. <code>&gt;</code> betyr «større enn», og <code>&lt;</code> betyr «mindre enn». Her spør vi om 3 er større enn 2, og om 3 er mindre enn 2:</p>
      <KodeMedUtskrift kode={PROGRAM.sant} side />
      <p>Svaret er enten <code>True</code> (sant) eller <code>False</code> (usant). Det er en bool. Vi går grundig gjennom sammenligning i forelesning 3.</p>

      <h3>Heltall og flyttall</h3>
      <KodeMedUtskrift kode={PROGRAM.tall} side />
      <p>Utskriften er nesten lik for de to linjene, men typene er forskjellige. Et heltall ligger på et fast steg. Et flyttall kan også ligge mellom stegene.</p>
      <figure className="itgk-tallinje" aria-label="Tallinje fra 0 til 4. 2 og 2.0 ligger på samme sted, og 2.5 ligger mellom 2 og 3">
        <div className="itgk-tallinje-linje">
          {[0, 1, 2, 3, 4].map(n => (
            <span key={n} className="itgk-tallinje-punkt is-heltall" style={{ left: `${n * 25}%` }}>
              <i aria-hidden="true" />
              <small>{n}</small>
            </span>
          ))}
          <span className="itgk-tallinje-punkt is-flyt" style={{ left: "62.5%" }}>
            <i aria-hidden="true" />
            <small>2.5</small>
          </span>
          <span className="itgk-tallinje-ring" style={{ left: "50%" }} aria-hidden="true">
            <i />
            <small>2.0 · float</small>
          </span>
        </div>
        <figcaption><b>2</b> (int) og <b>2.0</b> (float) ligger på samme sted: samme tallverdi, ulik type. <b>2.5</b> er et flyttall mellom heltallene.</figcaption>
      </figure>

      <h3>Typen bestemmer hva Python gjør</h3>
      <p>Python ser på typen før den velger hva en operator betyr. Tegnet <code>*</code> ganger tall, men når det står ved tekst, gjentas teksten.</p>
      <div className="itgk-sammenlign">
        <article className="itgk-sammenlign-kort is-tall">
          <p className="itgk-sammenlign-uttrykk"><code>7 * 3</code></p>
          <p className="itgk-sammenlign-svar"><Svar uttrykk="7 * 3" /></p>
          <p>Begge tallene er heltall, så svaret er et heltall.</p>
        </article>
        <article className="itgk-sammenlign-kort is-tall">
          <p className="itgk-sammenlign-uttrykk"><code>7.0 * 3</code></p>
          <p className="itgk-sammenlign-svar"><Svar uttrykk="7.0 * 3" /></p>
          <p>Her er <code>7.0</code> et flyttall, så svaret er float. Det gjelder også når svaret er et heltall.</p>
        </article>
        <article className="itgk-sammenlign-kort is-tekst">
          <p className="itgk-sammenlign-uttrykk"><code>"7" * 3</code></p>
          <p className="itgk-sammenlign-svar"><Svar uttrykk={'"7" * 3'} /></p>
          <p>Teksten gjentas tre ganger. Det blir ingen regning.</p>
        </article>
      </div>
      <p>Det samme tegnet gir altså tre forskjellige svar. Derfor må du vite typen for å forutsi hva et uttrykk gir.</p>

      <h3>Spør Python om typen</h3>
      <p>Funksjonen <code>type()</code> svarer med typen til en verdi. I utskriften betyr <code>class</code> det samme som type.</p>
      <KodeMedUtskrift kode={PROGRAM.type} side />

      <h3>Skriv tall riktig</h3>
      <Tabell
        kolonner={["På papir", "I Python", "Regel"]}
        rader={[
          ["3,5", <code>3.5</code>, "Punktum, ikke komma"],
          ["10 000", <code>10000</code>, "Ingen mellomrom"],
          ["2,5 · 10⁶", <code>2.5e6</code>, "e betyr «ganger 10 opphøyd i»"],
          ["4 · 10⁻³", <code>4e-3</code>, "Tall med e er alltid float"],
        ]}
      />
      <p>Vitenskapelig notasjon gir alltid float, også når mantissen er et heltall. <Svar uttrykk="3e7" /> er float, mens <Svar uttrykk="3 * 10 ** 7" /> er int.</p>
      <VanligFeil>Skriver du <code>3,5</code>, leser Python to tall, 3 og 5. Du får ingen feilmelding, men heller ikke tallet du mente.</VanligFeil>

      <h3>Skriv tekst riktig</h3>
      <p>Anførselstegnene avgrenser teksten. De er ikke en del av verdien.</p>
      <figure className="itgk-tegn" aria-label='Teksten "42" delt i avgrensning og to tegn'>
        <div className="itgk-tegn-rad">
          <span className="itgk-tegn-avgr">"</span>
          <span className="itgk-tegn-boks">4</span>
          <span className="itgk-tegn-boks">2</span>
          <span className="itgk-tegn-avgr">"</span>
        </div>
        <figcaption>Anførselstegnene er <b>avgrensning</b>. Innholdet er <b>to tegn</b>.</figcaption>
      </figure>
      <p>Enkle og doble anførselstegn virker likt, men du må avslutte med samme tegn som du startet med. Skal det stå anførselstegn inne i teksten, bruker du den andre typen utenpå:</p>
      <KodeMedUtskrift kode={PROGRAM.anforsel} side />

      <h3>Tekst over flere linjer</h3>
      <p>Med tre anførselstegn, <code>"""</code> eller <code>'''</code>, kan teksten gå over flere linjer. Linjeskiftene blir en del av teksten. Tre anførselstegn er også nyttige når teksten inneholder begge typer anførselstegn.</p>
      <KodeMedUtskrift kode={PROGRAM.flerlinjet} side />

      <h3>Prøv selv</h3>
      <Klassifisering
        sporsmal="1. Hvilken type har hver verdi?"
        typer={["int", "float", "str", "bool"]}
        rader={[
          { kode: "42", riktig: "int", forklaring: <><code>42</code> har verken punktum eller anførselstegn, så det er et heltall.</> },
          { kode: "3.0", riktig: "float", forklaring: <>Punktum gjør det til et flyttall, også når desimalen er 0.</> },
          { kode: '"42"', riktig: "str", forklaring: <>Anførselstegn gjør det til tekst, selv om innholdet bare er sifre.</> },
          { kode: "False", riktig: "bool", forklaring: <>Stor forbokstav og uten anførselstegn gir en sannhetsverdi.</> },
          { kode: "1e3", riktig: "float", forklaring: <>Bokstaven e betyr «ganger 10 opphøyd i». Da blir verdien et flyttall.</> },
          { kode: "'False'", riktig: "str", forklaring: <>Anførselstegn gjør det til tekst. Teksten er ikke en sannhetsverdi.</> },
        ]}
      />
      <Forutsi
        sporsmal="2. Hva skrives ut?"
        kode={PROGRAM.tegnGjentatt}
        valg={[
          { linjer: ["8"], forklaring: <>Svaret ville vært 8 hvis <code>"4"</code> var et tall. Her er det tekst, og teksten gjentas.</> },
          { linjer: ["44"], forklaring: <>Teksten <code>"4"</code> gjentas to ganger, og da blir det <code>44</code>.</> },
          { linjer: ["4 * 2"], forklaring: <>Tegnet <code>*</code> er en operator, og den skrives ikke ut. Teksten gjentas i stedet.</> },
          { linjer: ["4", "4"], forklaring: <>Det er bare ett <code>print</code>-kall, og det skriver ut én linje.</> },
        ]}
      />
      <Flervalg
        sporsmal="3. Hvilken skrivemåte gir tallet 32 000 i Python?"
        valg={[
          { tekst: <code>3,2e4</code>, riktig: false, forklaring: <>Komma er ikke desimaltegn i Python. Python leser to tall, 3 og 2e4, og ikke ett.</> },
          { tekst: <code>3.2e4</code>, riktig: true, forklaring: <>Punktum er desimaltegnet, og <code>e4</code> betyr ganger 10 opphøyd i 4. Svaret er 32000.0.</> },
          { tekst: <code>3.2e-4</code>, riktig: false, forklaring: <>Minus i eksponenten gir et tall under 1, altså 0.00032. Det er ikke 32 000.</> },
          { tekst: <code>32000,0</code>, riktig: false, forklaring: <>Komma gir her to tall i stedet for ett desimaltall. Python leser ikke det som ett tall.</> },
        ]}
      />

      <h3>Kort oppsummert</h3>
      <ul>
        <li>Fire typer: <b>int</b> og <b>float</b> for tall, <b>str</b> for tekst og <b>bool</b> for sant og usant. Skrivemåten avgjør typen.</li>
        <li>Typen bestemmer hva en operator gjør. <code>7 * 3</code> gir 21, men <code>"7" * 3</code> gir <code>"777"</code>.</li>
        <li>Anførselstegn gjør tekst om til en streng. Den vises som den står, uten anførselstegnene.</li>
      </ul>
    </div>
  );
}
