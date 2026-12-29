import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kodesporing, SporingSvar } from "../shared/kodesporing";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { EKSAMEN, PROGRAM, SVAR } from "./eksempler";

// Oppgaven viser funksjonene og linjen for b. De tre linjene som mangler, er kommentarer til de skal fylles inn.
const GJETT_OPPGAVE = `import math

def hypotenus(a, b):
    return math.sqrt(a ** 2 + b ** 2)

def lag_svar(navn, tall):
    return f"{navn}: {tall:.1f}"

# Linjen for a mangler
b = float(input("b: "))
# Linjen for c mangler
# Linjen med utskrift mangler`;

const alternativer = (...kode: string[]) => kode.map((k, i) => <span key={k} className="itgk-variabel">{"ABC"[i]} <code>{k}</code></span>);

// Tema 2.9: oppgaver med funksjoner.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Noen ganger skal du følge kallene, andre ganger velge riktig kall eller skrive funksjonen selv. Oppgavene starter med å lese kall, og slutter med å skrive funksjoner.</p>

      <h3>Del 1: Les og følg kallene</h3>
      <h4>Oppgave 1: Hva gir kallet?</h4>
      <p>Velg verdien til hvert uttrykk. Velg Error hvis det gir feil.</p>
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.funksjoner} valg={["2", "4", "4.0", "5", "'4'", "Error"]} />

      <h4>Oppgave 2: Følg kallene</h4>
      <p>Hva skrives ut? Skriv en rad for hver linje som kjøres.</p>
      <Kode kode={PROGRAM.eks1} />
      <ProvSelv svar={<>
        <p>Gå gjennom linje for linje, og sammenlign med din egen tabell.</p>
        <Kodesporing kode={PROGRAM.eks1} />
        <p>I <code>g(3)</code> er <code>x</code> 3. Da kalles <code>f(3, 1)</code>, som gir 5, og <code>g</code> legger til 3. Første utskrift er 8. På siste linje må <code>g(1)</code> bli ferdig før <code>f</code> kan starte. Den gir 2, så kallet blir <code>f(2, 4)</code>. Det gir 2 · 2 − 4, altså 0. Andre utskrift er 0.</p>
      </>}>
        <p>Noter de to tallene før du åpner svaret.</p>
      </ProvSelv>

      <h4>Oppgave 3: Bruke funksjoner</h4>
      <p>Programmet skal lese inn to tall, regne ut hypotenusen og skrive ut svaret med én desimal. Funksjonene er ferdige:</p>
      <Kode kode={GJETT_OPPGAVE} />
      <p>Hvilke tre linjer mangler? Linjen for <code>b</code> er gitt. Velg ett alternativ for hver av de tre andre.</p>
      <Tabell
        kolonner={["Linjen skal", "Alternativer"]}
        rader={[
          ["lese inn a", alternativer('a = input("a: ")', 'a = float(input("a: "))', "input(a)")],
          ["regne ut c", alternativer("hypotenus(a, b)", "c = hypotenus", "c = hypotenus(a, b)")],
          ["skrive ut", alternativer('print(lag_svar("Lengde", c))', 'print(lag_svar(c, "Lengde"))', 'lag_svar("Lengde", c)')],
        ]}
      />
      <ProvSelv svar={<>
        <p>Riktig er <b>B</b>, <b>C</b> og <b>A</b>. Linjen for <code>a</code> må lese et tall på samme måte som linjen for <code>b</code>, altså med <code>float</code> rundt <code>input</code>.</p>
        <KodeMedUtskrift kode={PROGRAM.gjettSvar} svar={SVAR.gjettSvar} />
        <ul>
          <li>Uten <code>float</code> er <code>a</code> tekst, og <code>a ** 2</code> gir TypeError.</li>
          <li><code>hypotenus(a, b)</code> alene regner ut svaret uten å ta vare på det. <code>hypotenus</code> uten parenteser kaller ikke funksjonen.</li>
          <li><code>lag_svar(c, "Lengde")</code> har argumentene i feil rekkefølge. Da prøver <code>.1f</code> å formatere en tekst.</li>
          <li><code>lag_svar</code> returnerer teksten. Den må skrives ut med <code>print</code>.</li>
        </ul>
      </>}>
        <p>Forklar også hva som skjer hvis du velger de andre alternativene.</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h4>Oppgave 4: Sekvensen</h4>
      <p>Sett hendelsene i den rekkefølgen de skjer:</p>
      <Kode kode={PROGRAM.sekvens} />
      <Tabell
        kolonner={["", "Hendelse"]}
        rader={[
          ["A", <><code>g</code> returnerer 20</>],
          ["B", <><code>y</code> får verdien 21</>],
          ["C", <><code>f</code> blir kalt med 2</>],
          ["D", <><code>f</code> returnerer 21</>],
          ["E", <>Python husker funksjonene <code>f</code> og <code>g</code></>],
          ["F", <><code>g</code> blir kalt med 2</>],
        ]}
      />
      <ProvSelv svar={<>
        <p>Riktig rekkefølge er <b>E, C, F, A, D, B</b>. Funksjonen som blir kalt sist, blir ferdig først.</p>
        <SporingSvar kode={PROGRAM.sekvens} />
      </>}>
        <p>Skriv bokstavene i riktig rekkefølge.</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <h4>Oppgave 5: Finn de tre feilene</h4>
      <p>Bilen bruker 0,07 liter per kilometer, og bensinen koster 22 kroner literen. Brukeren skriver 100, og programmet skal vise prisen med to desimaler. Det gjør det ikke:</p>
      <KodeMedUtskrift kode={PROGRAM.finnFeil} svar={SVAR.finnFeil} />
      <ProvSelv svar={<>
        <ol>
          <li><code>km</code> er tekst. Den må gjøres om med <code>float</code>.</li>
          <li><code>bensin</code> skriver ut svaret. Den må returnere det, ellers blir <code>bensin(km)</code> til <code>None</code>.</li>
          <li>Prisen mangler <code>:.2f</code>.</li>
        </ol>
        <KodeMedUtskrift kode={PROGRAM.finnFeilRiktig} svar={SVAR.finnFeilRiktig} />
        <p>Feilmeldingen viser bare den første feilen. Når den er rettet, dukker den neste opp. Kjør programmet på nytt etter hver rettelse.</p>
      </>}>
        <p>Feilmeldingen peker på én av dem. Finn også de to andre.</p>
      </ProvSelv>

      <h3>Del 2: Skriv selv</h3>
      <h4>Oppgave 6: Skriv programmet selv</h4>
      <p>Noen venner deler en regning. Skriv funksjonen <code>per_person(total, tips, antall)</code>, der <code>tips</code> er oppgitt i prosent. Den skal <b>returnere</b> hvor mye hver skal betale. Skriv deretter et program som leser inn de tre tallene og skriver ut svaret med to desimaler.</p>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.skrivSelv} svar={SVAR.skrivSelv} />
        <p>10 % tips betyr at regningen ganges med 1.1. Det er 1 + 10 / 100. Funksjonen regner, og hovedprogrammet tar seg av <code>input</code> og <code>print</code>. Da kan du prøve funksjonen alene, for eksempel med <code>per_person(100, 0, 4)</code>, som skal gi 25.0.</p>
      </>}>
        <p>Regn ut et enkelt eksempel for hånd først, så du vet hva svaret skal bli.</p>
      </ProvSelv>
      <h4>Oppgave 7: Les eksemplene</h4>
      <p>Skriv funksjonen <code>gjennomsnitt(a, b, c)</code> slik at eksemplene under stemmer. Den skal returnere svaret og ikke skrive det ut.</p>
      <Kode kode={">>> gjennomsnitt(4, 5, 6)\n5.0\n>>> gjennomsnitt(1, 2, 2)\n1.6666666666666667"} />
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.gjennomsnittEks} />
        <p>Eksemplene er de samme som utskriftene av programmet, så du kan kontrollere svaret med dem. Funksjonen gir et desimaltall fordi <code>/</code> alltid gir float.</p>
      </>}>
        <p>Regn ut det første eksemplet for hånd før du skriver koden: (4 + 5 + 6) / 3.</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

      <Husk>Se etter tre ting i oppgaveteksten: hva funksjonen heter, hvilke parametre den har, og om den skal returnere eller skrive ut.</Husk>
    </div>
  );
}
